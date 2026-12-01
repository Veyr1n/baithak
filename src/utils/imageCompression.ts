const MAX_ORIGINAL_BYTES = 2 * 1024 * 1024;
const MAX_COMPRESSED_LENGTH = 900_000;
const SUPPORTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

export function compressLocalImage(file: File) {
  return new Promise<string>((resolve, reject) => {
    if (!SUPPORTED_IMAGE_TYPES.has(file.type)) {
      reject(new Error('صرف JPEG، PNG یا WebP تصویر شامل کی جا سکتی ہے۔'));
      return;
    }
    if (file.size > MAX_ORIGINAL_BYTES) {
      reject(new Error('تصویر کا سائز 2 MB سے کم ہونا چاہیے۔'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('تصویر پڑھی نہیں جا سکی۔'));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error('یہ تصویر استعمال نہیں ہو سکتی۔'));
      image.onload = () => {
        const maxDimension = 1200;
        const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext('2d');
        if (!context) {
          reject(new Error('تصویر تیار نہیں کی جا سکی۔'));
          return;
        }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL('image/webp', 0.78);
        if (compressed.length > MAX_COMPRESSED_LENGTH) {
          reject(new Error('تصویر compress ہونے کے بعد بھی بہت بڑی ہے۔'));
          return;
        }
        resolve(compressed);
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
