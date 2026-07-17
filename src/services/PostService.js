import { useEffect, useState } from "react";
import axiosClient from "../lib/axiosClient";

export function getPosts(setPosts) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nextPageUrl, setNextPageUrl] = useState(null);

  function fetchPosts(url, append) {
    setLoading(true);

    axiosClient
      .get(url)
      .then((res) => {
        setPosts((prev) =>
          append ? [...prev, ...res.data.data] : res.data.data,
        );
        setNextPageUrl(res.data.links.next);
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchPosts("/posts", false);
  }, []);

  function loadMore() {
    fetchPosts(nextPageUrl, true);
  }

  return { loading, error, nextPageUrl, loadMore };
}

export function useCreatePost(setPosts) {
  const [body, setBody] = useState("");
  const [image, setImage] = useState(null);
  const [visibility, setVisibility] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const formData = new FormData();
    formData.append("body", body);
    formData.append("visibility", visibility);
    if (image) {
      formData.append("image", image);
    }

    axiosClient
      .post("/posts", formData)
      .then((res) => {
        setBody("");
        setVisibility("");
        setImage(null);
        setSuccess("Posted successfully");
        setPosts((prev) => [res.data.data, ...prev]);
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      });
  }

  return {
    body,
    setBody,
    image,
    setImage,
    visibility,
    setVisibility,
    error,
    success,
    handleSubmit,
  };
}
