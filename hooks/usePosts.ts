import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Post } from "@/types/post";

const POSTS_PER_PAGE = 9;

export function usePosts(search: string, page: number) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);

      const res = await api.get<Post[]>("/posts");
      const filtered = res.data.filter(post =>
        post.title.toLowerCase().includes(search.toLowerCase())
      );

      setTotal(filtered.length);

      const start = (page - 1) * POSTS_PER_PAGE;
      setPosts(filtered.slice(start, start + POSTS_PER_PAGE));

      setLoading(false);
    }

    fetchPosts();
  }, [search, page]);

  return { posts, total, loading, POSTS_PER_PAGE };
}
