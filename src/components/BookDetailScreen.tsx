import React, { useState } from "react";
import { Book, Review, UserProfile } from "../types";
import { ArrowLeft, Star, MessageSquare, ThumbsUp, Plus, Check, ShoppingBag, Send } from "lucide-react";
import { motion } from "motion/react";

interface BookDetailScreenProps {
  book: Book;
  userProfile: UserProfile;
  reviews: Review[];
  onBackClick: () => void;
  onAddToLibrary: (bookId: string) => void;
  onAddReview: (bookId: string, rating: number, text: string) => void;
}

export default function BookDetailScreen({
  book,
  userProfile,
  reviews,
  onBackClick,
  onAddToLibrary,
  onAddReview,
}: BookDetailScreenProps) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  const hasPurchased = userProfile.purchases.includes(book.id);

  const handleBuyNow = () => {
    // Elegant simulation of secure purchase
    onAddToLibrary(book.id); // Add it to their library automatically
    setAlertMsg(`You have acquired "${book.title}" for your digital sanctuary!`);
    setTimeout(() => {
      setAlertMsg(null);
    }, 4000);
  };

  const handlePublishReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (userRating === 0) {
      alert("Please select a star rating first!");
      return;
    }
    if (!reviewText.trim()) {
      alert("Please write some remarks for your review!");
      return;
    }

    onAddReview(book.id, userRating, reviewText.trim());
    setReviewText("");
    setUserRating(0);
    setShowReviewForm(false);
    
    // Nice feedback notification
    setAlertMsg("Your review has been cataloged in community archives.");
    setTimeout(() => {
      setAlertMsg(null);
    }, 3500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.35 }}
      className="pb-32 max-w-5xl mx-auto px-4 md:px-6 pt-4"
    >
      {/* Top Header Row with back arrow */}
      <div className="flex items-center gap-4 mb-6 border-b border-outline-variant/20 pb-4">
        <button
          onClick={onBackClick}
          className="flex items-center justify-center p-2 rounded-full hover:bg-secondary-container/50 text-secondary hover:text-primary transition-colors active:scale-90 cursor-pointer"
          title="Back to library"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-serif font-semibold text-xs tracking-wider text-secondary uppercase">
          Back to browsing
        </span>

        {/* Global Floating alert banner */}
        {alertMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-primary text-white border border-white/10 px-6 py-3.5 rounded-lg shadow-2xl z-50 flex items-center gap-2.5 font-sans text-sm font-semibold tracking-wide"
          >
            <Check className="w-5 h-5 text-gold stroke-[3px]" />
            <span>{alertMsg}</span>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* LEFT COLUMN: Book Cover & Quick Meta Details */}
        <div className="md:col-span-4 flex flex-col gap-6">
          {/* Large cover art */}
          <div className="relative group overflow-hidden rounded-xl bg-surface-container-high border border-outline-variant/30 book-cover-glow flex items-center justify-center">
            <img
              alt={`${book.title} Cover`}
              className="w-full aspect-[2/3] object-cover transition-transform duration-500 group-hover:scale-102"
              src={book.coverUrl}
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2.5 mt-2">
            <button
              onClick={() => onAddToLibrary(book.id)}
              className={`w-full py-3 px-6 font-sans text-xs font-bold uppercase tracking-widest transition-all rounded-md flex items-center justify-center gap-2.5 cursor-pointer ${
                hasPurchased
                  ? "bg-primary-container text-primary border border-primary-container"
                  : "bg-primary hover:opacity-90 text-white"
              }`}
            >
              {hasPurchased ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{hasPurchased ? "In Library Archive" : "Add to Library"}</span>
            </button>

            <button
              onClick={handleBuyNow}
              className="w-full border border-primary text-primary hover:bg-primary-container/20 hover:text-primary py-3 px-6 font-sans text-xs font-bold uppercase tracking-widest transition-all rounded-md flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Buy Print Copy</span>
            </button>
          </div>

          {/* Metadata Card Table */}
          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/30 mt-2">
            <h3 className="font-sans text-[11px] font-bold text-secondary uppercase tracking-widest mb-4">
              Book Details
            </h3>
            <dl className="space-y-3.5 font-sans text-sm text-on-surface-variant">
              <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                <dt className="font-semibold text-primary">ISBN</dt>
                <dd className="font-mono text-xs">{book.isbn || "978-0743273565"}</dd>
              </div>
              <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                <dt className="font-semibold text-primary">Pages</dt>
                <dd>{book.pages || 180} pages</dd>
              </div>
              <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                <dt className="font-semibold text-primary">Language</dt>
                <dd>{book.language || "English"}</dd>
              </div>
              <div className="flex justify-between pb-1">
                <dt className="font-semibold text-primary">Published</dt>
                <dd>{book.published || "April 10, 1925"}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* RIGHT COLUMN: Literary Content & Community Reviews */}
        <div className="md:col-span-8 flex flex-col gap-6">
          {/* Title & Category Tags */}
          <section id="book-header-and-genre" className="border-b border-outline-variant/20 pb-6">
            <div className="flex flex-wrap gap-2.5 mb-4">
              {book.genres.map((genre) => (
                <span
                  key={genre}
                  className="px-3 py-1 bg-tertiary-container/5 text-on-tertiary-container text-xs font-semibold rounded-md border border-on-tertiary-container/10"
                >
                  {genre}
                </span>
              ))}
            </div>

            <h2 className="font-serif text-3.5xl md:text-5xl text-primary font-bold mb-2 leading-tight tracking-tight">
              {book.title}
            </h2>
            <p className="font-serif text-xl text-secondary italic mb-5">
              by {book.author}
            </p>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(book.rating)
                        ? "fill-gold stroke-gold"
                        : "text-outline/40"
                    }`}
                  />
                ))}
              </div>
              <span className="font-serif text-xl font-bold text-primary mt-0.5">
                {book.rating.toFixed(1)}
              </span>
              <span className="text-secondary font-sans text-xs tracking-wide">
                ({book.reviewCount.toLocaleString()} Community Reviews)
              </span>
            </div>
          </section>

          {/* Editorial Synopsis */}
          <section id="book-synopsis" className="prose prose-slate max-w-none">
            <h3 className="font-sans text-xs font-bold text-secondary uppercase tracking-widest mb-4 border-b-2 border-primary w-fit pb-1.5 select-none">
              Synopsis
            </h3>
            <div className="font-serif text-base md:text-lg leading-relaxed text-on-surface-variant space-y-4 whitespace-pre-line">
              {book.synopsis || "No synopsis available for this volume."}
            </div>
          </section>

          {/* Active Review Section */}
          <section id="book-reviews" className="mt-8 border-t border-outline-variant/30 pt-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-2xl text-primary font-medium tracking-tight">
                Community Reviews
              </h3>
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="bg-secondary hover:bg-primary text-white py-2.5 px-4 font-sans text-xs font-bold uppercase tracking-wider transition-colors rounded-sm flex items-center gap-2 cursor-pointer"
              >
                <span>Write a Review</span>
              </button>
            </div>

            {/* Expansible Write a Review Widget */}
            {showReviewForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                onSubmit={handlePublishReview}
                className="bg-surface-container-high/40 p-5 rounded-xl border border-outline-variant/50 mb-8 flex flex-col gap-4"
              >
                <div>
                  <label className="block font-sans text-xs font-bold text-secondary uppercase tracking-widest mb-2.5">
                    Your Rating:
                  </label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((stars) => (
                      <button
                        type="button"
                        key={stars}
                        onMouseEnter={() => setHoverRating(stars)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setUserRating(stars)}
                        className="p-1.5 hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Star
                          className={`w-8 h-8 transition-colors ${
                            stars <= (hoverRating || userRating)
                              ? "fill-gold text-gold"
                              : "text-outline/40"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="review-remarks" className="block font-sans text-xs font-bold text-secondary uppercase tracking-widest mb-2">
                    Review Remarks:
                  </label>
                  <textarea
                    id="review-remarks"
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    rows={4}
                    placeholder="Describe how this book spoke to you, its aesthetics, prose rhythm, or thematic impact..."
                    className="w-full bg-white border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-lg p-3 font-sans text-sm outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-container text-white font-sans text-xs font-bold uppercase tracking-wider py-3 px-5 rounded-lg ml-auto transition-all flex items-center gap-2 cursor-pointer active:scale-95 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publish Review</span>
                </button>
              </motion.form>
            )}

            {/* Predefined Dynamic Review Loop */}
            <div className="space-y-6">
              {reviews.length === 0 ? (
                <p className="text-secondary font-sans text-sm italic">
                  No community reviews cataloged yet. Be the first to share your reflections.
                </p>
              ) : (
                reviews.map((rev) => (
                  <div key={rev.id} className="flex flex-col gap-3 group border-b border-outline-variant/10 pb-6 last:border-b-0">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-sans text-sm font-bold shadow-sm">
                          {rev.reviewerInitials}
                        </div>
                        <div>
                          <p className="font-sans font-semibold text-primary leading-none text-sm">
                            {rev.reviewerName}
                          </p>
                          <p className="font-sans text-[11px] text-secondary/75 mt-1">
                            {rev.timeAgo}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-0.5 text-gold">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < rev.rating
                                ? "fill-gold stroke-gold"
                                : "text-outline/40"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="font-sans text-sm text-on-surface-variant leading-relaxed text-justify">
                      {rev.content}
                    </p>
                    <div className="flex gap-4 mt-1 select-none">
                      <button className="flex items-center gap-1.5 font-sans text-xs text-secondary hover:text-primary transition-colors cursor-pointer">
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{rev.helpfulCount}</span>
                      </button>
                      <button className="flex items-center gap-1.5 font-sans text-xs text-secondary hover:text-primary transition-colors cursor-pointer">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{rev.commentCount}</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
