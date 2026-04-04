import CreateHeader from "@/src/components/create-header";
import PostEditForm from "@/src/components/post/post-edit-form";
import { CreateType } from "@/src/constants/create-items";
import { serverApiGet } from "@/src/lib/server-api";
import { Post } from "@contracts/shared/types/post-type";

const pickPath = (id: string) => ({
  post: `/api/posts/${id}`,
  verify: `/api/verify/${id}`,
  help: `/api/help`,
  directory: `/api/directory/${id}`,
});

const RENDERERS = ({ data }: { data: Post }) => ({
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

  const path = pickPath(id)[type];
  const data = await serverApiGet<Post>({
    path,
    options: {
      auth: true,
    },
  });

  return (
    <>
      <CreateHeader type={type} mode="edit" />
      {RENDERERS({ data: data })[type]}
    </>
  );
};

export default CreatePage;
