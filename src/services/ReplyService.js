import { useState } from "react";
import axiosClient from "../lib/axiosClient";

export function getReplies(postId, setReplies) {
  const [nextPageUrl, setNextPageUrl] = useState(`/${postId}/comments`);
  const [error, setError] = useState(null);
  function loadMore() {
    if (!nextPageUrl) return;

    axiosClient
      .get(nextPageUrl)
      .then((res) => {
        setReplies((prev) => [...prev, ...res.data.data]);
        setNextPageUrl(res.data.links.next);
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      });
  }

  return { error, nextPageUrl, loadMore };
}

export function useSubmitReply({ commentId, setReplies, setReplyCommentId }) {
  const [body, setBody] = useState("");
  const [error, setError] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    axiosClient
      .post(`/${commentId}/replies`, { body })
      .then((res) => {
        setBody("");
        setReplies((prev) => [res.data.data, ...prev]);
        setReplyCommentId(null);
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      });
  }

  return { body, setBody, error, handleSubmit };
}
