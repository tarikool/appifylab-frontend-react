import { useState } from "react";
import CommentSection from "./Comments/CommentSection.jsx";
import Error from "../Error.jsx";
import PostReact from "./React/PostReact.jsx";

const MAX_BODY = 200;

export default function Post({ post, replyCommentId, setReplyCommentId }) {
  const [expanded, setExpanded] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes_count);
  const [commentsCount, setCommentsCount] = useState(post.comments_count);
  const [hasLiked, setHasLiked] = useState(post.has_liked);
  const [error, setError] = useState("");

  const body = post.body ?? "";
  const isLong = body.length > MAX_BODY;
  const fullBody = !isLong || expanded ? body : `${body.slice(0, MAX_BODY)}...`;

  return (
    <div className="_feed_inner_timeline_post_area _b_radious6 _padd_b24 _padd_t24 _mar_b16">
      <div className="_feed_inner_timeline_content _padd_r24 _padd_l24">
        <div className="_feed_inner_timeline_post_top">
          <div className="_feed_inner_timeline_post_box">
            <div className="_feed_inner_timeline_post_box_image">
              <img
                src="/assets/images/post_img.png"
                alt=""
                className="_post_img"
              />
            </div>
            <div className="_feed_inner_timeline_post_box_txt">
              <h4 className="_feed_inner_timeline_post_box_title">
                {post.user.first_name} {post.user.last_name}
              </h4>
              <p className="_feed_inner_timeline_post_box_para">
                {post.created_at} .<a href="#0">{post.visibility}</a>
              </p>
            </div>
          </div>
        </div>
        <h4 className="_feed_inner_timeline_post_title">
          {fullBody}
          {isLong && (
            <a href="#" onClick={() => setExpanded((prev) => !prev)}>
              {expanded ? " Show less" : "Show more"}
            </a>
          )}
        </h4>
        {post.image && (
          <div className="_feed_inner_timeline_image">
            <img src={post.image} alt="" className="_time_img" />
          </div>
        )}
      </div>
      <div className="_feed_inner_timeline_total_reacts _padd_r24 _padd_l24 _mar_b26">
        <div className="_feed_inner_timeline_total_reacts_txt">
          <p className="_feed_inner_timeline_total_reacts_para1">
            <a href="#0">
              {likesCount} {likesCount === 1 ? "Like" : "Likes"}
            </a>
          </p>
        </div>
        <div className="_feed_inner_timeline_total_reacts_txt">
          <p className="_feed_inner_timeline_total_reacts_para1">
            <a href="#0">
              {commentsCount} {commentsCount === 1 ? "Comment" : "Comments"}
            </a>
          </p>
        </div>
      </div>
      <PostReact
        likeableId={post.id}
        setLikesCount={setLikesCount}
        setHasLiked={setHasLiked}
        setError={setError}
        hasLiked={hasLiked}
      />

      <Error message={error} className="p-4" />

      <CommentSection
        post={post}
        replyCommentId={replyCommentId}
        setReplyCommentId={setReplyCommentId}
      />
    </div>
  );
}
