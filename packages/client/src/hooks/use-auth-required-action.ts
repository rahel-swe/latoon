'use client';

import { useState } from 'react';
import { authClient } from '../lib/auth-client';

export const useAuthRequiredAction = () => {
   const { data, isPending } = authClient.useSession();
   const [openAuthDrawer, setOpenAuthDrawer] = useState(false);

   const requireAuth = (notShowDrawer = false) => {
      if (isPending) return false;

      if (!data?.user) {
         // eslint-disable-next-line @typescript-eslint/no-unused-expressions
         notShowDrawer ? setOpenAuthDrawer(false) : setOpenAuthDrawer(true);
         return false;
      }

      return true;
   };

   return {
      isAuthenticated: Boolean(data?.user) && !isPending,
      isPending,
      user: data?.user,
      openAuthDrawer,
      setOpenAuthDrawer,
      requireAuth,
   };
};
