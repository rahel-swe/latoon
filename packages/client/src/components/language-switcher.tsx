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
import { useState, useTransition } from 'react';
import { usePathname, useRouter } from '../i18n/navigation';
import { useParams } from 'next/navigation';
import { LocaleType } from '../app/[locale]/layout';
import { cn } from '@latoon/ui/lib/utils';

const labels = {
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

const LanguageSwitcher = ({
  triggerClassName,
}: {
  triggerClassName?: string;
}) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const params = useParams();
  const locale = useLocale();

  const onLocaleChange = (selectedLocale: LocaleType) => {
    startTransition(() => {
      router.replace(
        // @ts-expect-error -- TypeScript will validate that only known `params`
        // are used in combination with a given `pathname`. Since the three will
        // always match for the current route, we can skip runtime checks.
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
        className={cn('backdrop-blur-xl', triggerClassName)}
      >
        <SelectValue>{labels[locale as LocaleType].itemLabel}</SelectValue>
      </SelectTrigger>
      <SelectContent className={cn('bg-background/10 backdrop-blur-xl')}>
        <SelectGroup>
          <SelectLabel>{labels[locale as LocaleType].groupLabel}</SelectLabel>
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

export default LanguageSwitcher;
