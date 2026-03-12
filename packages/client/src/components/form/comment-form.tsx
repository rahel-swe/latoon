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
      <div className="dark:bg-input w-[calc(100%-1rem)] flex items-center px-1.5 rounded-lg sm:rounded-full fixed bottom-0 z-40 bg-background sm:static mb-2 ms-2 backdrop-blur-3xl">
        <UserAvatar className="size-8 self-start mt-[0.4rem]" />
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
            "dark:bg-background/90 dark:hover:bg-background/50 cursor-pointer self-end mb-1.5 rounded-sm",
          )}
          disabled={!isValid || isSubmitting}
        >
          Send
        </Button>
      </div>
    </FormProvider>
  );
};

export default CommentForm;
