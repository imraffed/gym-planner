/**
 * BROWSER ONLY. Downscales a picked photo before upload so that (a) uploads are small on a
 * phone connection, (b) the request stays inside the route's limits, and (c) what we send is
 * always a plain JPEG, whatever the camera produced.
 *
 * A file the browser cannot decode (commonly HEIC outside Safari) is rejected with a clear
 * message; the original is never uploaded as a fallback.
 */
import { MAX_IMAGE_BYTES, TARGET_LONG_EDGE_PX } from "./recognition";

export interface DownscaledImage {
  mediaType: "image/jpeg";
  /** Base64 without a `data:` prefix. */
  data: string;
  /** Object URL of exactly the bytes that will be sent. The caller must revoke it. */
  previewUrl: string;
  /** Size of the JPEG in bytes. */
  bytes: number;
}

/** Thrown with a message that is safe to show to the user. */
export class ImageDownscaleError extends Error {}

/** Tried in order until the JPEG fits MAX_IMAGE_BYTES. */
const ATTEMPTS: { edge: number; quality: number }[] = [
  { edge: TARGET_LONG_EDGE_PX, quality: 0.8 },
  { edge: TARGET_LONG_EDGE_PX, quality: 0.65 },
  { edge: 1280, quality: 0.7 },
  { edge: 1024, quality: 0.6 },
];

const looksLikeHeic = (file: File) => /hei[cf]/i.test(file.type) || /\.hei[cf]$/i.test(file.name);

interface Decoded {
  source: CanvasImageSource;
  width: number;
  height: number;
  release: () => void;
}

async function decode(file: File): Promise<Decoded> {
  if (typeof createImageBitmap === "function") {
    try {
      // "from-image" applies the EXIF rotation, so portrait phone photos are not sent sideways.
      const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
      return { source: bitmap, width: bitmap.width, height: bitmap.height, release: () => bitmap.close() };
    } catch {
      // fall through to <img>
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("decode failed"));
      img.src = url;
    });
    if (!img.naturalWidth || !img.naturalHeight) throw new Error("empty image");
    return { source: img, width: img.naturalWidth, height: img.naturalHeight, release: () => URL.revokeObjectURL(url) };
  } catch {
    URL.revokeObjectURL(url);
    throw new ImageDownscaleError(
      looksLikeHeic(file)
        ? `“${file.name}” is a HEIC photo, which this browser cannot read. Take the photo again as JPEG (iPhone: Settings › Camera › Formats › Most Compatible) or convert it first.`
        : `“${file.name}” could not be read as an image. Use a JPEG, PNG or WebP photo.`,
    );
  }
}

function render(decoded: Decoded, maxEdge: number, quality: number): Promise<Blob> {
  const scale = Math.min(1, maxEdge / Math.max(decoded.width, decoded.height));
  const width = Math.max(1, Math.round(decoded.width * scale));
  const height = Math.max(1, Math.round(decoded.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new ImageDownscaleError("This browser could not prepare the photo for upload.");
  // JPEG has no transparency: put transparent PNG/WebP pixels on white instead of black.
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(decoded.source, 0, 0, width, height);
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        // Release the canvas backing store promptly (matters on phones).
        canvas.width = 0;
        canvas.height = 0;
        if (blob && blob.type === "image/jpeg") resolve(blob);
        else reject(new ImageDownscaleError("This browser could not convert the photo to JPEG."));
      },
      "image/jpeg",
      quality,
    );
  });
}

function toBase64(blob: Blob): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new ImageDownscaleError("The photo could not be read."));
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const comma = result.indexOf(",");
      if (comma < 0) reject(new ImageDownscaleError("The photo could not be read."));
      else resolve(result.slice(comma + 1));
    };
    reader.readAsDataURL(blob);
  });
}

/**
 * Longest edge <= TARGET_LONG_EDGE_PX, JPEG quality ~0.8 (lower only if needed to fit
 * MAX_IMAGE_BYTES). Never upscales. Throws ImageDownscaleError with a user-readable message.
 */
export async function downscaleImage(file: File): Promise<DownscaledImage> {
  if (file.type && !file.type.startsWith("image/"))
    throw new ImageDownscaleError(`“${file.name}” is not an image.`);

  const decoded = await decode(file);
  try {
    let blob: Blob | null = null;
    for (const attempt of ATTEMPTS) {
      blob = await render(decoded, attempt.edge, attempt.quality);
      if (blob.size <= MAX_IMAGE_BYTES) break;
    }
    if (!blob || blob.size > MAX_IMAGE_BYTES)
      throw new ImageDownscaleError(`“${file.name}” is still too large after resizing. Try a different photo.`);
    const data = await toBase64(blob);
    return { mediaType: "image/jpeg", data, previewUrl: URL.createObjectURL(blob), bytes: blob.size };
  } finally {
    decoded.release();
  }
}
