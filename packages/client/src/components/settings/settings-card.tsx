import { Link } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SettingCardProps = {
  icon: ReactNode;
  title: string;
  description?: string;
  children?: ReactNode;
  link?: string;
  className?: string;
  linkClassName?: string;
};

const SettingCard: React.FC<SettingCardProps> = ({
  icon,
  title,
  description,
  children,
  className,
  linkClassName,
  link,
}) => {
  const card = (
    <Card
      className={cn('space-y-0 gap-2 border rounded-2xl bg-card', className)}
    >
      <CardHeader className="ml-4 sm:ml-0 flex items-center gap-2">
        {icon}
        <CardTitle className="text-sm">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {description && <CardDescription>{description}</CardDescription>}
        {children}
      </CardContent>
    </Card>
  );

  return link ? (
    <Link to={link} className={linkClassName} viewTransition>
      {card}
    </Link>
  ) : (
    card
  );
};

export default SettingCard;
