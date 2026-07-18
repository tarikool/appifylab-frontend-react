import { useCreateComment } from "../../../services/CommentService.js";
import Error from "../../Error.jsx";
import SubmitBtn from "./SubmitBtn.jsx";

export default function CreateComment({
  postId,
  setComments,
  setExcludeComments,
}) {
  const { body, setBody, error, handleSubmit } = useCreateComment({
    postId,
    setComments,
    setExcludeComments,
  });

  return (
    <>
      <div className="_feed_inner_comment_box">
        <form className="_feed_inner_comment_box_form" onSubmit={handleSubmit}>
          <div className="_feed_inner_comment_box_content">
            <div className="_feed_inner_comment_box_content_image">
              <img
                src="/assets/images/comment_img.png"
                alt=""
                className="_comment_img"
              />
            </div>
            <div className="_feed_inner_comment_box_content_txt">
              <textarea
                className="form-control _comment_textarea"
                placeholder="Write a comment"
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
      <Error message={error} />
    </>
  );
}
