import { useState } from "react";
import { getReplies } from "../../../../services/ReplyService.js";
import Comment from "../Comment.jsx";
import Reply from "./Reply.jsx";

export default function ReplyList({
  comment,
  replies,
  setReplies,
  replyCommentId,
  setReplyCommentId,
  excludeReplies,
  setExcludeReplies,
}) {
  const { loadMore, nextPageUrl } = getReplies({
    commentId: comment.id,
    setReplies,
    excludeReplies,
    setExcludeReplies,
  });

  return (
    <>
      {replies.map((reply) => (
        <Comment
          key={reply.id}
          comment={reply}
          replyCommentId={replyCommentId}
          setReplyCommentId={setReplyCommentId}
        />
      ))}
      {replies.length >= 2 && nextPageUrl && (
        <button
          type="button"
          className="_previous_comment_txt"
          onClick={loadMore}
        >
          Show more replies
        </button>
      )}
    </>
  );
}
