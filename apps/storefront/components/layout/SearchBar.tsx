"use client";

import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="hidden flex-1 px-8 lg:flex">
      <div className="relative mx-auto w-full max-w-xl">

        <Search
          className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
        />

        <input
          type="search"
          placeholder="Buscar productos..."
          className="
            h-11
            w-full
            rounded-xl
            border
            bg-background
            pl-12
            pr-4
            text-sm
            outline-none
            transition-all
            focus:border-primary
            focus:ring-2
            focus:ring-primary/20
          "
        />

      </div>
    </div>
  );
}