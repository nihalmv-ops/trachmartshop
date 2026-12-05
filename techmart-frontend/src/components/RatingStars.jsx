import { Star } from "lucide-react";

export default function RatingStars({
  rating,
  reviews,
  size = 16,
}) {
  const full = Math.round(rating);

  return (
    <div className="flex items-center gap-2">

      <div className="flex items-center gap-1">

        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={size}
            className={
              index < full
                ? "fill-[#F5D061] text-[#F5D061]"
                : "text-[#28362E]"
            }
          />
        ))}

      </div>

      <div className="flex items-center gap-1">

        <span className="text-sm font-semibold text-ink">
          {rating.toFixed(1)}
        </span>

        {reviews != null && (
          <span className="text-xs sm:text-sm text-ink-muted">
            ({reviews} Reviews)
          </span>
        )}

      </div>

    </div>
  );
}