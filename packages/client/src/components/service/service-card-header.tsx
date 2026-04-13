import {
  Service,
  ServiceCategoryType,
} from '@contracts/shared/types/service-type';
import { Badge } from '@latoon/ui/components/badge';
import { CardHeader, CardTitle } from '@latoon/ui/components/card';
import {
  AlertCircle,
  BookOpen,
  Building2,
  Bus,
  CheckCircle,
  Flame,
  GraduationCap,
  HeartPulse,
  Hospital,
  Landmark,
  PhoneCall,
  School,
  Shield,
  Users,
  Zap,
} from 'lucide-react';
import React from 'react';

const SERVICE_CATEGORY_CONFIG: Record<
  ServiceCategoryType,
  { icon: React.ElementType; color: string }
> = {
  school: { icon: School, color: 'text-yellow-500' },
  university: { icon: School, color: 'text-yellow-600' },
  'police-office': { icon: Shield, color: 'text-blue-500' },
  'fire-department': { icon: Flame, color: 'text-red-500' },
  hospital: { icon: HeartPulse, color: 'text-green-500' },
  'government-office': { icon: Landmark, color: 'text-indigo-500' },
  library: { icon: BookOpen, color: 'text-purple-500' },
  transportation: { icon: Bus, color: 'text-orange-500' },
  'utility-service': { icon: Zap, color: 'text-teal-500' },
  'emergency-hotline': { icon: PhoneCall, color: 'text-pink-500' },
  other: { icon: Building2, color: 'text-gray-400' },
  'health-center': {
    icon: Hospital,
    color: 'text-blue-500',
  },
  'education-center': {
    icon: GraduationCap,
    color: 'text-blue-500',
  },
  'sports-center': {
    icon: 'symbol',
    color: '',
  },
};

const ServiceCardHeader = ({ service }: { service: Service }) => {
  const { icon: Icon, color } =
    SERVICE_CATEGORY_CONFIG[service.category] ??
    SERVICE_CATEGORY_CONFIG['other'];

  const StatusIcon =
    service.verificationStatus === 'verified' ? CheckCircle : AlertCircle;

  const statusColor =
    service.verificationStatus === 'verified'
      ? 'text-green-400'
      : service.verificationStatus === 'pending'
        ? 'text-yellow-400'
        : 'text-red-500';

  return (
    <CardHeader className='flex items-start gap-3 px-4'>
      <div className='rounded-md p-2 bg-muted'>
        <Icon className={`${color}`} />
      </div>
      <div className='flex flex-col gap-1 items-start'>
        <CardTitle className='text-base font-semibold'>
          {service.name}
        </CardTitle>
        <Badge variant='secondary' className='capitalize'>
          {service.category.replace('-', ' ')}
        </Badge>
      </div>
      <div className='ml-auto flex items-center gap-1 text-xs'>
        <Badge variant='outline' className={`${statusColor} capitalize`}>
          <StatusIcon />
          {service.verificationStatus}
        </Badge>
      </div>
    </CardHeader>
  );
};

export default ServiceCardHeader;
