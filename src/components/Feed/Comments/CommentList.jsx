import { useState } from "react";
import { getComments } from "../../../services/CommentService.js";
import Comment from "./Comment.jsx";
import CreateComment from "./CreateComment.jsx";

export default function CommentList({
  post,
  replyCommentId,
  setReplyCommentId,
}) {
  const [comments, setComments] = useState(post.comments ?? []);
  const [staleComments, setStaleComments] = useState(
    post?.comments?.map((comment) => comment.id) ?? [],
  );
  const { loadMore, nextPageUrl } = getComments({
    postId: post.id,
    setComments,
    staleComments,
  });

  return (
    <>
      <div className="_feed_inner_timeline_cooment_area">
        <CreateComment
          postId={post.id}
          setComments={setComments}
          setStaleComments={setStaleComments}
        />
      </div>
      <div className="_timline_comment_main">
        {nextPageUrl && (
          <div className="_previous_comment">
            <button
              type="button"
              className="_previous_comment_txt"
              onClick={loadMore}
            >
              View previous comments
            </button>
          </div>
        )}
        {comments.map(
          (comment) =>
            comment && (
              <Comment
                key={comment.id + "-" + comment.replies_count}
                comment={comment}
                replyCommentId={replyCommentId}
                setReplyCommentId={setReplyCommentId}
              />
            ),
        )}
      </div>
    </>
  );
}
