import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@latoon/ui/components/avatar";
import { Button } from "@latoon/ui/components/button";
import { ChevronDown, MessageCircle } from "lucide-react";
import { useState } from "react";
import { CommentNodeType } from "./comment-thread";

interface Props {
  node: CommentNodeType;
  currentUser: { id: string; name: string; avatar: string };
  maxDepth: number;
  onReply: (parentId: string, text: string) => void;
}

export const CommentNode = ({
  node,
  currentUser,
  maxDepth,
  onReply,
}: Props) => {
  const [showReply, setShowReply] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const canReply = node.depth < maxDepth;

  return (
    <details open={isExpanded} className="group">
      <summary className="list-none cursor-pointer">
        {" "}
        {/* Native toggle */}
        <article className="flex gap-4 py-4 relative">
          {/* Linked Border: Clickable vertical line for parent jump */}
          <a
            href={`#${node.id}`}
            className={`
              absolute left-12 top-[50px] w-[20px] h-[calc(100%-50px)] 
              border-l-4 border-r-0 border-border group-hover:border-primary 
              bg-gradient-to-b from-transparent to-border rounded-r-sm
              -ml-[20px] z-10 cursor-pointer transition-all
              ${node.depth > 0 ? "border-primary/50" : ""}
            `}
          />

          {/* Avatar */}
          <Avatar className="w-10 h-10 flex-shrink-0 mt-2">
            <AvatarImage src={node.user.avatar} />
            <AvatarFallback>{node.user.name[0]}</AvatarFallback>
          </Avatar>

          {/* Content */}
          <div
            className={`flex-1 min-w-0 ${node.depth > 0 ? "ml-8 border-l-2 border-dashed border-border pl-4" : ""}`}
          >
            <header className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{node.user.name}</span>
                <span className="text-xs text-muted-foreground">
                  {node.createdAt.toLocaleDateString()}
                </span>
                {node.depth > 0 && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                    Reply (Lvl {node.depth})
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs opacity-0 group-hover:opacity-100 transition">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowReply(!showReply);
                  }}
                  className="h-6 px-2"
                  disabled={!canReply}
                >
                  <MessageCircle className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsExpanded(!isExpanded);
                  }}
                  className="h-6 px-2"
                >
                  <ChevronDown
                    className={`w-3 h-3 transition ${isExpanded ? "rotate-0" : "-rotate-90"}`}
                  />
                </Button>
              </div>
            </header>

            <p className="text-sm leading-relaxed mb-3">{node.text}</p>

            {!canReply && node.replies.length > 0 && (
              <div className="text-xs text-muted-foreground italic p-2 bg-muted/50 rounded">
                Max depth reached.{" "}
                <button className="underline">Continue in new thread</button>
              </div>
            )}
          </div>
        </article>
      </summary>

      {/* Recursive Inner Nodes */}
      {node.replies.length > 0 && (
        <div className="mt-2">
          {node.replies.map((reply) => (
            <CommentNode
              key={reply.id}
              node={{ ...reply, depth: node.depth + 1, maxDepth }}
              currentUser={currentUser}
              maxDepth={maxDepth}
              onReply={onReply}
            />
          ))}
        </div>
      )}
    </details>
  );
};
export default CommentNode;
