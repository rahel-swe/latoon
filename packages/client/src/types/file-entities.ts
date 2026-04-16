import { FileStatus, FileType } from '@contracts/shared/types/entities-type';

export type FileRecord = {
   type: FileType;
   file: File | undefined;
   incomingFileKey: string;
   status: FileStatus;
   key: string;
   url: string;
};

export type FileOperationResult =
   | { success: true; file: FileRecord }
   | {
        success: false;
        file_key: string;
        error: string;
     };
