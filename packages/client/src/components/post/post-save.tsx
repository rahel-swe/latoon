import {
  usePostSavesQuery,
  useSavePostMutation,
  useUnsavePostMutation,
} from "@/src/queries/save-query";
import { Save } from "@contracts/shared/types/post-types";
import { toast } from "@latoon/ui/components/sonner";
import { Toggle } from "@latoon/ui/components/toggle";
import { Bookmark } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

const PostSave = ({
  userId,
  postId,
  saveData,
}: {
  userId?: string;
  postId: string;
  saveData?: Save[];
}) => {
  const t = useTranslations("Common.toast");
  const e = useTranslations("Entities");

  const isInitiallySaved = useMemo(
    () => saveData?.some((save) => save.user._id === userId),
    [saveData, userId],
  );

  const [isSaved, setIsSaved] = useState(isInitiallySaved ?? false);

  const { mutate: savePost } = useSavePostMutation();
  const { mutate: unsavePost } = useUnsavePostMutation();

  const handleSave = () => {
    const nextSaved = !isSaved;
    setIsSaved(nextSaved);

    const mutation = nextSaved ? savePost : unsavePost;

    if (!nextSaved) {
      // toast.loading(t("unsavingEntity", { entity: e("post") }));
    } else {
      // toast.loading(t("savingEntity", { entity: e("post") }));
    }

    mutation(postId, {
      onSuccess: () => {
        toast.dismiss();
        nextSaved
          ? toast.success(t("entitySaved", { entity: e("post") }))
          : toast.success(t("entityUnsaved", { entity: e("post") }));
      },
    });
  };

  return (
    <Toggle
      pressed={isSaved}
      onPressedChange={handleSave}
      aria-label={t("savingEntity", { entity: e("post") })}
      size="sm"
      className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-primary data-[state=on]:*:[svg]:stroke-primary cursor-pointer"
    >
      <Bookmark className="size-5" />
    </Toggle>
  );
};

export default PostSave;
