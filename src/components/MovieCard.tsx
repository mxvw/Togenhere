import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { StarRating } from "./StarRating";
import type { Movie } from "@/data/movies";

export function MovieCard({ movie, index = 0 }: { movie: Movie; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link to={`/movie/${movie.id}`} className="group block">
        <div className="relative overflow-hidden rounded-lg aspect-[2/3] bg-muted">
          <img
            src={movie.poster}
            alt={movie.titleUz}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <p className="text-xs text-foreground line-clamp-2">{movie.description}</p>
          </div>
        </div>
        <div className="mt-3 space-y-1">
          <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {movie.titleUz}
          </h3>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{movie.year}</span>
            <span>•</span>
            <span>{movie.genre[0]}</span>
          </div>
          <StarRating rating={movie.rating} />
        </div>
      </Link>
    </motion.div>
  );
}
