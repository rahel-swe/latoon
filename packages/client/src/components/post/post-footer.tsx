import { ArrowBigUpDash, Bookmark, MessageCircle, Share2 } from 'lucide-react';
import { Button } from '../ui/button';
import { CardFooter } from '../ui/card';

const PostFooter = () => {
  return (
    <CardFooter className="flex items-center justify-center">
      <div className=" border rounded-2xl flex items-center gap-2">
        <Button variant="ghost" size="default">
          <ArrowBigUpDash /> <span>1.2k</span>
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
