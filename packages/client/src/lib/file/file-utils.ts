export const APP_BUCKET = 'app_files';

export const STORAGE_FOLDERS = {
   avatars: 'avatars',
   postsMedia: 'posts_media',
   servicesMedia: 'services_media',
   servicesThumbnail: 'services_thumbnail',
};

export type StorageFolders =
   (typeof STORAGE_FOLDERS)[keyof typeof STORAGE_FOLDERS];

export const getFileExtension = (filename?: string): string => {
   if (!filename) return '';
   const parts = filename.split('.');
   return parts.length > 1 ? parts.pop()!.toLowerCase() : '';
};

export const generateFileKey = (ext?: string): string =>
   `${crypto.randomUUID()}${ext ? '.' + ext : ''}`;

export const cacheBustedUrl = (publicUrl: string) =>
   `${publicUrl}?v=${Date.now()}`;
