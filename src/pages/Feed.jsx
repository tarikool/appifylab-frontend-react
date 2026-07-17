import Navbar from "../components/Feed/Navbar.jsx";
import CreatePost from "../components/Feed/CreatePost.jsx";
import Post from "../components/Feed/Post.jsx";
import { usePosts } from "../services/PostService.js";
import Error from "../components/Error.jsx";

export default function Feed() {
  const { posts, error } = usePosts();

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
                      <CreatePost />
                      <Error message={error} />
                      {posts.map((post) => (
                        <Post key={post.id} post={post} />
                      ))}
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
