import * as React from 'react';
import { Globe, Lock, CircleCheck } from 'lucide-react';
import { cn } from '@latoon/ui/lib/utils';
import { RadioGroup, RadioGroupItem } from '@latoon/ui/components/radio-group';
import { Label } from '@latoon/ui/components/label';

const options = [
   {
      value: 'public',
      label: 'Public',
      description: 'Visible to everyone',
      icon: Globe,
   },
   {
      value: 'private',
      label: 'Private',
      description: 'Only you can see',
      icon: Lock,
   },
];

const PrivacySettings: React.FC = () => {
   return (
      <section className="px-6 py-4">
         <RadioGroup
            // value={privacy.profileVisibility}
            // onValueChange={(v) =>
            //   update({ profileVisibility: v as 'public' | 'private' })
            // }
            className="flex items-center gap-4"
         >
            {options.map((option) => {
               const Icon = option.icon;
               return (
                  <div key={option.value} className="relative">
                     <RadioGroupItem
                        id={option.value}
                        value={option.value}
                        className="peer sr-only"
                     />
                     <Label
                        htmlFor={option.value}
                        className={cn(
                           'group flex flex-col items-start gap-1 px-4 py-2 rounded-md border cursor-pointer transition',
                           'hover:bg-accent hover:text-accent-foreground',
                           'peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 peer-data-[state=checked]:text-primary'
                        )}
                     >
                        <div className="flex items-center gap-2">
                           <Icon className="h-4 w-4" />
                           <span className="font-medium text-sm">
                              {option.label}
                           </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                           {option.description}
                        </p>
                     </Label>
                     <CircleCheck className="absolute -top-1 -right-1 h-5 w-5 text-primary fill-blue-500 stroke-white peer-data-[state=unchecked]:hidden" />
                  </div>
               );
            })}
         </RadioGroup>
      </section>
   );
};

export default PrivacySettings;
