'use client';

import { useLocale } from 'next-intl';
import { locales, routing } from '@/src/i18n/routing';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectGroup,
  SelectValue,
  SelectLabel,
} from '@latoon/ui/components/select';
import { useEffect, useState, useTransition } from 'react';
import {
  usePathname,
  useRouter as useNextIntlRouter,
} from '../i18n/navigation';
import { useParams } from 'next/navigation';
import { cn } from '@latoon/ui/lib/utils';
import { Spinner } from '@latoon/ui/components/spinner';
import { AnimatePresence, motion } from 'framer-motion';
import { Locale } from '../types/locale-type';
import { detectLanguageScript } from '../lib/language-detector';
import { useRouter } from '@bprogress/next/app';

const labels: Record<
  Locale,
  {
    groupLabel: string;
    itemLabel: string;
  }
> = {
  en: {
    groupLabel: 'Select your app language',
    itemLabel: 'English',
  },
  ps: {
    groupLabel: 'د اپلیکیشن ژبه وټاکئ',
    itemLabel: 'پښتو',
  },
  fa: {
    groupLabel: 'زبان برنامه را انتخاب کنید',
    itemLabel: 'فارسی',
  },
};

const LocaleSwitcher = ({ className }: { className?: string }) => {
  const router = useRouter({
    customRouter: useNextIntlRouter,
  });

  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();

  const params = useParams();
  const locale = useLocale() as Locale;
  const [groupLabel, setGroupLabel] = useState(labels[locale].groupLabel);

  useEffect(() => {
    let index = locales.indexOf(locale);
    if (index === -1) index = 0;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGroupLabel(labels[locales[index]].groupLabel);

    const interval = setInterval(() => {
      index = (index + 1) % locales.length;
      const nextLocale = locales[index];

      setGroupLabel(labels[nextLocale].groupLabel);
    }, 1500);

    return () => clearInterval(interval);
  }, [locale]);

  const onLocaleChange = (selectedLocale: Locale) => {
    startTransition(() => {
      router.replace(
        // @ts-expect-error route params are consistent
        { pathname, params },
        { locale: selectedLocale, startPosition: 0.3 },
      );
    });
    router.refresh();
  };

  return (
    <Select onValueChange={onLocaleChange} value={locale}>
      <SelectTrigger
        disabled={isPending}
        className={cn('backdrop-blur-xl py-5 dark:border-border ', className)}
      >
        <SelectValue>
          {isPending && <Spinner className="size-5" strokeWidth={3} />}
          {labels[locale as Locale].itemLabel}
        </SelectValue>
      </SelectTrigger>
      <SelectContent
        className={cn(
          'bg-background/10 backdrop-blur-xl border-border/50 dark:border-border',
        )}
      >
        <SelectGroup>
          <AnimatePresence mode="wait">
            <motion.div
              key={groupLabel}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{
                duration: 0.25,
                ease: 'easeInOut',
              }}
            >
              <SelectLabel
                className={cn(
                  'text-foreground/70 dark:text-muted-foreground min-w-40 text-center',
                  detectLanguageScript(groupLabel) ? 'font-arb' : 'font-sans',
                )}
              >
                {groupLabel}
              </SelectLabel>
            </motion.div>
          </AnimatePresence>
          {routing.locales.map((cur) => (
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
