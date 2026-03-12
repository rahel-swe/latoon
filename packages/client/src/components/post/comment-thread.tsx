import CommentForm from "../form/comment-form";
import CommentNode from "./comment-node";

export interface CommentNodeType {
  id: string;
  user: {
    id: string;
    name: string;
    avatar: string;
  };
  text: string;
  createdAt: Date;
  replies: CommentNodeType[];
  depth: number; // Computed during render for styling
  maxDepth: number; // Shared config, e.g., 5
}

export interface CommentThreadProps {
  nodes: CommentNodeType[];
  currentUser: { id: string; name: string; avatar: string };
  maxDepth?: number;
  onReply: (parentId: string, text: string) => void;
}

const CommentThread = ({
  nodes,
  currentUser,
  maxDepth = 5,
  onReply,
}: CommentThreadProps) => {
  return (
    <div className="flex flex-col items-center px-auto rounded-lg sm:my-2">
      <CommentForm />
      <div className="divide-y divide-border mx-6">
        {nodes.map((node) => (
          <CommentNode
            key={node.id}
            node={node}
            currentUser={currentUser}
            maxDepth={maxDepth}
            onReply={onReply}
          />
        ))}
      </div>
    </div>
  );
};
export default CommentThread;
