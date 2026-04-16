export default function SettingsLayout({
   children,
}: {
   children: React.ReactNode;
}) {
   return (
      <div className="sm:h-full sm:min-h-0 sm:overflow-y-auto app-scrollbar-style scrollbar-w-0 sm:scrollbar-w-1 sm-pt-page">
         {children}
      </div>
   );
}
