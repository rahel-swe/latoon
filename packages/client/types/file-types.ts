import { FileStatus, FileType } from '@contracts/shared/types/post-types';

export type ReturnFileType = {
  type: FileType;
  file: File | undefined;
  incomingFileKey: string;
  status: FileStatus;
  key: string;
  url: string;
};
