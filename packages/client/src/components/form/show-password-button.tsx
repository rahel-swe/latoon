import { Eye, EyeClosed } from 'lucide-react';
import { useAuthStore } from '@/src/store/auth-store';
import { Button } from '@latoon/ui/components/button';

const ShowPasswordButton = () => {
   const isShowPassword = useAuthStore((s) => s.isShowPassword);
   const onShowPassword = useAuthStore((s) => s.setShowPassword);

   return (
      <Button
         className="absolute top-1.5 end-2 hover:bg-transparent cursor-pointer"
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
