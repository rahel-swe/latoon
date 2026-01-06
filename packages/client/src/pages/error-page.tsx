import { RotateCw, Siren } from 'lucide-react';

const ErrorPage = ({ message }: { message?: string }) => {
  return (
    <div className="flex h-dvh items-center justify-center">
      <div className="grid max-w-lg gap-4 rounded-lg p-10 text-center place-items-center">
        <div>
          <Siren className="mx-auto h-12 w-12 text-red-500" />

          <h2 className="mt-4 text-2xl font-bold">
            {' '}
            Double-check your <br />
            connection
          </h2>
        </div>

        <p className="text-base max-w-xs text-muted-foreground mt-4">
          It looks like your connection is limited. Check your network and try
          again.
        </p>

        {message && (
          <p className="text-sm font-medium text-red-400">{message}</p>
        )}

        <div
          onClick={() => window.location.reload()}
          className="max-w-70 w-full rounded-full flex items-center justify-center gap-2 bg-secondary py-2 cursor-pointer hover:bg-secondary/60 transition-all"
        >
          <RotateCw className="size-6" />
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
