import { useSidebar } from '@/components/ui/sidebar';
import { ModeToggle } from './mode-toggle';

export function NavSecondary() {
  const { open, isMobile } = useSidebar();
  return (
    <ModeToggle
      className={`mt-auto ${!isMobile && !open && 'flex-col self-end'}`}
    />
  );
}
