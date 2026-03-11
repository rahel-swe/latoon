import { useLocaleTextStyle } from "@/src/hooks/locale/use-locale-text-style";
import { Textarea } from "@latoon/ui/components/textarea";
import { cn } from "@latoon/ui/lib/utils";
import { useFormContext } from "react-hook-form";

const ContentInput = ({
  isSubmitting,
  placeholder,
  className,
}: {
  isSubmitting: boolean;
  placeholder: string;
  className?: string;
}) => {
  const { localeStyle } = useLocaleTextStyle();
  const { register, watch } = useFormContext<{ content: string }>();
  const content = watch("content");
  const style = localeStyle(content);

  return (
    <Textarea
      dir={style.dir}
      className={cn(
        "rounded-4xl border-0 py-3 dark:bg-transparent focus-visible:border-0 focus-visible:ring-0 resize-none flex-1",
        style.localeClassName,
        className,
      )}
      placeholder={placeholder}
      {...register("content")}
      disabled={isSubmitting}
      maxLength={1500}
    />
  );
};

export default ContentInput;
