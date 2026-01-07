"use client";

import { Input } from "@/components/ui/input";
import { useSearchStore } from "@/store/SearchStore";
import Container from "@/container";

export default function Navbar() {
  const { search, setSearch } = useSearchStore();

  return (
    <header className="sticky top-0 border-b bg-white z-50">
      <Container className="py-3">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-lg sm:text-xl font-semibold whitespace-nowrap">
            Posts
          </h1>

          <Input
            placeholder="Search by title..."
            className="w-40 sm:w-72"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </Container>
    </header>
  );
}
