import { useTranslations } from 'next-intl';
import NavigateToFeed from './navigate-to-feed';

const LoadCreateError = () => {
   const tCreateError = useTranslations('Create');
   return (
      <div className="min-h-[calc(100dvh-6rem)] flex flex-col justify-center items-center gap-y-4">
         <p className="text-center text-sm">{tCreateError('error')}</p>
         <NavigateToFeed />
      </div>
   );
};

export default LoadCreateError;
