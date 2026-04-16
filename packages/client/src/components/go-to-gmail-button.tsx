'use client';

import { Button } from '@latoon/ui/components/button';

const GoToGmailButton = () => {
   return (
      <Button
         className="max-w-40 w-full"
         size={'lg'}
         onClick={() => window.open('https://mail.google.com', '_blank')}
         variant={'outline'}
      >
         Go to Gmail
      </Button>
   );
};

export default GoToGmailButton;
