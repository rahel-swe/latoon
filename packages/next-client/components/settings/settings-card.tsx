import { Card, CardContent, CardDescription, CardHeader } from '../ui/card';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SettingCardProps = {
  headerNode: ReactNode;
  description?: string;
  children?: ReactNode;
  className?: string;
};

const SettingCard: React.FC<SettingCardProps> = ({
  headerNode,
  description,
  children,
  className,
}) => {
  return (
    <Card
      className={cn(
        'space-y-0 gap-2 border rounded-2xl bg-card relative',
        className,
      )}
    >
      <CardHeader className="ml-4 sm:ml-0 flex items-center gap-2">
        {headerNode}
      </CardHeader>
      <CardContent>
        {description && <CardDescription>{description}</CardDescription>}
        {children}
      </CardContent>
    </Card>
  );
};

export default SettingCard;
