import { AppFile, FileType } from "@contracts/shared/types/entities-type";
import { ImageRole, optimizeImage } from "./optimize-image";
import { previewFiles } from "./preview-file";

export const optimizedAndPreview = async (
  files: FileList | File[] | null,
  role: ImageRole,
  type?: FileType,
): Promise<{ previews: AppFile[] }> => {
  if (!files || files.length === 0) return { previews: [] };

  const filesArray = Array.from(files);

  const inferredType: FileType =
    type ?? (filesArray[0].type.startsWith("video") ? "video" : "image");

  const optimizedFiles =
    inferredType === "image"
      ? await optimizeImage(filesArray, role)
      : filesArray;

  const previewAndOptimized = previewFiles(optimizedFiles, inferredType);

  return previewAndOptimized;
};
