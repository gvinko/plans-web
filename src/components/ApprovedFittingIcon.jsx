// Vector paths taken from the approved DuctPlanner Icon Concepts Rev2 reference.
const assets = import.meta.glob('../assets/approved-fittings/*.svg', { eager: true, query: '?url', import: 'default' });

export function ApprovedFittingIcon({ fitting, customer, fallback = null }) {
  const variant = customer ? 'soft' : 'drafting';
  const src = assets['../assets/approved-fittings/' + variant + '-' + fitting + '.svg'];
  return src ? <img alt="" src={src} data-fitting-icon={variant + '-' + fitting} className="h-4 w-5 shrink-0 object-contain" /> : fallback;
}
