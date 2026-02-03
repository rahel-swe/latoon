import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from '@latoon/ui/components/card';
import type { ReactNode } from 'react';
import { cn } from '@latoon/ui/lib/utils';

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
        'gap-2 relative shadow-none hover:bg-secondary/30',
        className,
      )}
    >
      <CardHeader className="flex items-center gap-2">{headerNode}</CardHeader>
      <CardContent>
        {description && <CardDescription>{description}</CardDescription>}
        {children}
      </CardContent>
    </Card>
  );
};

export default SettingCard;
