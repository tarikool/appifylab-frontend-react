import { useState } from "react";
import SubmitBtn from "./../SubmitBtn.jsx";
import Error from "../../../Error.jsx";
import { useSubmitReply } from "../../../../services/ReplyService.js";

export default function Reply({
  setReplies,
  setExcludeReplies,
  commentId,
  setReplyCommentId,
}) {
  const { body, setBody, error, handleSubmit } = useSubmitReply({
    commentId,
    setReplies,
    setExcludeReplies,
    setReplyCommentId,
  });

  return (
    <>
      <div className="_feed_inner_comment_box">
        <form className="_feed_inner_comment_box_form" onSubmit={handleSubmit}>
          <div className="_feed_inner_comment_box_content">
            <div className="_feed_inner_comment_box_content_txt">
              <textarea
                className="form-control _comment_textarea"
                placeholder="Write a reply"
                id="floatingTextarea2"
                value={body}
                onChange={(e) => setBody(e.target.value)}
              ></textarea>
            </div>
          </div>
          <div className="_feed_inner_comment_box_icon">
            <SubmitBtn />
          </div>
        </form>
      </div>
      <a href="#" onClick={() => setReplyCommentId(null)} className="p-3 mt-1">
        cancel
      </a>

      <Error message={error} className="p-2" />
    </>
  );
}
