import fs from "fs";
import path from "path";
import type { MediaAsset } from "@/types/media";

const DATA_DIR = path.join(process.cwd(), "data");
const MEDIA_FILE = path.join(DATA_DIR, "media.json");

export function loadPersistedMedia(): MediaAsset[] {
  try {
    if (!fs.existsSync(MEDIA_FILE)) return [];
    const raw = fs.readFileSync(MEDIA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as MediaAsset[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistMediaMetadata(media: MediaAsset[]): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(MEDIA_FILE, JSON.stringify(media, null, 2), "utf-8");
}