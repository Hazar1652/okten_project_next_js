import { IFilm } from "@/models/IFilm";
import MoviesListCard from "./MoviesListCard";

interface Props {
    films: IFilm[];
}

export default function MoviesList({ films }: Props) {
    if (films.length === 0) {
        return <div className="no-results">No movies found.</div>;
    }

    return (
        <div className="movies-list-grid">
            {films.map((film) => (
                <MoviesListCard key={film.id} film={film} />
            ))}
        </div>
    );
}