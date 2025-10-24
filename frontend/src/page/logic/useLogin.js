import { useState, useEffect } from "react";
import useAxios from "../../hooks/useAxios";
import { useNavigate } from "react-router-dom";

const useLogin = () => {
  const [email, setEmail] = useState("");
  const { sendRequest } = useAxios("http://localhost:4000");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await sendRequest({
        url: "/leave/login",
        method: "POST",
        data: { email },
      });
      if (response?.accessToken) {
        localStorage.setItem("accessToken", response.accessToken);
        localStorage.setItem("role", response.role);
        navigate(response.role === "employee" ? '/leave-apply' : '/pending-leave'); 
      }
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return {
    handleSubmit,
    setEmail,
    email
  };
};

export default useLogin;
