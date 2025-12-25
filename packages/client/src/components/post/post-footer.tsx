import {
  Bookmark,
  Hand,
  Map,
  MessageCircle,
  MessageCircleMore,
  Share2,
} from 'lucide-react';
import { Button } from '../ui/button';
import { CardFooter } from '../ui/card';

const PostFooter = () => {
  return (
    <CardFooter className="flex flex-col gap-2 relative">
      <div className="flex items-center self-start ml-6 gap-4 absolute bottom-22">
        <Button variant="secondary" size="sm" className="cursor-pointer">
          <MessageCircleMore className=" " />{' '}
        </Button>
        <Button variant="secondary" size="sm" className="cursor-pointer">
          <Map className="" />{' '}
        </Button>
      </div>

      <div className="flex justify-between border w-[70%] rounded-2xl">
        <Button variant="ghost" size="default">
          <Hand /> <span>1.2k</span>
        </Button>
        <Button variant="ghost" size="default">
          <MessageCircle className="" /> <span>300</span>
        </Button>
        <Button variant="ghost" size="default">
          <Share2 /> <span>70</span>
        </Button>
        <Button variant="ghost" size="default">
          <Bookmark /> <span></span>
        </Button>
      </div>
    </CardFooter>
  );
};

export default PostFooter;
