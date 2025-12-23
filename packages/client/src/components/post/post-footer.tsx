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
          <MessageCircleMore className=" " />{' '}
          <span className="hidden xl:block ml-1">Contact</span>
        </Button>
        <Button variant="secondary" size="sm" className="cursor-pointer">
          <Map className="" />{' '}
          <span className="hidden xl:block ml-1">Location</span>
        </Button>
      </div>

      <div className="flex justify-evenly w-full">
        <Button variant="ghost" size="sm">
          <Heart />
          <span className="hidden xl:block ml-1">Like</span>
        </Button>
        <Button variant="ghost" size="sm">
          <MessageCircle className="" />{' '}
          <span className="hidden xl:block ml-1">Comment</span>
        </Button>
        <Button variant="ghost" size="sm">
          <Share2 />
          <span className="hidden xl:block ml-1">Share</span>
        </Button>
        <Button variant="ghost" size="sm">
          <Bookmark />
          <span className="hidden xl:block ml-1">Save</span>
        </Button>
      </div>
    </CardFooter>
  );
};

export default PostFooter;
