export const AVATAR_MAX_INPUT_BYTES = 12 * 1024 * 1024;
export const AVATAR_SIZE = 256;

export interface ProcessedAvatar {
  blob: Blob;
  dataUrl: string;
  width: number;
  height: number;
  bytes: number;
  mime: string;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('Could not read the picture.'));
    reader.readAsDataURL(blob);
  });
}

async function decodeImage(source: Blob): Promise<{ image: CanvasImageSource; width: number; height: number; close(): void }> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(source);
      return { image: bitmap, width: bitmap.width, height: bitmap.height, close: () => bitmap.close?.() };
    } catch {}
  }
  const url = URL.createObjectURL(source);
  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error('The selected file is not a readable image.'));
      image.src = url;
    });
    return { image, width: image.naturalWidth || image.width, height: image.naturalHeight || image.height, close: () => URL.revokeObjectURL(url) };
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
}

function canvasBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise(resolve => canvas.toBlob(blob => resolve(blob), type, quality));
}

export async function processAvatarFile(file: Blob, options: { size?: number; maxBytes?: number } = {}): Promise<ProcessedAvatar> {
  const size = Math.max(32, Math.min(512, Math.round(options.size || AVATAR_SIZE)));
  const maxBytes = options.maxBytes || AVATAR_MAX_INPUT_BYTES;
  if (!file || !file.size) throw new Error('Choose a picture file first.');
  if (file.type && !/^image\//i.test(file.type)) throw new Error('Choose an image file (PNG, JPEG, WebP, GIF or SVG).');
  if (file.size > maxBytes) throw new Error(`The picture is larger than ${Math.round(maxBytes / 1048576)} MB. Choose a smaller image.`);
  const decoded = await decodeImage(file);
  try {
    if (!decoded.width || !decoded.height) throw new Error('The picture has no visible size.');
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('This browser cannot resize pictures.');
    const side = Math.min(decoded.width, decoded.height);
    const sx = Math.max(0, Math.floor((decoded.width - side) / 2));
    const sy = Math.max(0, Math.floor((decoded.height - side) / 2));
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    context.drawImage(decoded.image, sx, sy, side, side, 0, 0, size, size);
    let blob = await canvasBlob(canvas, 'image/webp', 0.86);
    let mime = 'image/webp';
    if (!blob) {
      context.globalCompositeOperation = 'destination-over';
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, size, size);
      blob = await canvasBlob(canvas, 'image/jpeg', 0.86);
      mime = 'image/jpeg';
    }
    if (!blob) throw new Error('The picture could not be saved.');
    if (blob.size > 512 * 1024) {
      blob = await canvasBlob(canvas, mime === 'image/webp' ? 'image/webp' : 'image/jpeg', 0.65);
      if (!blob) throw new Error('The picture could not be saved.');
    }
    const dataUrl = await blobToDataUrl(blob);
    return { blob, dataUrl, width: size, height: size, bytes: blob.size, mime: blob.type || mime };
  } finally {
    decoded.close();
  }
}

export function initialsFor(name: string): string {
  const clean = String(name || '').replace(/\s+/g, ' ').trim();
  return (clean.charAt(0) || 'H').toUpperCase();
}
