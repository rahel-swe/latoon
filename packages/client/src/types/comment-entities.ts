export type CommentResponse = {
  success: boolean;
  message?: string;
  data: Comment[];
};

export type CommentEngage = {
  count: number;
  hasUserCommented: boolean;
};

export type CommentMetaDataResponse = {
  success: boolean;
  data: CommentEngage;
};
