import PostForm from '@/src/components/post/post-form';
import { CreateType } from '@/src/constants/create-items';
import CreateLayout from '@/src/layouts/create-layout';
import { notFound } from 'next/navigation';
import { JSX } from 'react';

export type CreateMode = 'new' | 'edit';

const CreatePage = async ({ params }: { params: { type: CreateType } }) => {
  const { type } = await params;

  const createComponents: Record<CreateType, () => JSX.Element> = {
    post: () => <PostForm />,
    verify: () => <div>Verify Item Form</div>,
    directory: () => <div>Directory Form</div>,
    help: () => <div>Quick Help UI</div>,
  };

  const Component = createComponents[type];
  if (!Component) notFound();

  return (
    <CreateLayout type={type}>
      <Component />
    </CreateLayout>
  );
};

export default CreatePage;
