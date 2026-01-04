import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { PostCategory, PostFormValues } from 'shared';
import {
  Car,
  Circle,
  Cpu,
  DollarSign,
  FileText,
  PawPrint,
  Users,
} from 'lucide-react';
import { useController, useFormContext } from 'react-hook-form';
import { usePostDraftStore } from '@/store/post-draft-store';

const categories: {
  value: PostCategory;
  label: string;
  icon: React.ElementType;
  className?: string;
}[] = [
  {
    value: 'documents',
    label: 'Documents',
    icon: FileText,
    className: 'text-blue-400',
  },
  {
    value: 'electronics',
    label: 'Electronics',
    icon: Cpu,
    className: 'text-purple-400',
  },
  {
    value: 'money',
    label: 'Money',
    icon: DollarSign,
    className: 'text-green-400',
  },
  { value: 'people', label: 'People', icon: Users, className: 'text-pink-400' },
  {
    value: 'animals',
    label: 'Animals',
    icon: PawPrint,
    className: 'text-orange-400',
  },
  {
    value: 'vehicles',
    label: 'Vehicles',
    icon: Car,
    className: 'text-red-400',
  },
  {
    value: 'other',
    label: 'Other',
    icon: Circle,
    className: 'text-gray-400',
  },
];

const PostCategoriesSelect = () => {
  const { control } = useFormContext<PostFormValues>();
  const {
    field: { value, onChange },
  } = useController({
    name: 'category',
    control,
  });
  const { isPostCreating } = usePostDraftStore();

  return (
    <Select value={value || ''} onValueChange={onChange}>
      <SelectTrigger className="w-55 shadow-none" disabled={isPostCreating}>
        <SelectValue placeholder="Select category" />
      </SelectTrigger>
      <SelectContent>
        {categories.map(({ value, label, icon: Icon, className }) => (
          <SelectItem key={value} value={value}>
            <div className="flex items-center gap-2">
              <Icon className={className} size={16} />
              <span>{label}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default PostCategoriesSelect;
