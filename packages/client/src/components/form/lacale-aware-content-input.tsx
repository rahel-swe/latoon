import { useLocaleTextStyle } from "@/src/hooks/locale/use-locale-text-style";
import { Textarea } from "@latoon/ui/components/textarea";
import { cn } from "@latoon/ui/lib/utils";
import { useFormContext } from "react-hook-form";

const LocaleAwareContentInput = ({
  isSending,
  placeholder,
  formName = "content",
  className,
}: {
  isSending: boolean;
  placeholder: string;
  formName?: "content" | "description";
  className?: string;
}) => {
  const { localeStyle } = useLocaleTextStyle();
  const { register, watch } = useFormContext<
    { content: string } | { description: string }
  >();
  const content = watch(formName);
  const style = localeStyle(content);

  return (
    <Textarea
      dir={style.dir}
      className={cn("resize-none flex-1", style.localeClassName, className)}
      placeholder={placeholder}
      {...register(formName)}
      disabled={isSending}
      maxLength={1500}
    />
  );
};

export default LocaleAwareContentInput;
