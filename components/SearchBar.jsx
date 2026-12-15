
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const pages = [
    { name: "Home", path: "/" },
    { name: "Company", path: "/who-we-are" },
    { name: "Products", path: "/what-we-offer" },
    { name: "Services", path: "/#offerings" },
    { name: "Contact", path: "/contact" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();

    const search = query.trim().toLowerCase();

    if (!search) return;

    const result = pages.find(
      (page) =>
        page.name.toLowerCase() === search
    );

    if (result) {
      router.push(result.path);
    } else {
      alert("Page not found!");
    }
  };

  return (
    <form className="home-search" onSubmit={handleSearch}>
      <Search size={20} />

      <input
        type="text"
        placeholder="Share live reports in the browser"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button type="submit">
        Search
      </button>
    </form>
  );
}
