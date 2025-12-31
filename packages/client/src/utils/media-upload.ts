import { supabaseClinet } from '@/lib/supabase-client';
import { usePostDraftStore } from '@/store/post-draft-store';
import type { MediaType, PostMedia } from 'shared';

export const getFileExtension = (filename?: string) => {
  if (!filename) return '';
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop()!.toLowerCase() : '';
};

const POST_MEDIA_BUCKET = 'post_media';

export const uploadAndPreviewFiles = async (
  filesList: FileList | null,
  mediaType: MediaType
) => {
  if (!filesList || filesList.length === 0) return;

  const files = Array.from(filesList);
  const previews: PostMedia[] = files.map((file) => ({
    key: crypto.randomUUID(),
    type: mediaType,
    url: URL.createObjectURL(file),
    file,
    status: 'preview',
  }));

  const { addMedia, updateMedia } = usePostDraftStore.getState();
  addMedia(previews);

  // await Promise.all(
  //   previews.map(async (m) => {
  //     try {
  //       updateMedia(m.key, { status: 'uploading' });

  //       const ext = getFileExtension(m.file?.name);
  //       const filePath = `${crypto.randomUUID()}${ext ? '.' + ext : ''}`;

  //       const { error: uploadError } = await supabaseClinet.storage
  //         .from(POST_MEDIA_BUCKET)
  //         .upload(filePath, m.file);

  //       if (uploadError) {
  //         console.log('Upload error', uploadError);
  //         updateMedia(m.key, { status: 'failed' });
  //         return;
  //       }

  //       const { data: publicUrlData } = supabaseClinet.storage
  //         .from(POST_MEDIA_BUCKET)
  //         .getPublicUrl(filePath);

  //       const publicUrl = publicUrlData?.publicUrl;

  //       URL.revokeObjectURL(m.url);

  //       updateMedia(m.key, {
  //         url: publicUrl,
  //         key: filePath,
  //         file: undefined,
  //         status: 'uploaded',
  //       });
  //     } catch (error) {
  //       console.log('Unexpected upload error', error);
  //       updateMedia(m.key, { status: 'failed' });
  //     }
  //   })
  // );
};
