const images = import.meta.glob('../assets/editor-fittings/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

export default function EditorFittingIcon({ fitting, size = 24, fallback = null }) {
  const src = images[`../assets/editor-fittings/${fitting}.svg`];
  if (!src) return fallback;

  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      className="shrink-0 object-contain"
      data-editor-fitting={fitting}
      draggable={false}
    />
  );
}
