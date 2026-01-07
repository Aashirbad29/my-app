"use client";

import { useEffect, useState } from "react";
import { usePosts } from "@/hooks/usePosts";
import { useDebounce } from "@/hooks/useDebounce";
import { useSearchStore } from "@/store/SearchStore";

export function useHomePosts() {
  const { search, page, setPage } = useSearchStore();
  const debouncedSearch = useDebounce(search, 300);

  const [uiLoading, setUiLoading] = useState(true);

  const { posts, total, loading, POSTS_PER_PAGE } =
    usePosts(debouncedSearch, page);

  const totalPages = Math.ceil(total / POSTS_PER_PAGE);

  useEffect(() => {
    setUiLoading(true);
  }, [debouncedSearch, page]);

  useEffect(() => {
    if (!loading) setUiLoading(false);
  }, [loading]);

  return {
    posts, page, setPage, uiLoading, totalPages,
  };
}
