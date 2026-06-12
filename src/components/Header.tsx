import React from "react";
import { BookOpen, Search, Sparkles } from "lucide-react";

interface HeaderProps {
  onSearchClick: () => void;
  isDarkMode?: boolean;
}

export default function Header({ onSearchClick }: HeaderProps) {
  return (
    <header id="app-header" className="sticky top-0 w-full bg-white/10 backdrop-blur-md border-b border-white/12 shadow-md z-50 transition-all">
      <div className="flex justify-between items-center px-6 py-4 max-w-5xl mx-auto">
        <div className="flex items-center gap-2 cursor-pointer select-none" onClick={() => window.location.reload()}>
          <BookOpen className="text-primary w-6 h-6 animate-pulse" />
          <h1 className="font-serif text-2xl font-bold tracking-tight text-primary leading-none">
            Bibliophile Sanctuary
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onSearchClick}
            className="p-2 rounded-full hover:bg-secondary-container/50 text-secondary hover:text-primary transition-all active:scale-95 flex items-center justify-center cursor-pointer"
            title="Search books..."
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
