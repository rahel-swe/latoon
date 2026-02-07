'use client';

import { Button } from '@latoon/ui/components/button';

const SaveBar = ({
  handleCancel,
  isSubmitting,
  isDirty,
}: {
  handleCancel: () => void;
  isSubmitting: boolean;
  isDirty: boolean;
}) => {
  // if (!isDirty) return null;

  return (
    <div className="flex items-center justify-between gap-2 px-4 pt-4">
      <Button
        type="button"
        variant="outline"
        onClick={handleCancel}
        disabled={isSubmitting}
      >
        Profile
      </Button>
      <Button type="submit" disabled={isSubmitting} className="">
        {isSubmitting ? 'Saving...' : 'Save'}
      </Button>
    </div>
  );
};

export default SaveBar;
