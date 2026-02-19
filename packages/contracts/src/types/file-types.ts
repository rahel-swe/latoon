export type FileType = 'image' | 'video' | 'audio' | 'document' | 'unknown';

export type FileStatus = 'preview' | 'uploading' | 'uploaded' | 'failed';

export type AppFile = {
  key: string;
  url: string;
  type: FileType;
  file?: File;
  status: FileStatus;
};
