import { getTranslations } from 'next-intl/server';
import NavigateToFeed from '../components/navigate-to-feed';

const NotFoundPage = async () => {
   const tNotFoundPage = await getTranslations('App.NotFoundPage');
   return (
      <div className="flex h-dvh items-center justify-center">
         <div className="grid max-w-lg gap-4 p-10 text-center">
            <div>
               <h1 className="text-6xl font-semibold">
                  {tNotFoundPage('title')}
               </h1>

               <h3 className="text-xl font-semibold mt-2">
                  {tNotFoundPage('subtitle')}
               </h3>
            </div>

            <p className="text-sm text-muted-foreground max-w-xs mt-4">
               {tNotFoundPage('message')}
            </p>

            <NavigateToFeed />
         </div>
      </div>
   );
};

export default NotFoundPage;
