import { useState, useEffect, useCallback } from "react";
import { Advocate, AdvocateResponse, SearchParams } from "../types/advocate";

export function useAdvocates() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const fetchAdvocates = useCallback(async (params: SearchParams = {}) => {
    try {
      setLoading(true);
      setError(null);

      const searchParams = new URLSearchParams();
      
      if (params.search) {
        searchParams.set("search", params.search);
      }
      
      searchParams.set("page", (params.page || 1).toString());
      searchParams.set("limit", (params.limit || 20).toString());

      const response = await fetch(`/api/advocates?${searchParams.toString()}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: AdvocateResponse = await response.json();
      
      setAdvocates(data.data);
      setPagination(data.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setAdvocates([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdvocates();
  }, []);

  return {
    advocates,
    loading,
    error,
    pagination,
    fetchAdvocates,
  };
}