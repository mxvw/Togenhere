import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { MovieCard } from "@/components/MovieCard";
import { movies, genres } from "@/data/movies";

const Categories = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeGenre = searchParams.get("genre") || "Barchasi";

  const filtered = useMemo(() => {
    if (activeGenre === "Barchasi") return movies;
    return movies.filter((m) => m.genre.includes(activeGenre));
  }, [activeGenre]);

  return (
    <div className="min-h-screen pt-24">
      <div className="container">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8">
          Kategoriyalar
        </h1>

        <div className="flex flex-wrap gap-2 mb-10">
          {["Barchasi", ...genres].map((genre) => (
            <button
              key={genre}
              onClick={() => setSearchParams(genre === "Barchasi" ? {} : { genre })}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeGenre === genre
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-muted-foreground text-center py-20">Bu kategoriyada siz qidirgan narsa topilmadi</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {filtered.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;
