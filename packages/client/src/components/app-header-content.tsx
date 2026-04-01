import AppHeaderAuthButtons from "./app-header-auth-buttons";
import AppHeaderEnd from "./app-header-end";

type AppHeaderContentProps = {
  isAuthenticated: boolean;
};

const AppHeaderContent = ({ isAuthenticated }: AppHeaderContentProps) => {
  if (!isAuthenticated) return <AppHeaderAuthButtons />;

  return <AppHeaderEnd />;
};

export default AppHeaderContent;
