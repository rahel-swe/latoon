import { ReactNode } from "react";

const CreateLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div
      className={
        "flex flex-col max-w-dvw max-h-dvh min-h-0 h-full w-full relative sm:max-w-172 md:border-x mx-auto"
      }
    >
      {children}
    </div>
  );
};

export default CreateLayout;
