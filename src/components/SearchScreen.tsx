import React, { useState, useMemo } from "react";
import { Book, UserProfile } from "../types";
import { Search, Star, X, ChevronDown, Check, BookmarkPlus, Plus } from "lucide-react";
import { motion } from "motion/react";

interface SearchScreenProps {
  books: Book[];
  userProfile: UserProfile;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onBookClick: (bookId: string) => void;
  onAddToLibrary: (bookId: string) => void;
}

export default function SearchScreen({
  books,
  userProfile,
  searchQuery,
  onSearchQueryChange,
  onBookClick,
  onAddToLibrary,
}: SearchScreenProps) {
  const [selectedGenre, setSelectedGenre] = useState<string | null>("Classic");
  const [minRating, setMinRating] = useState<number | null>(null);
  const [showGenreDropdown, setShowGenreDropdown] = useState(false);
  const [showRatingDropdown, setShowRatingDropdown] = useState(false);

  // Available unique genres across all books
  const allGenres = useMemo(() => {
    const genresSet = new Set<string>();
    books.forEach((b) => b.genres.forEach((g) => genresSet.add(g)));
    return Array.from(genresSet).filter((g) => g !== "Classic"); // Classic is our special active filter
  }, [books]);

  // Compute filtered search results
  const filteredResults = useMemo(() => {
    return books.filter((book) => {
      // 1. Text search
      const matchesText =
        searchQuery === "" ||
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (book.isbn && book.isbn.includes(searchQuery)) ||
        book.genres.some((g) => g.toLowerCase().includes(searchQuery.toLowerCase()));

      // 2. Genre filter
      const matchesGenre =
        !selectedGenre ||
        book.genres.some((g) => g.toLowerCase().includes(selectedGenre.toLowerCase()));

      // 3. Rating filter
      const matchesRating = !minRating || book.rating >= minRating;

      return matchesText && matchesGenre && matchesRating;
    });
  }, [books, searchQuery, selectedGenre, minRating]);

  // Related items carousel
  const relatedBooks = useMemo(() => {
    // If we're searching Fitzgerald, return other books by Fitzgerald or in classics
    return books.filter(
      (b) =>
        b.id === "tender-night" ||
        b.id === "beautiful-damned" ||
        b.id === "last-tycoon"
    );
  }, [books]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pb-32 max-w-5xl mx-auto px-4 md:px-6 pt-4"
    >
      {/* Search Input bar */}
      <section className="mb-10 max-w-2xl mx-auto mt-4" id="search-input-section">
        <div className="relative group shadow-sm rounded-lg flex items-center">
          <span className="absolute left-4 text-secondary group-focus-within:text-primary transition-colors">
            <Search className="w-5 h-5 pointer-events-none" />
          </span>
          <input
            type="text"
            className="w-full bg-white/5 hover:bg-white/8 focus:bg-white/10 border border-white/15 focus:border-[#22d3ee] transition-all py-3.5 pl-12 pr-12 font-sans text-base outline-none rounded-xl placeholder-white/45 text-white shadow-inner"
            placeholder="Search titles, authors, or ISBN..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
          />
          {searchQuery && (
            <button
              onClick={() => onSearchQueryChange("")}
              className="absolute right-4 p-1 rounded-full text-secondary hover:text-primary hover:bg-secondary-container/50 transition-all cursor-pointer"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>

      {/* Filters Section */}
      <section className="mb-8 flex flex-wrap items-center gap-2 pb-3 border-b border-outline-variant/30 relative" id="search-filters">
        <span className="font-sans text-xs font-bold uppercase tracking-wider text-secondary mr-2">
          Filters:
        </span>

        {/* Genre dropdown tag */}
        <div className="relative">
          <button
            onClick={() => {
              setShowGenreDropdown(!showGenreDropdown);
              setShowRatingDropdown(false);
            }}
            className="flex items-center gap-1 px-4 py-2 bg-secondary-container/45 hover:bg-secondary-container text-primary font-sans text-xs font-semibold rounded-full transition-colors cursor-pointer select-none"
          >
            <span>{selectedGenre && selectedGenre !== "Classic" ? selectedGenre : "Genre"}</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          {showGenreDropdown && (
            <div className="absolute left-0 mt-2 py-1.5 w-48 bg-white border border-outline-variant/40 rounded-lg shadow-xl z-50 animate-slide-up">
              <button
                onClick={() => {
                  setSelectedGenre(null);
                  setShowGenreDropdown(false);
                }}
                className="w-full text-left px-4 py-2 text-xs font-sans hover:bg-surface-container text-primary cursor-pointer"
              >
                All Genres
              </button>
              {allGenres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => {
                    setSelectedGenre(genre);
                    setShowGenreDropdown(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-sans hover:bg-surface-container text-primary cursor-pointer"
                >
                  {genre}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Rating dropdown tag */}
        <div className="relative">
          <button
            onClick={() => {
              setShowRatingDropdown(!showRatingDropdown);
              setShowGenreDropdown(false);
            }}
            className="flex items-center gap-1 px-4 py-2 bg-secondary-container/45 hover:bg-secondary-container text-primary font-sans text-xs font-semibold rounded-full transition-colors cursor-pointer select-none"
          >
            <span>{minRating ? `${minRating}+ Stars` : "Rating"}</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          {showRatingDropdown && (
            <div className="absolute left-0 mt-2 py-1.5 w-48 bg-white border border-outline-variant/40 rounded-lg shadow-xl z-50 animate-slide-up">
              <button
                onClick={() => {
                  setMinRating(null);
                  setShowRatingDropdown(false);
                }}
                className="w-full text-left px-4 py-2 text-xs font-sans hover:bg-surface-container text-primary cursor-pointer"
              >
                Any Rating
              </button>
              {[4.5, 4.0, 3.5].map((stars) => (
                <button
                  key={stars}
                  onClick={() => {
                    setMinRating(stars);
                    setShowRatingDropdown(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-sans hover:bg-surface-container text-primary cursor-pointer flex items-center gap-1.5"
                >
                  <Star className="w-3.5 h-3.5 fill-gold stroke-gold" />
                  <span>{stars}+ Stars</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Highlighted active genre tag */}
        {selectedGenre && (
          <div className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white font-sans text-xs font-semibold rounded-full shadow-sm ml-auto select-none">
            <span>{selectedGenre}</span>
            <button
              onClick={() => setSelectedGenre(null)}
              className="text-white/80 hover:text-white cursor-pointer"
              title="Remove filter"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}
      </section>

      {/* Results grid */}
      {filteredResults.length === 0 ? (
        <section className="text-center py-20 bg-surface-container-low/30 rounded-xl border border-dashed border-outline-variant/60">
          <h4 className="font-serif text-xl text-primary font-medium mb-1">
            No matching books found
          </h4>
          <p className="font-sans text-sm text-secondary">
            Try adjusting your search query or expanding your filter criteria.
          </p>
        </section>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6" id="search-results-grid">
          {filteredResults.map((book) => {
            const hasPurchased = userProfile.purchases.includes(book.id);
            return (
              <motion.div
                layout
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                key={book.id}
                className="group bg-surface-container-lowest p-4 rounded-xl book-inner-glow border border-outline-variant/30 flex gap-5 transition-shadow hover:shadow-md cursor-pointer"
                onClick={() => onBookClick(book.id)}
              >
                {/* Book cover wrapper */}
                <div className="w-28 h-40 flex-shrink-0 bg-surface-variant overflow-hidden rounded shadow-sm border border-outline-variant/20 relative">
                  <img
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    alt={book.title}
                    src={book.coverUrl}
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex flex-col justify-between py-1 flex-1">
                  <div>
                    <h3 className="font-serif text-lg md:text-xl text-primary leading-tight font-semibold mb-1 group-hover:text-primary-container transition-colors line-clamp-1">
                      {book.title}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-secondary mb-2.5">
                      {book.author}
                    </p>
                    <span className="font-sans text-[10px] font-bold text-secondary px-2 py-0.5 border border-outline-variant rounded bg-surface">
                      {book.publishedYear || "Classics"}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center gap-1 mb-3">
                      <div className="flex text-on-tertiary-container">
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
                      <span className="font-serif text-sm font-semibold text-primary ml-1.5 mt-0.5">
                        {book.rating.toFixed(1)}
                      </span>
                    </div>

                    {/* Interactive stateful button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // Avoid card click event propagation
                        onAddToLibrary(book.id);
                      }}
                      className={`w-full max-w-[130px] font-sans text-[11px] font-bold uppercase tracking-wider px-3.5 py-2.5 rounded-lg border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        hasPurchased
                          ? "bg-primary-container text-primary border-primary-container"
                          : "bg-transparent text-primary hover:bg-primary hover:text-white border-primary"
                      }`}
                    >
                      {hasPurchased ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>In Library</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Lib</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </section>
      )}

      {/* Suggestion Section */}
      <section className="mt-16 border-t border-outline-variant/30 pt-10" id="search-suggestions">
        <h2 className="font-serif text-2.5xl text-primary mb-6 font-medium tracking-tight">
          Related to your search
        </h2>
        <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide custom-scrollbar snap-x">
          {relatedBooks.map((book) => (
            <motion.div
              whileHover={{ y: -3 }}
              key={book.id}
              onClick={() => onBookClick(book.id)}
              className="flex-shrink-0 w-36 snap-start cursor-pointer group"
            >
              <div className="w-full h-52 rounded-xl bg-surface-container-high shadow-sm mb-2.5 overflow-hidden border border-outline-variant/30 book-card-inner-glow">
                <img
                  className="w-full h-full object-cover"
                  alt={book.title}
                  src={book.coverUrl}
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="font-serif text-sm text-primary font-semibold leading-tight line-clamp-1 group-hover:text-primary-container transition-colors">
                {book.title}
              </p>
              <p className="font-sans text-[11px] text-secondary mt-0.5 line-clamp-1">
                {book.author}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
