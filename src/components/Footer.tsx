import { Film } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-20">
      <div className="container py-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="flex items-center gap-2">
            <Film className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold font-display text-gradient-gold">TogenHere</span>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div className="space-y-2">
              <h4 className="font-display font-semibold text-foreground">Sahifalar</h4>
              <Link to="/" className="block text-muted-foreground hover:text-primary transition-colors">Bosh sahifa</Link>
              <Link to="/categories" className="block text-muted-foreground hover:text-primary transition-colors">Kategoriyalar</Link>
              <Link to="/about" className="block text-muted-foreground hover:text-primary transition-colors">Biz haqimizda</Link>
            </div>
            <div className="space-y-2">
              <h4 className="font-display font-semibold text-foreground">Aloqa</h4>
              <p className="text-muted-foreground">togenhereuz@gmail.com</p>
              <p className="text-muted-foreground">Toshkent, O'zbekiston</p>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} TogenHere. Barcha huquqlar himoyalangan.
        </div>
      </div>
    </footer>
  );
}
