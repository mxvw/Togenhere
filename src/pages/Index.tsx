import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MovieCard } from "@/components/MovieCard";
import { movies, genres } from "@/data/movies";

const Index = () => {
  const featured = movies[3]; // So'nggi karvon - highest rated
  const topMovies = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 6);
  const latest = [...movies].sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[80vh] min-h-[500px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={featured.poster} alt={featured.titleUz} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
        </div>
        <div className="container relative pb-16 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl space-y-4"
          >
            <div className="flex items-center gap-2 text-xs text-primary font-medium">
              {featured.genre.map((g) => (
                <span key={g} className="px-2 py-1 rounded bg-primary/10 border border-primary/20">{g}</span>
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground leading-tight">
              {featured.titleUz}
            </h1>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-md">
              {featured.description}
            </p>
            <div className="flex gap-3 pt-2">
              <Link to={`/movie/${featured.id}`}>
                <Button className="gap-2">
                  <Play className="w-4 h-4" /> Batafsil
                </Button>
              </Link>
              <Link to="/categories">
                <Button variant="outline" className="gap-2 border-primary/30 text-primary hover:bg-primary/10">
                  Kategoriyalar <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Top Rated */}
      <section className="container py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
            Eng yaxshi videolar
          </h2>
          <Link to="/categories" className="text-sm text-primary hover:underline flex items-center gap-1">
            Barchasi <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {topMovies.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))}
        </div>
      </section>

      {/* Latest */}
      <section className="container pb-16">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8">
          Yangi videolar
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <h2>Yangi videolar hozircha yo'q</h2>
        </div>
        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {latest.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))}
        </div> */}
      </section>

      {/* Genre Quick Links */}
      <section className="container pb-16">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8">
          Qiziqarli
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {genres.map((genre) => (
            <Link
              key={genre}
              to={`/categories?genre=${genre}`}
              className="p-4 rounded-lg bg-card border border-border hover:border-primary/40 hover:bg-surface-hover transition-all text-center font-display font-medium text-foreground"
            >
              {genre}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
