function hexToRgbaFloat(hex) {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.slice(0, 2), 16) / 255;
  const g = parseInt(cleanHex.slice(2, 4), 16) / 255;
  const b = parseInt(cleanHex.slice(4, 6), 16) / 255;
  let a = 1.0;
  try {
    a = parseInt(cleanHex.slice(6, 8), 16) / 255;
  } catch {}

  return [r, g, b, a];
}
