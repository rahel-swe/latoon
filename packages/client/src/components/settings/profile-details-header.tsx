import { cn } from '@latoon/ui/lib/utils';
import UserAvatar from '../user-avatar';
import ChangeImage from '../change-avatar';
import ProfileCoverImage from '../profile-cover-image';

interface ProfileHeaderProps {
   className?: string;
}

const ProfileDetailsHeader = ({ className }: ProfileHeaderProps) => {
   return (
      <section className={cn('w-full px-5 mb-12', className)}>
         <div className="relative bg-secondary rounded-md max-w-160 w-full">
            <ProfileCoverImage />
            <ChangeImage className="translate-x-25" target="cover" />

            <div className="absolute -bottom-14 left-10 flex items-center gap-4">
               <div className="relative">
                  <UserAvatar className="size-28 rounded-xl" />
                  <ChangeImage target="avatar" />
               </div>
            </div>
         </div>
      </section>
   );
};

export default ProfileDetailsHeader;
