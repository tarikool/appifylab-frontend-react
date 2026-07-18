import { useState } from "react";
import { getComments } from "../../../services/CommentService.js";
import Comment from "./Comment.jsx";
import CreateComment from "./CreateComment.jsx";

export default function CommentSection({
  post,
  replyCommentId,
  setReplyCommentId,
}) {
  const [comments, setComments] = useState([post?.default_comment || ""]);
  const { loadMore, nextPageUrl } = getComments(post.id, setComments);

  return (
    <>
      <div className="_feed_inner_timeline_cooment_area">
        <CreateComment postId={post.id} setComments={setComments} />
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
                key={comment.id}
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
