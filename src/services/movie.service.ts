import { IFilm } from "@/models/IFilm";

// --- Interfaces ---
export interface MoviesResponse {
    page: number;
    results: IFilm[];
    total_pages: number;
    total_results: number;
}

export interface IGenre {
    id: number;
    name: string;
}

export interface GenresResponse {
    genres: IGenre[];
}

// --- Configuration ---
const BASE_URL = 'https://api.themoviedb.org/3';
const API_TOKEN = process.env.TMDB_TOKEN;

const options: RequestInit = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${API_TOKEN}`
    },
};

export const movieService = {
    async getMovies(page: number = 1, genreId?: string): Promise<MoviesResponse> {
        let url = `${BASE_URL}/movie/popular?language=en-US&page=${page}`;
        if (genreId) {
            url = `${BASE_URL}/discover/movie?language=en-US&page=${page}&with_genres=${genreId}&sort_by=popularity.desc`;
        }

        const res = await fetch(url, { ...options, cache: 'no-store' });

        if (!res.ok) {
            throw new Error(`Failed to fetch movies. Status: ${res.status}`);
        }

        return res.json();
    },


    async getGenres(): Promise<GenresResponse> {
        const res = await fetch(
            `${BASE_URL}/genre/movie/list?language=en`,
            { ...options, cache: 'force-cache' }
        );

        if (!res.ok) {
            throw new Error('Failed to fetch genres');
        }

        return res.json();
    },

    async getMoviesByQuery(query: string, page: number = 1): Promise<MoviesResponse> {
        const res = await fetch(
            `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&page=${page}&language=en-US`,
            { ...options, cache: 'no-store' }
        );

        if (!res.ok) {
            throw new Error('Failed to search films');
        }

        const data = await res.json();

        console.log("--- API SEARCH RESPONSE ---");
        console.log(`Query: ${query}`);
        console.log("---------------------------");

        return data;
    },

    async getFilmById(id: string): Promise<IFilm> {
        const res = await fetch(
            `${BASE_URL}/movie/${id}?language=en-US`,
            { ...options, cache: 'no-store' }
        );

        if (!res.ok) {
            throw new Error(`Failed to fetch film with id ${id}`);
        }

        return res.json();
    }
};