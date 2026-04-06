import CreateHeader from "@/src/components/create-header";
import PostEditForm from "@/src/components/post/post-edit-form";
import { CreateType } from "@/src/constants/create-items";
import { redirect } from "@/src/i18n/navigation";
import { serverApiGet } from "@/src/lib/server-api";
import { Post } from "@contracts/shared/types/post-type";
import { User } from "better-auth";
import { getLocale } from "next-intl/server";

const pickPath = (id: string) => ({
  post: `/api/posts/${id}`,
  verify: `/api/verify/${id}`,
  help: `/api/help`,
  directory: `/api/directory/${id}`,
});

const RENDER_FORM = ({ data }: { data: Post }) => ({
  post: <PostEditForm post={data} />,
  verify: <div>Verify Item Form</div>,
  help: <div>Quick Help UI</div>,
  directory: <div>Directory Form</div>,
});

type CreateParams = {
  type: CreateType;
  id: string;
};

const CreatePage = async ({ params }: { params: Promise<CreateParams> }) => {
  const { type, id } = await params;
  // const locale = await getLocale();

  const path = pickPath(id)[type];
  const post = await serverApiGet<Post>({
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

  return (
    <>
      <CreateHeader type={type} mode="edit" />
      {RENDER_FORM({ data: post })[type]}
    </>
  );
};

export default CreatePage;
