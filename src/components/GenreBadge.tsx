interface Props {
    name: string;
}

export default function GenreBadge({ name }: Props) {
    return <span className="genre-badge">{name}</span>;
}