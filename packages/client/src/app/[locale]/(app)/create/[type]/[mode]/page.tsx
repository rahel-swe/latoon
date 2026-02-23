import PostForm from '@/src/components/post/post-form';
import { CreateType } from '@/src/constants/create-items';
import CreateLayout, { CreateMode } from '@/src/layouts/create-layout';
import { authClient } from '@/src/lib/auth-client';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

const CreatePage = async ({
  params,
}: {
  params: { type: CreateType; mode: CreateMode };
}) => {
  const { data, error } = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
    },
  });
  const { type, mode } = await params;

  if (error) {
    console.log(error);

    return (
      <p className="mx-auto w-min mt-10 text-red-400 text-lg whitespace-nowrap">
        Failed to fetch user data {error?.message}.
      </p>
    );
  }

  return (
    <CreateLayout type={type} mode={mode}>
      {type === 'post' && (
        <PostForm mode={mode} authorId={data?.user.id as string} />
      )}
      {type === 'verify' && <div>Verify Item Form</div>}
      {type === 'help' && <div>Directory Form</div>}
      {type === 'directory' && <div>Quick Help UI</div>}
      {!type && notFound()}
    </CreateLayout>
  );
};

export default CreatePage;
