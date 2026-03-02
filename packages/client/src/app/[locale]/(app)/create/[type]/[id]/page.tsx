import PostEditForm from '@/src/components/post/post-edit-form';
import { CreateType } from '@/src/constants/create-items';
import CreateLayout from '@/src/layouts/create-layout';
import { baseURL } from '@/src/lib/api-client';
import { Post } from '@contracts/shared/types/post-types';
import { cookies } from 'next/headers';

const pickUrl = (id: string) => ({
  post: `${baseURL}/api/posts/${id}`,
  verify: `${baseURL}/api/verify/${id}`,
  help: `${baseURL}/api/help`,
  directory: `${baseURL}/api/directory/${id}`,
});

const pickComponent = ({ data }: { data: Post }) => ({
  post: <PostEditForm post={data} />,
  verify: <div>Verify Item Form</div>,
  help: <div>Quick Help UI</div>,
  directory: <div>Directory Form</div>,
});

const CreatePage = async ({
  params,
}: {
  params: Promise<{ type: CreateType; id: string }>;
}) => {
  const cookieStore = await cookies();
  const { type, id } = await params;
  console.log("cookie" + cookieStore.toString())

  const url = pickUrl(id)[type];
  const res = await fetch(url, {
    cache: 'no-store',
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  console.log("response" + res);

  const data = res.ok ? await res?.json() : undefined;
  console.log("data from" +data);

  const Component = pickComponent({ data: data.data })[type];

  return (
    <CreateLayout type={type} mode={'edit'}>
      {Component}
    </CreateLayout>
  );
};

export default CreatePage;
