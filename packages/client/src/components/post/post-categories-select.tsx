import {
  Car,
  Circle,
  Cpu,
  DollarSign,
  FileText,
  PawPrint,
  User,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { useFormContext } from 'react-hook-form';
import type { PostCategory, PostFormValues } from 'shared';

const PostCategoriesSelect = ({ category }: { category: PostCategory }) => {
  const form = useFormContext<PostFormValues>();

  return (
    <Select
      onValueChange={(val: PostCategory) =>
        form.setValue('category', val, { shouldValidate: true })
      }
      value={category}
    >
      <SelectTrigger className="w-55">
        <SelectValue placeholder="Select category" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="documents">
          <div className="flex items-center gap-2">
            <FileText className="text-blue-400 size-4" /> Documents
          </div>
        </SelectItem>
        <SelectItem value="electronics">
          <div className="flex items-center gap-2">
            <Cpu className="text-purple-400 size-4" /> Electronics
          </div>
        </SelectItem>
        <SelectItem value="money">
          <div className="flex items-center gap-2">
            <DollarSign className="text-green-400 size-4" /> Money
          </div>
        </SelectItem>
        <SelectItem value="people">
          <div className="flex items-center gap-2">
            <User className="text-pink-400 size-4" /> People
          </div>
        </SelectItem>
        <SelectItem value="animals">
          <div className="flex items-center gap-2">
            <PawPrint className="text-orange-400 size-4" /> Animals
          </div>
        </SelectItem>
        <SelectItem value="vehicles">
          <div className="flex items-center gap-2">
            <Car className="text-red-400 size-4" /> Vehicles
          </div>
        </SelectItem>
        <SelectItem value="other">
          <div className="flex items-center gap-2">
            <Circle className="text-gray-400 size-4" /> Other
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
};

export default PostCategoriesSelect;
