import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { MovieCard } from "@/components/MovieCard";
import { movies, genres } from "@/data/movies";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  const years = [...new Set(movies.map((m) => m.year))].sort((a, b) => b - a);

  const results = useMemo(() => {
    return movies.filter((m) => {
      const matchQuery = !query || m.titleUz.toLowerCase().includes(query.toLowerCase()) || m.title.toLowerCase().includes(query.toLowerCase());
      const matchGenre = !selectedGenre || m.genre.includes(selectedGenre);
      const matchYear = !selectedYear || m.year === Number(selectedYear);
      return matchQuery && matchGenre && matchYear;
    });
  }, [query, selectedGenre, selectedYear]);

  return (
    <div className="min-h-screen pt-24">
      <div className="container">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8">Qidiruv</h1>

        <div className="flex flex-col sm:flex-row gap-3 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Film nomini kiriting..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 bg-card border-border"
            />
          </div>
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="px-4 py-2 rounded-lg bg-card border border-border text-foreground text-sm"
          >
            <option value="">Barcha janrlar</option>
            {genres.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-4 py-2 rounded-lg bg-card border border-border text-foreground text-sm"
          >
            <option value="">Barcha yillar</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        {results.length === 0 ? (
          <p className="text-muted-foreground text-center py-20">Hech narsa topilmadi.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {results.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
