import ServiceForm from "@/src/components/form/service-form";
import PostCreateForm from "@/src/components/post/post-create-form";
import { CreateType } from "@/src/constants/create-items";
import { redirect } from "@/src/i18n/navigation";
import { serverApiGet } from "@/src/lib/server-api";
import { User } from "better-auth";
import { getLocale } from "next-intl/server";

const RENDER_FORM = {
  post: <PostCreateForm />,
  verify: <div>Verify Item Form</div>,
  service: <ServiceForm />,
  help: <div>Quick Help UI</div>,
};

type Props = {
  params: Promise<{ type: CreateType }>;
};

const CreatePage = async ({ params }: Props) => {
  const locale = await getLocale();
  const { type } = await params;
  const user = await serverApiGet<User>({
    path: "/api/users/me",
    options: {
      auth: true,
    },
  });

  if (!user)
    redirect({
      href: "/sign-in?reason=auth",
      locale,
    });

  return <>{RENDER_FORM[type]}</>;
};

export default CreatePage;
