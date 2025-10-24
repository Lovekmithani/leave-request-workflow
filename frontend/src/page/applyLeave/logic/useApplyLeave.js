import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAxios from "../../../hooks/useAxios";

const useApplyLeave = () => {
  const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
  const { sendRequest } = useAxios("http://localhost:4000");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!startDate || !endDate) {
      alert("Please select both dates");
      return;
    }
    const response = await sendRequest({
        url: "/leave/apply",
        method: "POST",
        data: { email },
      });

      alert(response.message ?? "Leave applied successfully!");
  };

  return {
    handleSubmit,
    startDate,
    setStartDate,
    endDate,
    setEndDate
  };
};

export default useApplyLeave;
