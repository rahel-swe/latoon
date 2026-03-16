import { Button } from "@latoon/ui/components/button";
import { useTranslations } from "next-intl";
import { Link } from "../i18n/navigation";

const AuthButtons = () => {
  const t = useTranslations("Auth");

  return (
    <div className="flex items-center gap-2">
      <Button asChild variant="outline" className="px-5 backdrop-blur-2xl">
        <Link href="/sign-in">{t("signIn.submit")}</Link>
      </Button>
      <Button asChild className="px-4">
        <Link href="/sign-up">{t("signUp.submit")}</Link>
      </Button>
    </div>
  );
};

export default AuthButtons;
