import PostCreateForm from '@/src/components/post/post-create-form';
import { CreateType } from '@/src/constants/create-items';
import CreateLayout from '@/src/layouts/create-layout';

const createComponents = () => ({
  post: <PostCreateForm />,
  verify: <div>Verify Item Form</div>,
  help: <div>Quick Help UI</div>,
  directory: <div>Directory Form</div>,
});

type Props = {
  params: Promise<{ type: CreateType }>;
};

const CreatePage = async ({ params }: Props) => {
  const { type } = await params;
  const Component = createComponents()[type];

  return (
    <CreateLayout type={type} mode={'new'}>
      {Component}
    </CreateLayout>
  );
};

export default CreatePage;
