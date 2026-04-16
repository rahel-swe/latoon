'use client';

import { Button } from '@latoon/ui/components/button';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools';
import { Settings, X } from 'lucide-react';
import { useState } from 'react';

export default function QueryProvider({
   children,
   showDevtoolsButton = process.env.NODE_ENV === 'development',
}: {
   children: React.ReactNode;
   showDevtoolsButton?: boolean;
}) {
   const [queryClient] = useState(
      () =>
         new QueryClient({
            defaultOptions: {
               queries: {
                  staleTime: 1000 * 60 * 5, // 5min
                  gcTime: 1000 * 60 * 10, // 10min
                  refetchOnWindowFocus: true,
                  refetchOnMount: 'always',
               },
            },
         })
   );
   const [isOpen, setIsOpen] = useState(false);

   return (
      <QueryClientProvider client={queryClient}>
         {children}

         {showDevtoolsButton && (
            <>
               {/* <Button
            size="icon-lg"
            variant="outline"
            className="fixed bottom-15 left-5.5 z-50 bg-background h-9 w-9 backdrop-blur-lg"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Settings />}
          </Button> */}

               {isOpen && (
                  <ReactQueryDevtoolsPanel
                     style={{
                        position: 'fixed',
                        bottom: 10,
                        left: 18,
                        borderRadius: 8,
                        borderBottomRightRadius: 20,
                        overflow: 'hidden',
                     }}
                     onClose={() => setIsOpen(false)}
                  />
               )}
            </>
         )}
      </QueryClientProvider>
   );
}
