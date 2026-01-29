'use client';

import { Button } from '@latoon/ui/components/button';

const AccountSaveBar = ({
  handleCancel,
  isSubmitting,
  isDirty,
}: {
  handleCancel: () => void;
  isSubmitting: boolean;
  isDirty: boolean;
}) => {
  if (!isDirty) return null;

  return (
    <div className="flex justify-end gap-2 pt-4">
      <Button
        type="button"
        variant="outline"
        size={'sm'}
        onClick={handleCancel}
        disabled={isSubmitting}
      >
        Cancel
      </Button>
      <Button
        type="submit"
        size={'sm'}
        variant={'outline'}
        disabled={isSubmitting}
        className="px-4 bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/40 hover:bg-primary/40"
      >
        {isSubmitting ? 'Saving...' : 'Save'}
      </Button>
    </div>
  );
};

export default AccountSaveBar;
