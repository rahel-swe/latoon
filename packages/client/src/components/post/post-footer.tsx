import { Bookmark, Hand, MessageCircle, Share2 } from 'lucide-react';
import { Button } from '../ui/button';
import { CardFooter } from '../ui/card';

const PostFooter = () => {
  return (
    <CardFooter className="flex flex-col gap-2 relative">
      <div className="flex justify-between border rounded-2xl">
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
          <Bookmark /> <span>30</span>
        </Button>
      </div>
    </CardFooter>
  );
};

export default PostFooter;
