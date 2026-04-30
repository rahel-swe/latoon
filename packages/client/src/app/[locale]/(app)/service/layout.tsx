import { ReactNode } from 'react';

const ServiceLayout = ({ children }: { children: ReactNode }) => {
   return <div className="grid h-full min-h-0 w-full">{children}</div>;
};

export default ServiceLayout;
