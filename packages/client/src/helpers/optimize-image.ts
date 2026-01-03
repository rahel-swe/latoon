export const optimizeImage = async (files: FileList): Promise<File> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = URL.createObjectURL(files[0]);

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      const MAX_SIZE = 512; // avatar size cap

      const scale = Math.min(MAX_SIZE / img.width, MAX_SIZE / img.height, 1);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(new File([blob], files[0].name, { type: blob.type }));
          } else {
            resolve(files[0]);
          }
        },
        'image/jpeg',
        0.8 // compression quality
      );
    };
  });
};
