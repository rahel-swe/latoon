import { Button } from "@latoon/ui/components/button";
import UserAvatar from "../user-avatar";
import ContentInput from "../post/content-input";
import { FormProvider, useForm } from "react-hook-form";
import { cn } from "@latoon/ui/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { commentSchema } from "@contracts/shared/schemas/comment-schema";

const CommentForm = () => {
  const form = useForm({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      content: "",
    },
    mode: "onChange",
  });
  const {
    handleSubmit,
    formState: { isValid, isSubmitting },
  } = form;

  const onSend = (values: { content: string }) => {
    console.log(values);
  };

  return (
    <FormProvider {...form}>
      <div className="w-full max-w-dvw flex items-center gap-2 fixed bottom-0 z-40 bg-background border-t sm:border-0 sm:rounded-xl overflow-hidden sm:static">
        <div className="sm:rounded-l-xl dark:bg-input/70 w-full flex items-center px-[0.33rem] sm:px-2">
          <UserAvatar className="size-7.5 rounded-full self-start mt-1.5" />
          <ContentInput
            isSubmitting={isSubmitting}
            placeholder="Add a comment"
            className="text-sm rounded-none py-3 wrap-break-word scrollbar-none whitespace-pre-wrap ps-1 pe-0 min-h-7 max-h-50 overflow-y-auto"
          />
          <Button
            size={"sm"}
            type="submit"
            onClick={handleSubmit(onSend)}
            variant={"secondary"}
            className={cn(
              "dark:bg-background/90 dark:hover:bg-background/50 cursor-pointer self-end mb-1.5",
            )}
            disabled={!isValid || isSubmitting}
          >
            Send
          </Button>
        </div>
      </div>
    </FormProvider>
  );
};

export default CommentForm;
