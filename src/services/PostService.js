import { useEffect, useState } from "react";
import axiosClient from "../lib/axiosClient";

export function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axiosClient
      .get("/posts")
      .then((res) => {
        setPosts(res.data.data);
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return { posts, loading, error };
}

export function useCreatePost() {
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
        setSuccess(res?.data?.message || "Posted successfully");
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
