import { useState } from "react";
import useLike from "../../../../services/LikeService.jsx";
import Error from "../../../Error.jsx";
import ReplyBox from "./ReplyBox.jsx";
export default function Reply({
  reply,
  replyCommentId,
  setReplyCommentId,
  setReplies,
}) {
  const [hasLiked, setHasLiked] = useState(reply.has_liked);
  const [likesCount, setLikesCount] = useState(reply.likes_count);
  const [error, setError] = useState("");
  const showReplyBox = replyCommentId === reply.id;

  const { handleLike } = useLike({
    likeableType: "comment",
    likeableId: reply.id,
    setHasLiked,
    setLikesCount,
    setError,
  });

  return (
    <div className="_comment_main mt-2">
      <div className="_comment_area">
        <div className="_comment_details">
          <div className="_comment_details_top">
            <div className="_comment_name">
              <a href="#">
                <h4 className="_comment_name_title">{reply.user.name}</h4>
              </a>
            </div>
          </div>
          <div className="_comment_status">
            <p className="_comment_status_text">
              <span>{reply.body}</span>
            </p>
          </div>
          <div className="_total_reactions">
            <div className="_total_react">
              <span
                className={`_reaction_like${hasLiked ? " disabled" : ""}`}
                onClick={handleLike}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="feather feather-thumbs-up"
                >
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
                </svg>
              </span>
            </div>
            <span className="_total">{likesCount}</span>
          </div>
          <div className="_comment_reply">
            <div className="_comment_reply_num">
              <ul className="_comment_reply_list">
                <li>
                  <span onClick={handleLike}>
                    {hasLiked ? "Unlike." : "Like."}
                  </span>
                </li>
                <li>
                  <span onClick={() => setReplyCommentId(reply.id)}>
                    Reply.
                  </span>
                </li>
                <li>
                  <span className="_time_link">{reply.created_at}</span>
                </li>
              </ul>
            </div>
          </div>
          <Error message={error} className="p-2" />
        </div>
        {showReplyBox && (
          <ReplyBox
            setReplies={setReplies}
            commentId={replyCommentId}
            setReplyCommentId={setReplyCommentId}
          />
        )}
      </div>
    </div>
  );
}
