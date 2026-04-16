import { useQueryState } from 'nuqs';

export const useQuerySearch = () =>
   useQueryState('search', {
      defaultValue: '',
   });
