'use client';

import AuthRequiredDrawer from '@/src/components/auth-required-drawer';
import { useAuthRequiredAction } from '@/src/hooks/use-auth-required-action';
import type { AppFile, Location } from '@contracts/shared/types/entities-type';
import type { EventType, EventStatus } from '@contracts/shared/types/post-type';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
} from '@latoon/ui/components/dropdown-menu';
import { toast } from '@latoon/ui/components/sonner';
import { Flag, MoreVertical } from 'lucide-react';
import { useTranslations } from 'next-intl';
import PostMenuDeleteItem from './post-menu-delete-item';
import PostMenuEditItem from './post-menu-edit-item';
import PostMenuLocationItem from './post-menu-location-item';
import PostMenuMarkItem from './post-menu-mark-item';
import PostMenuCopyLinkItem from './post-menu-copy-link-item';
import DeleteResourceDialog from '../delete-resource-dialog';
import { usePostDelete } from '@/src/hooks/use-post-delete';

type PostDropdownMenuProps = {
   media?: AppFile[];
   authorId: string;
   postId: string;
   postType?: EventType;
   currentStatus?: EventStatus;
   location?: Location;
};

const PostDropdownMenu = ({
   authorId,
   postId,
   media,
   currentStatus,
   postType,
   location,
}: PostDropdownMenuProps) => {
   const tCommon = useTranslations('Common.toast');
   const {
      openAuthDrawer,
      setOpenAuthDrawer,
      isPending,
      isAuthenticated,
      user,
   } = useAuthRequiredAction();
   const { deletePost, openDialog, setOpenDialog } = usePostDelete(
      postId,
      media
   );

   if (isPending) return;

   return (
      <>
         <DeleteResourceDialog
            entity={'post'}
            onConfirm={deletePost}
            onOpenChange={setOpenDialog}
            open={openDialog}
         />
         <DropdownMenu>
            <DropdownMenuTrigger className="mx-2 focus-visible:border-none cursor-pointer">
               <MoreVertical className="size-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="me-6 sm:me-12 lg:me-16">
               {user?.id !== authorId && (
                  <DropdownMenuItem
                     onClick={() => {
                        if (!isAuthenticated) {
                           setOpenAuthDrawer(true);
                           return;
                        }

                        toast.info(tCommon('comingSoon'));
                     }}
                  >
                     <Flag /> Report
                  </DropdownMenuItem>
               )}

               {user?.id === authorId && (
                  <div>
                     <PostMenuMarkItem
                        postId={postId}
                        currentStatus={currentStatus}
                     />
                     <PostMenuEditItem postId={postId} />
                     <PostMenuDeleteItem onClick={() => setOpenDialog(true)} />
                  </div>
               )}

               <PostMenuLocationItem location={location} postType={postType} />
               <PostMenuCopyLinkItem postId={postId} />
            </DropdownMenuContent>
            <AuthRequiredDrawer
               open={openAuthDrawer}
               onOpenChange={setOpenAuthDrawer}
            />
         </DropdownMenu>
      </>
   );
};

export default PostDropdownMenu;
