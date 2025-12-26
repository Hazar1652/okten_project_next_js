"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function SearchForm() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleSearch = (term: string) => {
        const params = new URLSearchParams(searchParams.toString());

        if (term) {
            params.set('query', term);
            params.set('page', '1');
        } else {
            params.delete('query');
        }

        router.replace(`/film?${params.toString()}`);
    };

    return (
        <div className="search-wrapper">
            <input
                type="text"
                className="search-input"
                placeholder="Search movies..."
                defaultValue={searchParams.get("query")?.toString()}

                onChange={(e) => {
                    const value = e.target.value;
                    // @ts-ignore
                    if (window.searchTimeout) {
                        // @ts-ignore
                        clearTimeout(window.searchTimeout);
                    }

                    // @ts-ignore
                    window.searchTimeout = setTimeout(() => {
                        handleSearch(value);
                    }, 100);
                }}
            />
        </div>
    );
}