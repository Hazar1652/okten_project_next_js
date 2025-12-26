interface Props {
    rating: number;
}

export default function StarsRating({ rating }: Props) {
    return <span className="stars-rating">★ {rating.toFixed(1)}</span>;
}