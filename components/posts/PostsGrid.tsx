import PostCard from "./PostCard";
import PostSkeleton from "./PostSkeleton";
import { Post } from "@/types/post";
import { PostGridProps } from "@/interface";

// interface Props {
//   posts: Post[];
//   loading: boolean;
// }

export default function PostsGrid({ posts, loading }: PostGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {loading
        ? Array.from({ length: 9 }).map((_, i) => <PostSkeleton key={i} />)
        : posts.map((post) => <PostCard key={post.id} post={post} />)}
    </div>
  );
}
