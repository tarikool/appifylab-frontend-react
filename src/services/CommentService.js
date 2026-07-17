import { useState } from "react";
import axiosClient from "../lib/axiosClient";

export function getComments(postId, setComments) {
  const [nextPageUrl, setNextPageUrl] = useState(`/${postId}/comments`);
  const [error, setError] = useState(null);
  function loadMore() {
    if (!nextPageUrl) return;

    axiosClient
      .get(nextPageUrl)
      .then((res) => {
        setComments((prev) => [...prev, ...res.data.data]);
        setNextPageUrl(res.data.links.next);
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      });
  }

  return { error, nextPageUrl, loadMore };
}

export function useCreateComment(postId, setComments) {
  const [body, setBody] = useState("");
  const [error, setError] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    axiosClient
      .post(`/${postId}/comments`, { body })
      .then((res) => {
        setBody("");
        setComments((prev) => [...prev, res.data.data]);
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      });
  }

  return { body, setBody, error, handleSubmit };
}
