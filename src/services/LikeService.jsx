import axiosClient from "../lib/axiosClient.js";

export default function LikeService({
  likeableType,
  likeableId,
  setHasLiked,
  setLikesCount,
  setError,
}) {
  function handleLike() {
    axiosClient
      .post("/like", { likeable_type: likeableType, likeable_id: likeableId })
      .then((res) => {
        const hasLiked = res.data.data.liked;
        setHasLiked(hasLiked);
        setLikesCount((prev) => (hasLiked ? prev + 1 : prev - 1));
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      });
  }

  return { handleLike };
}
