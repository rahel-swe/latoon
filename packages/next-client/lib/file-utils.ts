export const getFileExtension = (filename?: string): string => {
  if (!filename) return '';
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop()!.toLowerCase() : '';
};

export const generateFileKey = (ext?: string): string =>
  `${crypto.randomUUID()}${ext ? '.' + ext : ''}`;
