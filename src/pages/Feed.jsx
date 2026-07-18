import Navbar from "../components/Feed/Navbar.jsx";
import CreatePost from "../components/Feed/CreatePost.jsx";
import Post from "../components/Feed/Post.jsx";
import { getPosts } from "../services/PostService.js";
import Error from "../components/Error.jsx";
import { useState } from "react";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [replyCommentId, setReplyCommentId] = useState(null);
  const { error, nextPageUrl, loadMore } = getPosts(setPosts);

  return (
    <>
      <div className="_layout _layout_main_wrapper">
        <div className="_main_layout">
          <Navbar />
          <div className="container _custom_container">
            <div className="_layout_inner_wrap">
              <div className="row justify-content-center">
                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                  <div className="_layout_middle_wrap">
                    <div className="_layout_middle_inner">
                      <CreatePost setPosts={setPosts} />
                      <Error message={error} />
                      {posts.map((post) => (
                        <Post
                          key={post.id}
                          post={post}
                          replyCommentId={replyCommentId}
                          setReplyCommentId={setReplyCommentId}
                        />
                      ))}
                      {nextPageUrl && (
                        <button type="button" onClick={loadMore}>
                          Show more
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
