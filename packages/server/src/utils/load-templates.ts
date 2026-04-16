import fs from 'fs';
import path from 'path';

export const loadTemplate = (fileName: string) => {
   const filePath = path.join(__dirname, '..', 'templates', fileName);
   return fs.readFileSync(filePath, 'utf-8');
};
