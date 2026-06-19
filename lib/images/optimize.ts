export async function optimizeImage(buffer: Buffer): Promise<Buffer> {
  const sharp = (await import("sharp")).default;

  return sharp(buffer)
    .rotate()
    .resize(2400, 2400, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer();
}