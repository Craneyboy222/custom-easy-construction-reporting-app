/* Image utilities */

// Validate image file type
export function isValidImageType(fileType: string): boolean {
  return ['image/jpeg', 'image/png', 'image/gif'].includes(fileType);
}

// Resize an image using a canvas element
export function resizeImage(imageFile: File, maxWidth: number, maxHeight: number): Promise<File> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = URL.createObjectURL(imageFile);

    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      if (width > maxWidth || height > maxHeight) {
        if (width > height) {
          height *= maxWidth / width;
          width = maxWidth;
        } else {
          width *= maxHeight / height;
          height = maxHeight;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => {
          if (blob) {
            resolve(new File([blob], imageFile.name, { type: imageFile.type }));
          } else {
            reject(new Error('Failed to resize image.'));
          }
        }, imageFile.type);
      }
    };

    img.onerror = () => reject(new Error('Failed to load image.'));
  });
}
