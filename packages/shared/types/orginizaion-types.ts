export type Organizaion = {
  _id: string;
  name: string;
  category:
    | 'School'
    | 'Police Office'
    | 'Fire Department'
    | 'Hospital'
    | 'Other';

  address: string;
  contact: string;
  description?: string;
};
