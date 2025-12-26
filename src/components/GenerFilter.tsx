"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { IGenre } from "@/models/IFilm";

interface Props {
    genres: IGenre[];
}

export default function GenreFilter({ genres = []}: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    const currentGenreId = searchParams.get("genre");

    const activeGenreName = genres.find(g => g.id.toString() === currentGenreId)?.name;

    const handleGenreClick = (genreId: string | null) => {
        const params = new URLSearchParams(searchParams.toString());

        if (genreId) {
            params.set("genre", genreId);
            params.delete("query");
        } else {
            params.delete("genre");
        }

        params.set("page", "1");

        router.push(`/film?${params.toString()}`);
        setIsOpen(false);
    };

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [wrapperRef]);

    return (
        <div className="genre-dropdown-wrapper" ref={wrapperRef}>
            <button
                className={`genre-trigger-btn ${currentGenreId ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="burger-icon">☰</span>
                <span className="trigger-text">
                    {activeGenreName || "All Genres"}
                </span>
                <span className="arrow-icon">{isOpen ? "▲" : "▼"}</span>
            </button>

            {isOpen && (
                <div className="genre-dropdown-menu">
                    <button
                        className={`genre-item ${!currentGenreId ? "selected" : ""}`}
                        onClick={() => handleGenreClick(null)}
                    >
                        All Genres
                    </button>

                    {genres.map((genre) => (
                        <button
                            key={genre.id}
                            onClick={() => handleGenreClick(genre.id.toString())}
                            className={`genre-item ${currentGenreId === genre.id.toString() ? "selected" : ""}`}
                        >
                            {genre.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}