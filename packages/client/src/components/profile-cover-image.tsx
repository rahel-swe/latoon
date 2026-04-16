'use client';

import { authClient } from '@/src/lib/auth-client';

const ProfileCoverImage = () => {
   const { data, isPending } = authClient.useSession();

   if (isPending) return <p>Loading...</p>;

   return (
      <div className="h-28 bg-secondary rounded-md overflow-hidden">
         {data?.user.coverIamge && (
            <img
               src={data.user.coverIamge}
               alt="Cover image"
               className='className="h-full w-full object-cover"'
            />
         )}
      </div>
   );
};

export default ProfileCoverImage;
