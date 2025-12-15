import { Button } from '../ui/button';
import { Eye, EyeClosed } from 'lucide-react';
import { useFormStore } from '@/store/form-store';

const ShowPasswordButton = () => {
  const isShowPassword = useFormStore((s) => s.isShowPassword);
  const onShowPassword = useFormStore((s) => s.onShowPassword);

  return (
    <Button
      className="absolute top-1.5 right-2 hover:bg-transparent cursor-pointer"
      variant="ghost"
      size="icon"
      type="button"
      onClick={onShowPassword}
    >
      {!isShowPassword ? <Eye className="size-5" /> : <EyeClosed />}
    </Button>
  );
};

export default ShowPasswordButton;
