import CustomAvatar from '../custom-avatar';
import LocaleStyledUserName from '../local-styled-username';

interface CommentItemHeaderProps {
   authorName: string;
   authorImage: string;
   fullDateTime: string;
}

const CommentItemHeader = ({
   authorName,
   authorImage,
   fullDateTime,
}: CommentItemHeaderProps) => {
   return (
      <header className="flex items-center justify-between gap-4 text-sm">
         <div className="flex items-center gap-x-2">
            <CustomAvatar imageUrl={authorImage} userName={authorName} />
            <LocaleStyledUserName userName={authorName} className="text-xs" />
         </div>

         <span className="text-muted-foreground text-xs">{fullDateTime}</span>
      </header>
   );
};

export default CommentItemHeader;
