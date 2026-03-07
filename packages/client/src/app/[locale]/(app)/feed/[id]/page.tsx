const PostDetailsPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;

  return <div>Post Id: {id}</div>;
};

export default PostDetailsPage;
