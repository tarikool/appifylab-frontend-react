import { useState } from "react";
import axiosClient from "../lib/axiosClient";

export function getComments({ postId, setComments, staleComments }) {
  const [nextPageUrl, setNextPageUrl] = useState(`/${postId}/comments`);
  const [error, setError] = useState(null);
  function loadMore() {
    if (!nextPageUrl) return;

    axiosClient
      .get(nextPageUrl)
      .then((res) => {
        const newComments = res.data.data ?? [];
        const discardPrev = newComments
          ?.filter((comment) => staleComments.includes(comment.id))
          ?.map((comment) => comment.id);
        setComments((prev) => [
          ...prev.filter((c) => !discardPrev.includes(c.id)),
          ...newComments,
        ]);
        setNextPageUrl(res.data.links.next);
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      });
  }

  return { error, nextPageUrl, loadMore };
}

export function useCreateComment({ postId, setComments, setStaleComments }) {
  const [body, setBody] = useState("");
  const [error, setError] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    axiosClient
      .post(`/${postId}/comments`, { body })
      .then((res) => {
        setBody("");
        setComments((prev) => [res.data.data, ...prev]);
        setStaleComments((prev) => [res.data.data.id, ...prev]);
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      });
  }

  return { body, setBody, error, handleSubmit };
}
