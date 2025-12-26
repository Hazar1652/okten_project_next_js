import { movieService } from "@/services/movie.service";
import Header from "@/components/Header";
import MoviesList from "@/components/MoviesList";
import Link from "next/link";

interface PageProps {
    searchParams: Promise<{
        page?: string;
        query?: string;
        genre?: string;
    }>;
}

export default async function FilmPage(props: PageProps) {
    const searchParams = await props.searchParams;
    const currentPage = Number(searchParams.page) || 1;
    const query = searchParams.query || "";
    const genreId = searchParams.genre;

    const genreData = await movieService.getGenres();
    const genres = genreData.genres || [];

    let moviesData;
    if (query) {
        moviesData = await movieService.getMoviesByQuery(query, currentPage);
    } else {
        moviesData = await movieService.getMovies(currentPage, genreId);
    }

    const films = moviesData.results || [];
    const totalPages = moviesData.total_pages || 1;

    return (
        <div className="page-container">
            <Header genres={genres} />

            <MoviesList films={films} />

            <div className="pagination">
                <Link
                    href={{
                        pathname: '/film',
                        query: { page: currentPage > 1 ? currentPage - 1 : 1, ...(query && { query }), ...(genreId && { genre: genreId }) }
                    }}
                    className={`pagination-btn ${currentPage <= 1 ? 'disabled' : ''}`}
                >
                    &larr; Previous
                </Link>

                <span className="page-count">{currentPage} of {totalPages}</span>

                <Link
                    href={{
                        pathname: '/film',
                        query: { page: currentPage + 1, ...(query && { query }), ...(genreId && { genre: genreId }) }
                    }}
                    className={`pagination-btn ${currentPage >= totalPages ? 'disabled' : ''}`}
                >
                    Next &rarr;
                </Link>
            </div>
        </div>
    );
}