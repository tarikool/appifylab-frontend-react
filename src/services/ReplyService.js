import { useState } from "react";
import axiosClient from "../lib/axiosClient";

export function getReplies({
  commentId,
  setReplies,
  excludeReplies,
  setExcludeReplies,
}) {
  const [nextPageUrl, setNextPageUrl] = useState(`/${commentId}/replies`);
  const [error, setError] = useState(null);
  function loadMore() {
    if (!nextPageUrl) return;

    axiosClient
      .get(nextPageUrl)
      .then((res) => {
        const newReplies = res.data.data.filter(
          (reply) => !excludeReplies.includes(reply.id),
        );
        setReplies((prev) => [...prev, ...newReplies]);
        setExcludeReplies((prev) => [
          ...prev,
          ...newReplies.map((reply) => reply.id),
        ]);
        setNextPageUrl(res.data.links.next);
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      });
  }

  return { error, nextPageUrl, loadMore };
}

export function useSubmitReply({
  commentId,
  setReplies,
  setExcludeReplies,
  setReplyCommentId,
}) {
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
        setExcludeReplies((prev) => [res.data.data.id, ...prev]);
        setReplyCommentId(null);
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      });
  }

  return { body, setBody, error, handleSubmit };
}
