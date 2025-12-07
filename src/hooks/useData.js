import { useEffect, useState } from "react";
import apiClient from "../utils/api-client";

export function useData(url, config, deps) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(
    () => {
      setIsLoading(true);
      apiClient
        .get(url, config)
        .then((res) => setData(res.data))
        .catch((err) => setError(err.message))
        .finally(() => setIsLoading(false));
    },
    deps ? deps : []
  );

  return { data, error, isLoading };
}
