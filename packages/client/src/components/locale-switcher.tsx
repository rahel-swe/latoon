'use client';

import { Locale, useLocale } from 'next-intl';
import { routing } from '@/src/i18n/routing';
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
import { usePathname, useRouter } from '../i18n/navigation';
import { useParams } from 'next/navigation';
import { LocaleType } from '../app/[locale]/layout';
import { cn } from '@latoon/ui/lib/utils';
import { Spinner } from '@latoon/ui/components/spinner';
import { AnimatePresence, motion } from 'framer-motion';

const labels: Record<
  LocaleType,
  {
    groupLabel: string;
    itemLabel: string;
    dir: 'ltr' | 'rtl';
  }
> = {
  en: {
    groupLabel: 'Select your app language',
    itemLabel: 'English',
    dir: 'ltr',
  },
  ps: {
    groupLabel: 'د اپلیکیشن ژبه وټاکئ',
    itemLabel: 'پښتو',
    dir: 'rtl',
  },
  fa: {
    groupLabel: 'زبان برنامه را انتخاب کنید',
    itemLabel: 'فارسی',
    dir: 'rtl',
  },
};

const locales: LocaleType[] = ['en', 'ps', 'fa'];

const LocaleSwitcher = ({
  triggerClassName,
}: {
  triggerClassName?: string;
}) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const params = useParams();
  const locale = useLocale() as LocaleType;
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

  const onLocaleChange = (selectedLocale: LocaleType) => {
    startTransition(() => {
      router.replace(
        // @ts-expect-error route params are consistent
        { pathname, params },
        { locale: selectedLocale },
      );
    });
    router.refresh();
  };

  return (
    <Select onValueChange={onLocaleChange} value={locale}>
      <SelectTrigger
        disabled={isPending}
        className={cn('backdrop-blur-xl py-5', triggerClassName)}
      >
        <SelectValue>
          {isPending && <Spinner className="size-5" strokeWidth={3} />}
          {labels[locale as LocaleType].itemLabel}
        </SelectValue>
      </SelectTrigger>
      <SelectContent className={cn('bg-background/10 backdrop-blur-xl')}>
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
              <SelectLabel className="min-w-40 text-center">
                {groupLabel}
              </SelectLabel>
            </motion.div>
          </AnimatePresence>
          {routing.locales.map((cur) => (
            <SelectItem
              value={cur}
              key={cur}
              className={labels[cur].dir === 'rtl' ? 'font-arb' : 'font-sans'}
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
