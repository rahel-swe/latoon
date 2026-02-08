import { Separator } from '@latoon/ui/components/separator';
import { ReactNode } from 'react';
import BackButton from '../back-button';

const SectionHeader = ({
  isDisabled,
  rightComponent,
}: {
  isDisabled?: boolean;
  rightComponent?: ReactNode;
}) => {
  return (
    <div>
      <div className="flex items-center justify-between px-4 pt-4.5">
        <BackButton title={'Back'} isDisabled={isDisabled} />
        {rightComponent}
      </div>
      <Separator className="mt-4" />
    </div>
  );
};

export default SectionHeader;
