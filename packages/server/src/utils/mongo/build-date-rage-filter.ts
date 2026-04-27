import type { DateRange } from '@contracts/shared/types/entities-type';
import { startOfToday, endOfToday, subDays } from 'date-fns';

type DateRangeInput = {
   dateRange?: DateRange;
   from?: string | Date;
   to?: string | Date;
};

export function buildDateRangeFilter(
   input: DateRangeInput
): Record<string, any> {
   const { dateRange, from, to } = input;

   if (!dateRange) return {};

   const now = new Date();

   switch (dateRange) {
      case 'today':
         return {
            $gte: startOfToday(),
            $lte: endOfToday(),
         };

      case 'yesterday':
         return {
            $gte: subDays(startOfToday(), 1),
            $lte: subDays(endOfToday(), 1),
         };

      case 'last7days':
         return {
            $gte: subDays(now, 7),
         };

      case 'last30days':
         return {
            $gte: subDays(now, 30),
         };

      case 'custom': {
         const range: Record<string, any> = {};

         if (from) range.$gte = new Date(from);
         if (to) range.$lte = new Date(to);

         return range;
      }

      default:
         return {};
   }
}
