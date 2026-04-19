import { ReactNode } from 'react';

const CreateLayout = ({ children }: { children: ReactNode }) => {
   return (
      <div className="h-full w-full sm-pt-page sm:px-2">
         <div
            className={
               'flex flex-col max-w-dvw max-h-dvh min-h-0 h-full w-full relative sm:max-w-172 sm:border-x mx-auto sm:border-t sm:rounded-t-4xl'
            }
         >
            {children}
         </div>
      </div>
   );
};

export default CreateLayout;
