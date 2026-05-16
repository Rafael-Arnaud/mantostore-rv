import { useState } from "react";
import { Search, MessageCircle, Instagram, Sun, Moon } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@/hooks/use-theme";

interface HeaderProps {
  onSearch: (query: string) => void;
  onRequestClick: () => void;
}

const Header = ({ onSearch, onRequestClick }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl transition-all duration-300">
      <div className="container flex h-16 items-center justify-between gap-4 md:h-20">
        <div 
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            navigate("/");
          }}
          className="flex shrink-0 cursor-pointer items-center gap-3 transition-opacity hover:opacity-80"
        >
          <img src={logo} alt="Manto Store" className="h-10 w-10 rounded-full object-cover md:h-12 md:w-12" />
          <span className="hidden font-heading text-lg font-bold tracking-wide text-foreground sm:block md:text-xl">
            MANTO <span className="text-gradient-gold">STORE</span>
          </span>
        </div>

        <div className="flex max-w-xl flex-1 items-center justify-center">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              className="w-full rounded-full bg-white/5 border border-white/10 px-10 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white/10 transition-all"
              placeholder="Buscar camisas..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                onSearch(e.target.value);
              }}
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 md:gap-4">
          <button
            onClick={toggleTheme}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <a
            href="https://wa.me/558185402833"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-whatsapp"
            aria-label="WhatsApp"
          >
            <MessageCircle size={20} />
          </a>
          <a
            href="https://www.instagram.com/mantostore.importados"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>
          <button
            onClick={onRequestClick}
            className="hidden rounded-full bg-gradient-gold px-6 py-2.5 font-heading text-[10px] font-extrabold uppercase tracking-widest text-primary-foreground transition-all hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-0.5 sm:block md:text-xs"
          >
            Solicitar Manto
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
