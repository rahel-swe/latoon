import PostEditForm from '@/src/components/post/post-edit-form';
import ServiceEditForm from '@/src/components/form/service-edit-form';
import { CreateType } from '@/src/constants/create-items';
import { redirect } from '@/src/i18n/navigation';
import { serverApiGet } from '@/src/lib/server-api';
import { Post } from '@contracts/shared/types/post-type';
import { User } from 'better-auth';
import { getLocale } from 'next-intl/server';
import { Service } from '@contracts/shared/types/service-type';

const pickPath = (id: string) => ({
   post: `/api/posts/${id}`,
   service: `/api/services/${id}`,
   verify: `/api/verifies/${id}`,
   help: `/api/helps`,
});

const RENDER_FORM = ({ data }: { data: Post | Service }) => ({
   post: <PostEditForm post={data as Post} />,
   service: <ServiceEditForm service={data as Service} />,
   verify: <div>Verify Item Form</div>,
   help: <div>Quick Help UI</div>,
});

type CreateParams = {
   type: CreateType;
   id: string;
};

const CreatePage = async ({ params }: { params: Promise<CreateParams> }) => {
   const { type, id } = await params;
   // const locale = await getLocale();

   const path = pickPath(id)[type];
   const data = await serverApiGet<Post | Service>({
      path,
   });

   // *** In Production not seding cookies but in Development do

   // const user = await serverApiGet<User>({
   //   path: "/api/users/me",
   //   options: {
   //     auth: true,
   //   },
   // });

   // if (user.id !== post.author._id)
   //   redirect({
   //     href: "/feed?reason=auth",
   //     locale,
   //   });

   return <>{RENDER_FORM({ data })[type]}</>;
};

export default CreatePage;
