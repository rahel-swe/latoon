'use client';

import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectGroup,
   SelectValue,
   SelectLabel,
} from '@latoon/ui/components/select';
import { cn } from '@latoon/ui/lib/utils';

import { AnimatePresence, motion } from 'framer-motion';
import { detectLanguageScript } from '@/src/lib/language-detector';
import { useLocaleSwitcher } from '@/src/hooks/locale/use-locale-switcher';

const LocaleSwitcher = ({ className }: { className?: string }) => {
   const { locale, groupLabel, labels, localesList, onLocaleChange } =
      useLocaleSwitcher();

   return (
      <Select onValueChange={onLocaleChange} value={locale}>
         <SelectTrigger className={cn('py-5 dark:border-border', className)}>
            <SelectValue>{labels[locale].itemLabel}</SelectValue>
         </SelectTrigger>

         <SelectContent className={cn('border-border/50 dark:border-border')}>
            <SelectGroup>
               <AnimatePresence mode="wait">
                  <motion.div
                     key={groupLabel}
                     initial={{ opacity: 0, y: -4 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: 4 }}
                     transition={{ duration: 0.25, ease: 'easeInOut' }}
                  >
                     <SelectLabel
                        className={cn(
                           'text-foreground/70 dark:text-muted-foreground min-w-40 text-center',
                           detectLanguageScript(groupLabel)
                              ? 'font-arb'
                              : 'font-sans'
                        )}
                     >
                        {groupLabel}
                     </SelectLabel>
                  </motion.div>
               </AnimatePresence>

               {localesList.map((cur) => (
                  <SelectItem
                     value={cur}
                     key={cur}
                     className={
                        detectLanguageScript(labels[cur].itemLabel)
                           ? 'font-arb'
                           : 'font-sans'
                     }
                  >
                     {labels[cur].itemLabel}
                  </SelectItem>
               ))}
            </SelectGroup>
         </SelectContent>
      </Select>
   );
};

export default LocaleSwitcher;
