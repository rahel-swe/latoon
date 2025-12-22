import {
  MessageCircleMore,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Map,
} from 'lucide-react';
import { Button } from '../ui/button';
import { CardFooter } from '../ui/card';

const PostFooter = () => {
  return (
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
  );
};

export default PostFooter;
