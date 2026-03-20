"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectGroup,
  SelectValue,
  SelectLabel,
} from "@latoon/ui/components/select";
import { cn } from "@latoon/ui/lib/utils";

import { AnimatePresence, motion } from "framer-motion";
import { detectLanguageScript } from "@/src/lib/language-detector";
import { useLocaleSwitcher } from "@/src/hooks/locale/use-locale-switcher";
import { Languages } from "lucide-react";

const LocaleSwitcher = ({
  className,
  showIcon = false,
  showLabel = true,
}: {
  className?: string;
  showIcon?: boolean;
  showLabel?: boolean;
}) => {
  const { locale, groupLabel, labels, localesList, onLocaleChange } =
    useLocaleSwitcher();

  return (
    <Select onValueChange={onLocaleChange} value={locale}>
      <SelectTrigger
        className={cn("backdrop-blur-xl py-5 dark:border-border", className)}
      >
        <SelectValue>
          {showLabel && labels[locale].itemLabel}
          {showIcon && <Languages className="size-5.5" />}
        </SelectValue>
      </SelectTrigger>

      <SelectContent
        className={cn(
          "bg-background/10 backdrop-blur-xl border-border/50 dark:border-border",
        )}
      >
        <SelectGroup>
          <AnimatePresence mode="wait">
            <motion.div
              key={groupLabel}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              <SelectLabel
                className={cn(
                  "text-foreground/70 dark:text-muted-foreground min-w-40 text-center",
                  detectLanguageScript(groupLabel) ? "font-arb" : "font-sans",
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
                  ? "font-arb"
                  : "font-sans"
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
