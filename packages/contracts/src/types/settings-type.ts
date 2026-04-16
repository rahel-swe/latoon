export type SettingsDataType = {
   account: { displayName: string; username: string; email: string };
   notifications: {
      email: boolean;
      push: boolean;
      digest: 'daily' | 'weekly' | 'off';
   };
   appearance: {
      theme: 'light' | 'dark' | 'system';
      fontSize: 'sm' | 'md' | 'lg';
   };
   privacy: {
      profileVisibility: 'public' | 'private';
      blocked: string[];
   };
   security: {
      twoFA: boolean;
      sessions: Array<{ id: string; device: string; lastSeen: string }>;
   };
   connectedApps: Array<{
      id: string;
      name: string;
      scopes: string[];
      connectedAt: string;
   }>;
   version?: string;
};
