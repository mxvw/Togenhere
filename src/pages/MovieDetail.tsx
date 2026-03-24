import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, Play, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/StarRating";
import { MovieCard } from "@/components/MovieCard";
import { movies } from "@/data/movies";

const MovieDetail = () => {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground text-lg">Video topilmadi</p>
          <Link to="/"><Button variant="outline">Bosh sahifaga qaytish</Button></Link>
        </div>
      </div>
    );
  }

  const related = movies.filter((m) => m.id !== movie.id && m.genre.some((g) => movie.genre.includes(g))).slice(0, 4);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[350px]">
        <img src={movie.poster} alt={movie.titleUz} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
      </div>

      <div className="container -mt-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row gap-8"
        >
          {/* Poster */}
          <div className="flex-shrink-0">
            <img
              src={movie.poster}
              alt={movie.titleUz}
              className="w-48 md:w-64 rounded-lg shadow-2xl border border-border"
            />
          </div>

          {/* Info */}
          <div className="flex-1 space-y-4">
            <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" /> Orqaga
            </Link>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground">{movie.titleUz}</h1>
            <p className="text-lg text-muted-foreground italic">{movie.title}</p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {movie.releaseDate}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {movie.duration}</span>
              <StarRating rating={movie.rating} />
            </div>

            <div className="flex flex-wrap gap-2">
              {movie.genre.map((g) => (
                <Link
                  key={g}
                  to={`/categories?genre=${g}`}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
                >
                  {g}
                </Link>
              ))}
            </div>

            <p className="text-foreground leading-relaxed max-w-2xl">{movie.description}</p>

            {movie.trailerUrl && (
              <a href={movie.trailerUrl} target="_blank" rel="noopener noreferrer">
                <Button className="gap-2 mt-2">
                  <Play className="w-4 h-4" /> Videoni ko'rish <ExternalLink className="w-3 h-3" />
                </Button>
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="container py-16">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8">Keyingi videoni tamosha qiling</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {related.map((m, i) => (
              <MovieCard key={m.id} movie={m} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default MovieDetail;
