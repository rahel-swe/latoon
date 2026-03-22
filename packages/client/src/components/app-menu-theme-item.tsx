import { ModeToggle } from "./mode-toggle";

const AppMenuThemeItem = () => {
  return (
    <div className="flex items-center justify-between mx-auto px-1.5 py-1 gap-x-2">
      <span className="text-sm text-muted-foreground">Theme</span>
      <ModeToggle
        className="gap-1 w-min rounded-sm"
        labelClassName="px-1.5 py-0.5 text-sm border-none"
        showLabel={false}
        iconSize={15}
      />
    </div>
  );
};

export default AppMenuThemeItem;
