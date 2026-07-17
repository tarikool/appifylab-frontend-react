import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../lib/axiosClient";
import Cookies from "js-cookie";

export default function useLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    axiosClient
      .post("/login", { email, password })
      .then((res) => {
        Cookies.set("auth_token", res.data.data.token);
        navigate("/feed");
      })
      .catch((err) => {
        setError(err.response?.data?.message ?? "Something went wrong.");
      });
  }

  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    handleSubmit,
  };
}
