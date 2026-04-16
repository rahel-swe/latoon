import {
   AccordionContent,
   AccordionItem,
   AccordionTrigger,
} from '@latoon/ui/components/accordion';
import { CardTitle, CardDescription } from '@latoon/ui/components/card';
import Link from 'next/link';
import { ReactNode } from 'react';

export type SettingConfig = {
   value: string;
   icon: ReactNode;
   title: string;
   description: string;
   href?: string;
   content?: ReactNode;
};

const SettingAccordionItem = ({
   value,
   icon,
   title,
   description,
   href,
   content,
}: SettingConfig) => (
   <AccordionItem
      value={value}
      className="border p-4 rounded-xl hover:bg-secondary/30"
   >
      {href ? (
         // Link items (Profile, Account)
         <Link href={href} className="w-full flex flex-col gap-3 py-1">
            <CardTitle className="flex items-center gap-2">
               {icon}
               <span className="text-sm">{title}</span>
            </CardTitle>
            <CardDescription>{description}</CardDescription>
         </Link>
      ) : (
         <>
            <AccordionTrigger
               className="gap-4 flex-col hover:no-underline py-2"
               showDownIcon={false}
            >
               <CardTitle className="flex items-center gap-2">
                  {icon}
                  {title}
               </CardTitle>
               <CardDescription>{description}</CardDescription>
            </AccordionTrigger>
            <AccordionContent className="pt-2">{content}</AccordionContent>
         </>
      )}
   </AccordionItem>
);

export default SettingAccordionItem;
