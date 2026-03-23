import AppHeaderAuthButtons from "./app-header-auth-buttons";
import AppHeaderEnd from "./app-header-end";

type AppHeaderContentProps = {
  isAuthenticated: boolean;
  isDetailsPage: boolean;
};

const AppHeaderContent = ({
  isAuthenticated,
  isDetailsPage,
}: AppHeaderContentProps) => {
  const title = null;

  if (!isAuthenticated) {
    return <AppHeaderAuthButtons />;
  }

  if (isDetailsPage) {
    return <p>{title ?? "No title"}</p>;
  }

  return <AppHeaderEnd />;
};

export default AppHeaderContent;
