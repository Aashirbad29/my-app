"use client";

import PostsGrid from "@/components/posts/PostsGrid";
import Pagination from "@/components/pagination/Pagination";
import { useHomePosts } from "@/hooks/useHomePosts";
import Container from "@/container";

export default function HomePage() {
  const { posts, page, setPage, uiLoading, totalPages } = useHomePosts();

  return (
      <Container className="py-6">
        <PostsGrid posts={posts} loading={uiLoading} />

        {totalPages > 1 && !uiLoading && (
          <Pagination
            current={page}
            total={totalPages}
            onChange={setPage}
          />
        )}
      </Container>
  );
}
