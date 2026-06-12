import React, { useState } from "react";
import { Book, UserProfile } from "../types";
import { Star, Settings2, Sliders, Sparkles, BookOpen, X, Check } from "lucide-react";
import { motion } from "motion/react";

interface LibraryScreenProps {
  books: Book[];
  userProfile: UserProfile;
  onBookClick: (bookId: string) => void;
}

export default function LibraryScreen({
  books,
  userProfile,
  onBookClick,
}: LibraryScreenProps) {
  const [showRefineModal, setShowRefineModal] = useState(false);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [favoriteGenres, setFavoriteGenres] = useState<string[]>([
    "Classics",
    "Literary Fiction",
    "Philosophy",
  ]);

  // Books classified under library recommendations
  const recommendedIds = [
    "1984",
    "catcher-rye",
    "brave-new-world",
    "mockingbird",
    "gatsby",
    "lord-flies",
  ];

  const recommendedBooks = books.filter((b) => recommendedIds.includes(b.id));

  // Essential Classics list for modal dialog
  const essentialCollection = books.filter((b) =>
    ["gatsby", "1984", "mockingbird", "catcher-rye", "crime-punishment", "stoner"].includes(b.id)
  );

  const toggleGenreSelection = (genre: string) => {
    if (favoriteGenres.includes(genre)) {
      setFavoriteGenres(favoriteGenres.filter((g) => g !== genre));
    } else {
      setFavoriteGenres([...favoriteGenres, genre]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pb-32 max-w-5xl mx-auto px-4 md:px-6 pt-4 animate-fade-in"
    >
      {/* Header Section */}
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 mt-4" id="library-header">
        <div>
          <p className="font-sans text-xs font-bold text-on-tertiary-container uppercase tracking-widest mb-1 shadow-sm select-none">
            Based on your interest in {favoriteGenres.slice(0, 2).join(" & ")}
          </p>
          <h2 className="font-serif text-3xl md:text-3xl text-primary font-medium tracking-tight">
            Recommended for You
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowRefineModal(true)}
            className="px-4 py-2 border border-primary text-primary font-sans text-xs font-bold rounded-lg hover:bg-primary-container/20 transition-all cursor-pointer flex items-center gap-2"
          >
            <Sliders className="w-4 h-4" />
            <span>Refine Interests</span>
          </button>
        </div>
      </header>

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6" id="recommendations-grid">
        {recommendedBooks.map((book) => (
          <motion.article
            whileHover={{ y: -5 }}
            key={book.id}
            onClick={() => onBookClick(book.id)}
            className="group cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[2/3] mb-4 overflow-hidden rounded-xl bg-surface-container-high border border-outline-variant/30 shadow-sm relative book-card-inner-glow">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  alt={book.title}
                  src={book.coverUrl}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-3 left-3 select-none">
                  <span className="bg-primary/90 text-white px-2.5 py-1 rounded-md text-[10px] font-sans font-bold tracking-wider uppercase backdrop-blur-sm shadow-md border border-white/10">
                    {book.keyLabel || "Recommended"}
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-lg text-primary font-semibold leading-snug line-clamp-1 group-hover:text-primary-container transition-colors">
                {book.title}
              </h3>
              <p className="font-sans text-xs text-secondary mt-0.5 mb-2.5">
                {book.author}
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-on-tertiary-container select-none">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(book.rating)
                        ? "fill-on-tertiary-container stroke-on-tertiary-container"
                        : "text-outline/40"
                    }`}
                  />
                ))}
              </div>
              <span className="font-serif text-sm font-semibold text-primary ml-1 mt-0.5">
                {book.rating.toFixed(1)}
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Curated Collection Banner */}
      <section className="mt-16 bg-surface-container rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 border border-outline-variant/60" id="curated-collection-banner">
        <div className="flex-1 text-center md:text-left">
          <h2 className="font-serif text-2.5xl md:text-3.5xl text-primary font-medium tracking-tight mb-3">
            The Essential Classics Collection
          </h2>
          <p className="font-sans text-base text-secondary mb-6 max-w-xl leading-relaxed">
            Dive deeper into the foundations of literature. We've curated a list of must-read classics that every bibliophile should experience.
          </p>
          <button
            onClick={() => setShowCollectionModal(true)}
            className="bg-primary text-white hover:bg-primary-container px-6 py-3 rounded-full font-sans text-xs font-bold uppercase tracking-widest transition-all hover:shadow-lg cursor-pointer active:scale-95"
          >
            Explore Collection
          </button>
        </div>
        <div className="w-full md:w-1/3 aspect-video md:aspect-square relative overflow-hidden rounded-xl border-4 border-surface shadow-md book-card-inner-glow md:max-w-[240px]">
          <img
            className="w-full h-full object-cover"
            alt="Library details"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDz3WHXP6C4fUX7nCsuJ9iztx4unNixBkxz84pfHhvtzh4YXB2qpf25NRE0hT4XWAAreBhcaDY4SUyEKXWQF5iUDORkW_YNF79-DJPqCAJbzxli84fQq02QLfJJvyFWZeZdWk3mn-Vgh3Ne68g7Kg8z6yV4lqukHmWD0pC8Ygs1LPZsw7fM65mXOGJIuLgjJuj4zEwG5zUiKMnQUsivU916SK-WgvL2UpmFD-nfEpeEH84XTt7XtF3R33c1tANKGt-Wk0FxdgGC49E"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Refine Interests modal drawer */}
      {showRefineModal && (
        <div className="fixed inset-0 bg-[#0c0a1a]/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#1a112a]/90 backdrop-blur-2xl rounded-2xl max-w-md w-full p-6 shadow-2xl border border-white/15 text-white"
          >
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-outline-variant/20">
              <h3 className="font-serif text-xl font-bold text-primary">Refine Interests</h3>
              <button
                onClick={() => setShowRefineModal(false)}
                className="p-1 rounded-full text-secondary hover:text-primary hover:bg-surface-container"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="font-sans text-xs text-secondary leading-relaxed mb-5">
              Select your favorite genres below. Our AI recommendation heuristics will personalize your home feed.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {[
                "Classics",
                "Literary Fiction",
                "Historical Fiction",
                "Philosophy",
                "Metaphysics",
                "Mystery",
                "Dystopian",
                "Biography",
                "Poetry",
                "Mythology",
              ].map((genre) => {
                const selected = favoriteGenres.includes(genre);
                return (
                  <button
                    key={genre}
                    onClick={() => toggleGenreSelection(genre)}
                    className={`px-3 py-1.5 rounded-full text-xs font-sans font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                      selected
                        ? "bg-primary text-white border-primary"
                        : "bg-surface text-secondary border-outline-variant/50 hover:bg-secondary-container/30"
                    }`}
                  >
                    {selected && <Check className="w-3.5 h-3.5" />}
                    <span>{genre}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setShowRefineModal(false)}
              className="w-full bg-primary hover:bg-primary-container text-white py-3 font-sans text-xs font-semibold uppercase tracking-widest rounded-lg transition-colors cursor-pointer"
            >
              Apply Recommendations
            </button>
          </motion.div>
        </div>
      )}

      {/* Curated Collection Modal overlay */}
      {showCollectionModal && (
        <div className="fixed inset-0 bg-[#0c0a1a]/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#1a112a]/95 backdrop-blur-2xl rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-white/15 max-h-[85vh] overflow-y-auto text-white"
          >
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-outline-variant/20">
              <h3 className="font-serif text-xl font-bold text-primary">Essential Classics</h3>
              <button
                onClick={() => setShowCollectionModal(false)}
                className="p-1 rounded-full text-secondary hover:text-primary hover:bg-surface-container"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="font-sans text-xs text-secondary leading-relaxed mb-5">
              These 50 foundational classics have carved deep marks inside global cultural memory. Click on any book below to view details:
            </p>

            <div className="space-y-3 mb-6">
              {essentialCollection.map((book) => (
                <div
                  key={book.id}
                  onClick={() => {
                    setShowCollectionModal(false);
                    onBookClick(book.id);
                  }}
                  className="flex gap-4 p-2 cursor-pointer rounded-lg hover:bg-surface-container transition-colors items-center border border-outline-variant/10"
                >
                  <div className="w-10 h-14 bg-surface-container-high rounded overflow-hidden flex-shrink-0 book-card-inner-glow">
                    <img className="w-full h-full object-cover" alt={book.title} src={book.coverUrl} />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-primary leading-tight">
                      {book.title}
                    </h4>
                    <p className="font-sans text-[11px] text-secondary mt-0.5">
                      by {book.author}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowCollectionModal(false)}
              className="w-full bg-primary hover:bg-primary-container text-white py-3 font-sans text-xs font-semibold uppercase tracking-widest rounded-lg transition-colors cursor-pointer"
            >
              Continue Browsing
            </button>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
