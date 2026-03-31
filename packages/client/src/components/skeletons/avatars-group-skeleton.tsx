import { AvatarGroup, Avatar } from "@latoon/ui/components/avatar";

const AvatarsGroupSkeleton = () => {
  return (
    <AvatarGroup className="flex -space-x-2">
      {Array.from({ length: 3 }).map((_, idx) => (
        <Avatar
          size="sm"
          key={idx}
          className=" rounded-full bg-primary/20 animate-pulse"
        />
      ))}
    </AvatarGroup>
  );
};

export default AvatarsGroupSkeleton;
