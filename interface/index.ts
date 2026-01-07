import { ReactNode } from "react";
import { Post } from "@/types/post";

 interface ContainerProps {
  children: ReactNode;
  className?: string;
}

 interface PaginationProps {
  current: number;
  total: number;
  onChange: (page: number) => void;
}

interface SearchState {
  search: string;
  page: number;
  setSearch: (value: string) => void;
  setPage: (page: number) => void;
}

 interface PostGridProps {
  posts: Post[];
  loading: boolean;
}

export type { ContainerProps, PaginationProps, SearchState, PostGridProps }