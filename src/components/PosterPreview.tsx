import Image from "next/image";

interface Props {
    path: string | null;
    title: string;
}

export default function PosterPreview({ path, title }: Props) {
    return (
        <div className="poster-preview">
            {path ? (
                <Image
                    src={`https://image.tmdb.org/t/p/w500${path}`}
                    alt={title}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 50vw, 20vw"
                />
            ) : (
                <div className="no-image">No Image</div>
            )}
        </div>
    );
}