// Pictures travel inside the game file as raw bytes. No network involved.
export const bmp = async b => {
  const bl = new Blob([b], { type: 'image/webp' });
  try { return await createImageBitmap(bl, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); } catch { /* older Safari */ }
  try { return await createImageBitmap(bl); } catch { /* very old */ }
  const u = URL.createObjectURL(bl), i = new Image(); i.src = u; await i.decode(); return i;
};
