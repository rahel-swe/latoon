import { authClient } from '@/lib/auth-client';
import { create } from 'zustand';

type Session = Awaited<ReturnType<typeof authClient.getSession>>;

type SessionState = {
  session: Session | null;
  loading: boolean;
  error: string | null;
  updateUserImage: (imageUrl: string) => Promise<void>;
  refreshSession: (force?: boolean) => Promise<void>;
  logout: () => Promise<void>;
};

export const useSessionStore = create<SessionState>((set) => ({
  session: null,
  loading: false,
  error: null,

  // Update user image and refresh session cache
  updateUserImage: async (imageUrl: string) => {
    set({ loading: true, error: null });
    try {
      await authClient.updateUser({ image: imageUrl });

      // Force refresh cache once
      const freshSession = await authClient.getSession({
        query: { disableCookieCache: true },
      });

      set({ session: freshSession ?? null, loading: false });
    } catch (err: any) {
      set({
        error: err?.message ?? 'Failed to update user image',
        loading: false,
      });
    }
  },

  // Refresh session (optionally bypass cache)
  refreshSession: async (force = false) => {
    set({ loading: true, error: null });
    try {
      const newSession = force
        ? await authClient.getSession({ query: { disableCookieCache: true } })
        : await authClient.getSession();

      set({ session: newSession ?? null, loading: false });
    } catch (err: any) {
      set({
        error: err?.message ?? 'Failed to refresh session',
        loading: false,
      });
    }
  },

  // Logout and clear state
  logout: async () => {
    set({ loading: true, error: null });
    try {
      await authClient.signOut();
      set({ session: null, loading: false });
    } catch (err: any) {
      set({
        error: err?.message ?? 'Failed to logout',
        loading: false,
      });
    }
  },
}));
