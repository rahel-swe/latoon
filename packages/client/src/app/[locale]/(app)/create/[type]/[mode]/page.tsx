import PostForm from '@/src/components/post/post-form';
import { CreateType } from '@/src/constants/create-items';
import CreateLayout, { CreateMode } from '@/src/layouts/create-layout';
import { notFound } from 'next/navigation';

const CreatePage = async ({
  params,
}: {
  params: { type: CreateType; mode: CreateMode };
}) => {
  const { type, mode } = await params;

  return (
    <CreateLayout type={type} mode={mode}>
      {type === 'post' && <PostForm mode={mode} />}
      {type === 'verify' && <div>Verify Item Form</div>}
      {type === 'help' && <div>Directory Form</div>}
      {type === 'directory' && <div>Quick Help UI</div>}
      {!type && notFound()}
    </CreateLayout>
  );
};

export default CreatePage;
