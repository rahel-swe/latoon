'use client';

import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from '@latoon/ui/components/card';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@latoon/ui/components/avatar';
import { Badge } from '@latoon/ui/components/badge';
import { Button } from '@latoon/ui/components/button';
import { Skeleton } from '@latoon/ui/components/skeleton';
import {
  MoreHorizontal,
  Heart,
  MessageCircle,
  Share,
  Bookmark,
} from 'lucide-react';

const PostCardSkeleton = () => {
  return (
    <Card className="w-full border-0 sm:border">
      {/* Header */}
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        {/* Left side: profile image + name/date */}
        <div className="flex items-center gap-2">
          <Avatar className="size-12">
            <Skeleton className="h-full w-full rounded-full" />
          </Avatar>
          <div className="flex flex-col gap-1">
            <Skeleton className="h-4 w-24" /> {/* name */}
            <Skeleton className="h-3 w-16" /> {/* date */}
          </div>
        </div>

        {/* Right side: badge + three dots */}
        <div className="flex items-center">
          <Badge variant="secondary">
            <Skeleton className="h-4 w-10" />
          </Badge>
          <Button variant="ghost" size="icon">
            <Skeleton className="h-5.5 w-2" />
          </Button>
        </div>
      </CardHeader>

      {/* Body: text + media */}
      <CardContent className="space-y-3">
        <Skeleton className="h-4 w-full" /> {/* text line */}
        <Skeleton className="h-4 w-3/4" /> {/* text line */}
        <Skeleton className="h-[calc(100dvh-24rem)] w-full rounded-md" />
        {/* media */}
      </CardContent>

      {/* Footer */}
      <CardFooter className="flex items-center justify-between">
        {/* Left side: like, comment, share */}
        <div className="flex items-center gap-4">
          <Heart className="h-5.5 w-5.5 text-primary/50 animate-pulse" />
          <MessageCircle className="h-5 w-5 text-primary/50 animate-pulse" />
          <Share className="h-5 w-5 text-primary/50 animate-pulse" />
        </div>

        <Bookmark className="h-5 w-5 text-primary/50 animate-pulse" />
      </CardFooter>
    </Card>
  );
};
export default PostCardSkeleton;
