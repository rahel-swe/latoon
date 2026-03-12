"use client";

import CommentThread, {
  CommentNodeType,
} from "@/src/components/post/comment-thread";
import PostCard from "@/src/components/post/post-card";
import PostCardSkeleton from "@/src/components/skeletons/post-card-skeleton";
import { usePostByIdQuery } from "@/src/queries/post-query";
import { cn } from "@latoon/ui/lib/utils";
import { useParams } from "next/navigation";

const fakeCommentData: CommentNodeType[] = [
  {
    id: "1",
    user: {
      id: "user1",
      name: "Sarah Johnson",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=48&h=48&fit=crop",
    },
    text: "This is an excellent article! The way you explained the React Server Components was super clear and practical. I've been struggling with this concept for weeks.",
    createdAt: new Date("2026-03-08T10:30:00Z"),
    replies: [
      {
        id: "1-1",
        user: {
          id: "user2",
          name: "Mike Chen",
          avatar:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop",
        },
        text: "@Sarah Thanks! RSC is definitely a game changer. Did you try the streaming implementation yet?",
        createdAt: new Date("2026-03-08T11:15:00Z"),
        replies: [],
        depth: 1,
        maxDepth: 5,
      },
    ],
    depth: 0,
    maxDepth: 5,
  },
  {
    id: "2",
    user: {
      id: "user3",
      name: "Ahmed Khan",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop",
    },
    text: "Great breakdown! One question though - how does this compare to Next.js 14's app router? Are there any migration concerns I should be aware of?",
    createdAt: new Date("2026-03-08T12:45:00Z"),
    replies: [
      {
        id: "2-1",
        user: {
          id: "user1",
          name: "Sarah Johnson",
          avatar:
            "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=48&h=48&fit=crop",
        },
        text: "@Ahmed Great question! The app router is actually built around RSC. Migration is smooth if you're already using app directory.",
        createdAt: new Date("2026-03-08T13:20:00Z"),
        replies: [],
        depth: 1,
        maxDepth: 5,
      },
      {
        id: "2-2",
        user: {
          id: "user4",
          name: "Elena Petrova",
          avatar:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop",
        },
        text: "@Ahmed Also curious about TypeScript support with these new patterns.",
        createdAt: new Date("2026-03-09T09:15:00Z"),
        replies: [],
        depth: 1,
        maxDepth: 5,
      },
    ],
    depth: 0,
    maxDepth: 5,
  },
  {
    id: "3",
    user: {
      id: "user5",
      name: "David Kim",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=48&h=48&fit=crop",
    },
    text: "Bookmarked this. Perfect timing - starting a new project tomorrow and needed exactly this reference.",
    createdAt: new Date("2026-03-09T14:22:00Z"),
    replies: [],
    depth: 0,
    maxDepth: 5,
  },
  {
    id: "4",
    user: {
      id: "user6",
      name: "Lisa Wong",
      avatar:
        "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=48&h=48&fit=crop",
    },
    text: "The code examples are gold! Especially loved the error boundary implementation with RSC. Any plans for a follow-up on data fetching patterns?",
    createdAt: new Date("2026-03-09T16:10:00Z"),
    replies: [],
    depth: 0,
    maxDepth: 5,
  },
];

const PostDetailsPage = () => {
  const { id } = useParams();

  const { data, isPending, error } = usePostByIdQuery(id as string);

  if (isPending) return <PostCardSkeleton className="pt-3 sm:pt-2" />;

  if (error)
    return (
      <p className="text-center text-red-400 py-4 text-lg">{error?.message}</p>
    );

  const postData = data.data;

  return (
    <div
      className={cn(
        "sm:h-[calc(100vh-4.5rem)] sm:overflow-y-auto sm:col-span-3 app-scrollbar-style scrollbar-w-0 md:scrollbar-w-2 py-2 sm:px-2",
      )}
    >
      <PostCard post={postData} />
      <CommentThread
        nodes={fakeCommentData}
        currentUser={{
          id: "",
          name: "",
          avatar: "",
        }}
        onReply={function (parentId: string, text: string): void {}}
      />
    </div>
  );
};

export default PostDetailsPage;
