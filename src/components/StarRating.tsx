import { Star } from "lucide-react";

export function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= Math.round(rating)
              ? "text-primary fill-primary"
              : "text-muted-foreground"
          }`}
        />
      ))}
      <span className="ml-1.5 text-sm text-muted-foreground">{rating.toFixed(1)}</span>
    </div>
  );
}
