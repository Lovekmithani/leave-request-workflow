import { useState } from "react";
import axios from "axios";

const useAxios = (baseURL = "") => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const sendRequest = async (config) => {
        setLoading(true);
        setError(null);

        try {
            const response = await axios({
                baseURL,
                headers: {
                    "Content-Type": "application/json",
                },
                ...config,
            });

            setData(response.data);
            return response.data;
        } catch (err) {
            setError(err.response?.data || err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { data, error, loading, sendRequest };
};

export default useAxios;
