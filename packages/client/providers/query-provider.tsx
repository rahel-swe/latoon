'use client';

import { Button } from '@latoon/ui/components/button';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools';
import { Settings, X } from 'lucide-react';
import { useState } from 'react';

export default function QueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(new QueryClient());
  const [isOpen, setIsOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Button
        size="icon-lg"
        className="fixed bottom-15 right-5 z-50 bg-background hover:bg-background/90 text-white border border-border rounded-full"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Settings className="h-6 w-6" />}
      </Button>

      {isOpen && (
        <ReactQueryDevtoolsPanel
          style={{
            position: 'fixed',
            bottom: 58,
            right: 18,
            borderRadius: 8,
            borderBottomRightRadius: 20,
            overflow: 'hidden',
          }}
          onClose={() => setIsOpen(false)}
        />
      )}
    </QueryClientProvider>
  );
}
