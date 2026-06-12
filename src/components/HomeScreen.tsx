import React, { useState } from "react";
import { Book, UserProfile } from "../types";
import { Search, Star, BookOpen, Compass, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

interface HomeScreenProps {
  books: Book[];
  userProfile: UserProfile;
  onBookClick: (bookId: string) => void;
  onSearchQuery: (query: string) => void;
  setTab: (tab: "home" | "search" | "library" | "profile") => void;
}

export default function HomeScreen({
  books,
  userProfile,
  onBookClick,
  onSearchQuery,
  setTab,
}: HomeScreenProps) {
  const [searchInput, setSearchInput] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearchQuery(searchInput.trim());
      setTab("search");
    }
  };

  // Find featured books from our library list
  const featuredBook =
    books.find((b) => b.id === "shadows-alchemist") || books[1];
  const trend1 = books.find((b) => b.id === "last-librarian") || books[2];
  const trend2 = books.find((b) => b.id === "echoes-silence") || books[3];

  // Recently reviewed books
  const review1 = books.find((b) => b.id === "philosophy-waking") || books[4];
  const review2 = books.find((b) => b.id === "midnight-garden") || books[5];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="pb-24 max-w-5xl mx-auto px-4 md:px-6 pt-4"
    >
      {/* Welcoming Header & Quick Search */}
      <section className="mb-12 text-center md:text-left mt-4" id="home-welcome">
        <motion.h2
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="font-serif text-3xl md:text-4xl text-primary font-semibold mb-3 tracking-tight"
        >
          Welcome back, {userProfile.name.split(" ")[0]}.
        </motion.h2>
        <p className="font-sans text-base md:text-lg text-secondary mb-8 max-w-xl leading-relaxed">
          The quiet rustle of pages awaits. What world will you lose yourself in today?
        </p>

        <form onSubmit={handleSearchSubmit} className="relative max-w-xl group">
          <span className="absolute inset-y-0 left-4 flex items-center text-white/50 group-focus-within:text-[#22d3ee] transition-colors">
            <Search className="w-5 h-5 pointer-events-none" />
          </span>
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full bg-white/5 hover:bg-white/8 focus:bg-white/10 border border-white/15 focus:border-[#22d3ee] transition-all py-3.5 pl-12 pr-24 font-sans text-base outline-none rounded-xl placeholder-white/40 text-white shadow-inner"
            placeholder="Search by title, author, or genre..."
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#22d3ee] text-[#110e29] hover:bg-cyan-300 px-4 py-2 text-xs font-bold tracking-wide uppercase rounded-lg transition-all focus:ring-1 focus:ring-offset-1 focus:ring-cyan-400 cursor-pointer active:scale-95 shadow-sm"
          >
            Search
          </button>
        </form>
      </section>

      {/* Trending Now Section */}
      <section className="mb-12" id="home-trending">
        <div className="flex justify-between items-end mb-6">
          <h3 className="font-serif text-2xl text-primary font-medium tracking-tight">
            Trending Now
          </h3>
          <button
            onClick={() => {
              onSearchQuery("");
              setTab("search");
            }}
            className="font-sans text-xs font-semibold uppercase tracking-wider text-on-tertiary-container hover:underline hover:text-tertiary transition-all cursor-pointer"
          >
            Explore all trends
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Main Featured Book Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="md:col-span-7 group cursor-pointer flex flex-col"
            onClick={() => onBookClick(featuredBook.id)}
          >
            <div className="relative overflow-hidden rounded-xl book-card-inner-glow bg-surface-container-highest aspect-[16/9] flex-1">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Shadows of the Alchemist cover"
                src={featuredBook.coverUrl}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#110e29]/95 via-[#110e29]/40 to-transparent flex flex-col justify-end p-6">
                <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-2.5 py-1 font-sans text-[11px] font-semibold rounded-full w-fit mb-3 uppercase tracking-wider shadow-sm select-none border border-tertiary-fixed-dim/20">
                  {featuredBook.keyLabel || "Historical Fiction"}
                </span>
                <h4 className="font-serif text-2xl md:text-3xl text-white mb-2 leading-tight">
                  {featuredBook.title}
                </h4>
                <p className="font-sans text-sm text-white/85 line-clamp-2 leading-relaxed max-w-lg">
                  {featuredBook.synopsis || featuredBook.description}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Secondary Trend Cards Stack */}
          <div className="md:col-span-5 flex flex-col gap-4 justify-between">
            {[trend1, trend2].map((item) => (
              <motion.div
                whileHover={{ x: 4, backgroundColor: "var(--color-surface-container-low)" }}
                key={item.id}
                onClick={() => onBookClick(item.id)}
                className="flex gap-4 group cursor-pointer bg-surface border border-outline-variant/20 p-3 rounded-xl transition-all"
              >
                <div className="w-20 h-28 flex-shrink-0 rounded-lg overflow-hidden book-card-inner-glow shadow-sm bg-surface-container-high border border-outline-variant/30">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={item.title}
                    src={item.coverUrl}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col justify-center flex-1">
                  <h5 className="font-serif text-lg text-primary font-semibold leading-snug group-hover:text-primary-container transition-colors line-clamp-1">
                    {item.title}
                  </h5>
                  <p className="font-sans text-xs text-secondary mt-1 mb-2.5">
                    {item.author}
                  </p>
                  <div className="flex items-center gap-1 text-on-tertiary-container">
                    <Star className="w-4 h-4 fill-on-tertiary-container stroke-on-tertiary-container" />
                    <span className="font-serif text-sm font-semibold mt-0.5">
                      {item.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Reviewed Section */}
      <section className="mb-12" id="home-reviewed">
        <h3 className="font-serif text-2xl text-primary font-medium tracking-tight mb-6">
          Recently Reviewed
        </h3>
        <div className="space-y-4">
          {[
            {
              book: review1,
              reviewer: "Julian Rivers",
              stars: 4,
              timeAgo: "2 hours ago",
              reviewText:
                "\"An exquisite exploration of the liminal space between dreams and reality. Rivers' prose is like fine silk—smooth, strong, and shimmering with hidden depth. I found myself lingering over every sentence, savoring the quiet wisdom contained within...\"",
              tags: ["Philosophy", "Metaphysics"],
            },
            {
              book: review2,
              reviewer: "Elena Vance",
              stars: 5,
              timeAgo: "5 hours ago",
              reviewText:
                "\"I haven't been this captivated by a mystery in years. The pacing is deliberate, allowing the tension to coil like a spring. The atmospheric descriptions of the garden are so vivid you can almost smell the jasmine in the cool night air...\"",
              tags: ["Mystery", "Atmospheric"],
            },
          ].map(({ book, reviewer, stars, timeAgo, reviewText, tags }) => (
            <motion.article
              whileHover={{ y: -2, border: "1px solid var(--color-outline)" }}
              key={book.id}
              onClick={() => onBookClick(book.id)}
              className="grid grid-cols-1 md:grid-cols-12 gap-5 p-5 bg-surface-container-low/70 rounded-xl border border-outline-variant/55 hover:shadow-sm transition-all cursor-pointer"
            >
              <div className="md:col-span-2 hidden md:block">
                <div className="w-full aspect-[2/3] rounded-sm overflow-hidden book-card-inner-glow bg-surface-container-high border border-outline-variant/30">
                  <img
                    className="w-full h-full object-cover"
                    alt={book.title}
                    src={book.coverUrl}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="md:col-span-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-3 gap-2">
                    <div>
                      <h4 className="font-serif text-lg text-primary font-semibold leading-tight mr-2 inline">
                        {book.title}
                      </h4>
                      <p className="font-sans text-xs text-secondary inline-block">
                        by {book.author}
                      </p>
                      <p className="font-sans text-xs text-secondary/75 mt-0.5">
                        Reviewed by <span className="font-medium text-secondary">{reviewer}</span> • {timeAgo}
                      </p>
                    </div>
                    {/* Stars */}
                    <div className="flex gap-0.5 text-on-tertiary-container">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < stars
                              ? "fill-on-tertiary-container stroke-on-tertiary-container"
                              : "text-outline/40"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="font-sans text-on-surface-variant text-sm leading-relaxed italic mb-4 line-clamp-3">
                    {reviewText}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 bg-primary/5 text-primary font-sans text-[10px] font-semibold uppercase rounded-full border border-primary/10 tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Pick up where you left off - Active Widget */}
      <div className="fixed bottom-24 right-6 md:right-10 z-30 pointer-events-auto">
        <motion.div
          whileHover={{ scale: 1.03 }}
          onClick={() => onBookClick("gatsby")}
          className="bg-primary hover:bg-primary-container text-white p-4 rounded-xl shadow-xl max-w-[220px] border border-white/10 hidden sm:block cursor-pointer transition-all"
        >
          <div className="flex items-center gap-1.5 mb-2.5">
            <BookOpen className="w-3.5 h-3.5 text-white/80 animate-bounce" />
            <span className="font-sans text-[10px] uppercase font-semibold text-white/75 tracking-wider">
              Pick up where you left off
            </span>
          </div>
          <h6 className="font-serif text-sm font-semibold truncate">
            The Great Gatsby
          </h6>
          <div className="w-full h-1 mt-3 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold rounded-full progress-bar-flow"
              style={{ width: "65%" }}
            ></div>
          </div>
          <p className="font-sans text-[10px] text-white/75 mt-1.5 text-right">
            65% • Chapter 5
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
