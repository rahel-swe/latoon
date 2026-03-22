export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="sm:h-[calc(100vh-4rem)] sm:overflow-y-auto app-scrollbar-style scrollbar-w-0 sm:scrollbar-w-2">
      {children}
    </div>
  );
}
