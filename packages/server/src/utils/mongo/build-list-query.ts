import { escapeRegExp } from './escape-regex';

type ListQueryInput = {
   search?: string;
   cursor?: string;
   limit?: number;
};

type BuildListQueryOptions = {
   baseFilter?: Record<string, any>;
   regexFields?: string[];
   useTextSearch?: boolean;
   textSearchEnabled?: boolean;
};

export function buildListQuery(
   data: ListQueryInput,
   options: BuildListQueryOptions = {}
) {
   const { search, cursor, limit = 9 } = data;

   const {
      baseFilter = {},
      regexFields = [],
      useTextSearch = true,
      textSearchEnabled = true,
   } = options;

   const filter: Record<string, any> = { ...baseFilter };
   let projection: Record<string, any> = {};
   let sort: Record<string, any> = { createdAt: -1 };

   const searchStr = search?.trim();

   if (searchStr) {
      const escaped = escapeRegExp(searchStr);

      if (!useTextSearch || !textSearchEnabled || searchStr.length < 7) {
         if (regexFields.length > 0) {
            filter.$or = regexFields.map((field) => ({
               [field]: { $regex: escaped, $options: 'i' },
            }));
         }
      } else {
         filter.$text = { $search: searchStr };
         projection = { score: { $meta: 'textScore' } };
         sort = { score: { $meta: 'textScore' }, createdAt: -1 };
      }
   }

   if (cursor) {
      filter.createdAt = { $lt: new Date(cursor) };
   }

   return { filter, projection, sort, limit };
}
