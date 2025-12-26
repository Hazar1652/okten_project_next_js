import Link from "next/link";
import { IFilm } from "@/models/IFilm";
import PosterPreview from "./PosterPreview";
import MovieInfo from "./MovieInfo";
import StarsRating from "./StarsRating";

interface Props {
    film: IFilm;
}

export default function MoviesListCard({ film }: Props) {
    return (
        <Link href={`/film/${film.id}`} className="movies-list-card">
            <PosterPreview path={film.poster_path} title={film.title} />

            <div className="card-content">
                <MovieInfo title={film.title} releaseDate={film.release_date} />
                <div className="card-footer">
                    <StarsRating rating={film.vote_average} />
                </div>
            </div>
        </Link>
    );
}