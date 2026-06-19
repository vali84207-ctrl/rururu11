import fs from "fs";
import path from "path";
import type { MediaCategory } from "@/types/media";

const PUBLIC_ROOT = path.join(process.cwd(), "public");

export function toAbsolutePath(filepath: string): string {
  const normalized = filepath.startsWith("/") ? filepath.slice(1) : filepath;
  return path.join(PUBLIC_ROOT, normalized);
}

export function localFileExists(filepath: string): boolean {
  return fs.existsSync(toAbsolutePath(filepath));
}

export function ensureCategoryDir(category: MediaCategory): string {
  const dir = path.join(PUBLIC_ROOT, "images", category);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

export async function writeLocalImage(
  filepath: string,
  buffer: Buffer
): Promise<void> {
  const absolute = toAbsolutePath(filepath);
  const dir = path.dirname(absolute);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  await fs.promises.writeFile(absolute, buffer);
}

export async function deleteLocalImage(filepath: string): Promise<void> {
  const absolute = toAbsolutePath(filepath);
  if (fs.existsSync(absolute)) {
    await fs.promises.unlink(absolute);
  }
}