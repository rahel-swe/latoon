import PostCreateForm from "@/src/components/post/post-create-form";
import { CreateType } from "@/src/constants/create-items";
import CreateLayout from "@/src/components/layouts/create-layout";

const pickComponent = {
  post: <PostCreateForm />,
  verify: <div>Verify Item Form</div>,
  help: <div>Quick Help UI</div>,
  directory: <div>Directory Form</div>,
};

type Props = {
  params: Promise<{ type: CreateType }>;
};

const CreatePage = async ({ params }: Props) => {
  const { type } = await params;
  const Component = pickComponent[type];

  return (
    <CreateLayout type={type} mode={"new"}>
      {Component}
    </CreateLayout>
  );
};

export default CreatePage;
