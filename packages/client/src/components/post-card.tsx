import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';

import {
  Archive,
  BadgeCheck,
  BadgeHelp,
  Bookmark,
  Check,
  Flag,
  Heart,
  Map,
  MapPin,
  MessageCircle,
  MessageCircleMore,
  MoreVertical,
  Pencil,
  Share2,
  Trash,
} from 'lucide-react';

type PostType = 'Lost' | 'Found';
type PostState = 'Resolved' | 'Open';

export type PostCardType = {
  id?: string;
  type: PostType;
  state: PostState;
  userName: string;
  userAvatar?: string;
  timestamp: string;
  content: {
    text?: string;
    image?: string;
    video?: string;
  };
};

export function LostFoundCard({
  type,
  state,
  userName,
  userAvatar,
  timestamp,
  content,
}: PostCardType) {
  const isFound = type === 'Found' ? true : false;
  const isResolved = state === 'Resolved' ? true : false;

  return (
    <Card className="w-full max-w-sm shadow-sm relative">
      {/* Header */}
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Avatar>
            <AvatarImage src={userAvatar} alt={userName} />
            <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{userName}</p>
            <p className="text-xs text-muted-foreground">{timestamp}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge
            className={`${
              isFound ? 'bg-blue-300' : 'bg-yellow-200 text-yellow-800'
            }`}
          >
            {type}
          </Badge>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <Flag /> Report
              </DropdownMenuItem>
              <DropdownMenuItem>
                <MapPin /> Location
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Check /> Mark Resolved
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Pencil />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Trash /> Delete
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Archive /> Archive
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <Separator />

      {/* Content */}
      <CardContent className="space-y-3 relative">
        {content.text && <p className="text-sm">{content.text}</p>}
        {content.image && (
          <img
            src={content.image}
            alt="post"
            className="rounded-md w-full object-cover"
          />
        )}
        {content.video && (
          <video
            src={content.video}
            controls
            className="rounded-md w-full object-cover"
          />
        )}
        <Badge
          className={`${
            isResolved
              ? 'bg-green-200 text-green-950'
              : ' bg-[#171717] text-white dark:bg-white  dark:text-[#171717]'
          } absolute bottom-6 right-2 -rotate-45 backdrop-blur-2xl`}
        >
          {isResolved ? <BadgeCheck className="h-4 w-4 mr-1" /> : <BadgeHelp />}
          {state}
        </Badge>
      </CardContent>

      {/* Actions */}
      <CardFooter className="flex flex-col gap-2">
        <div className="flex items-center self-start ml-6 gap-4 absolute bottom-28">
          <Button variant="secondary" size="sm" className="cursor-pointer">
            <MessageCircleMore className="h-4 w-4 mr-1" /> Contact
          </Button>
          <Button variant="secondary" size="sm" className="cursor-pointer">
            <Map className="h-4 w-4 mr-1" /> Location
          </Button>
        </div>

        <div className="flex justify-evenly w-full">
          <Button variant="ghost" size="sm">
            <Heart className="h-4 w-4 mr-1" /> Like
          </Button>
          <Button variant="ghost" size="sm">
            <MessageCircle className="h-4 w-4 mr-1" /> Comment
          </Button>
          <Button variant="ghost" size="sm">
            <Share2 className="h-4 w-4 mr-1" /> Share
          </Button>
          <Button variant="ghost" size="sm">
            <Bookmark className="h-4 w-4 mr-1" /> Save
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
