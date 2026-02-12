import { Eye, EyeClosed } from 'lucide-react';
import { useAuthFormStore } from '@/src/store/auth-form-store';
import { Button } from '@latoon/ui/components/button';

const ShowPasswordButton = () => {
  const isShowPassword = useAuthFormStore((s) => s.isShowPassword);
  const onShowPassword = useAuthFormStore((s) => s.setShowPassword);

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
