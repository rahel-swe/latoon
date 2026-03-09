import type { AppFile, FileType } from "@contracts/shared/types/entities-type";

export const previewFiles = (
  filesInput: FileList | File[] | null,
  type: FileType,
  opts?: {
    maxFileSizeBytes?: number;
    existingKeys?: Set<string>;
  },
): { previews: AppFile[] } => {
  if (!filesInput || filesInput.length === 0) {
    return { previews: [] };
  }

  const { maxFileSizeBytes, existingKeys } = opts ?? {};

  const files = Array.from(filesInput);

  const previews: AppFile[] | null = files.map((file) => {
    //  if (file.size > maxFileSizeBytes) {
    //    console.warn(`${file.name} exceeds max size`);
    //    return null; // skip it
    //  }

    return {
      key: crypto.randomUUID(),
      type,
      url: URL.createObjectURL(file),
      file,
      status: "preview",
    };
  });

  return { previews };
};
