export type CommentResponse = {
   success: boolean;
   message?: string;
   data: Comment[];
};

export type CommentSummary = {
   count: number;
   hasUserCommented: boolean;
};

export type CommentSummaryResponse = {
   success: boolean;
   data: CommentSummary;
};
