interface Props {
    title: string;
    releaseDate?: string;
}

export default function MovieInfo({title, releaseDate}: Props) {
    const year = releaseDate ? releaseDate.split('-')[0] : '—';

    return (
        <div className="movie-info-container">
            <h3 className="movie-title" title={title}>{title}</h3>
            <span className="movie-year">{year}</span>
        </div>
    );
}