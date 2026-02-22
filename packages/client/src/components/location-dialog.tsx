'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@latoon/ui/components/dialog';
import { Button } from '@latoon/ui/components/button';

interface LocationDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onUpdate?: () => void;
  onClear?: () => void;
}

const LocationDialog: React.FC<LocationDialogProps> = ({
  open,
  onOpenChange,
  onUpdate,
  onClear,
}) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Location Settings</DialogTitle>
        <DialogDescription>
          Choose whether to refresh your saved location or remove it completely.
        </DialogDescription>
      </DialogHeader>

      <DialogFooter>
        <DialogClose asChild>
          <Button variant="default" onClick={onUpdate}>
            Edit Location
          </Button>
        </DialogClose>
        <DialogClose asChild>
          <Button variant="destructive" onClick={onClear}>
            Clear Location
          </Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

export default LocationDialog;
