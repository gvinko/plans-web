import test from 'node:test';
import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { BACKUP_LIMITS, inspectBackupArchive, readBackupEntry, sameAttachment } from '../src/lib/backupLimits.js';

async function fixture() {
  const zip = new JSZip();
  zip.file('backup.json', 'manifest');
  zip.file('files/plan-a', 'bytes');
  return new Blob([await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' })]);
}

test('bounded restore reads ZIP metadata and validates each consumed entry', async () => {
  const blob = await fixture();
  const entries = await inspectBackupArchive(blob);
  const zip = await JSZip.loadAsync(await blob.arrayBuffer());
  const meta = entries.get('files/plan-a');
  assert.equal(await (await readBackupEntry(zip.file('files/plan-a'), meta)).text(), 'bytes');
  assert.equal(await sameAttachment(new Blob(['bytes']), new Blob(['bytes'])), true);
  assert.equal(await sameAttachment(new Blob(['bytes']), new Blob(['other'])), false);
});

test('archive-size, entry-count, attachment and expanded-size budgets reject ordinary oversized fixtures', async () => {
  const blob = await fixture();
  for (const caps of [{ archive: 20 }, { entries: 2 }, { entry: 4 }, { manifest: 7 }, { expanded: 12 }]) {
    await assert.rejects(inspectBackupArchive(blob, { ...BACKUP_LIMITS, ...caps }), /limits/);
  }
  await assert.rejects(inspectBackupArchive(new Blob(['not a zip'])), /archive/);
});
