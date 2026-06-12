import React, { useState } from "react";
import Header from "./components/Header";
import BottomNav, { TabType } from "./components/BottomNav";
import HomeScreen from "./components/HomeScreen";
import SearchScreen from "./components/SearchScreen";
import BookDetailScreen from "./components/BookDetailScreen";
import LibraryScreen from "./components/LibraryScreen";
import ProfileScreen from "./components/ProfileScreen";
import { Book, Review, UserProfile, UserActivity } from "./types";
import { INITIAL_BOOKS, DEFAULT_REVIEWS, PROFILE_ELARA, PROFILE_KURIYAN } from "./data";
import { motion } from "motion/react";

export default function App() {
  // Theme state: default to Warm/Light Mode matches physical pages
  const [isWarmMode, setIsWarmMode] = useState(true);

  // Router tab state
  const [currentTab, setTab] = useState<TabType>("home");

  // Detailed selected book
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);

  // Books data list state
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);

  // Active User profile state (mutable)
  const [userProfile, setUserProfile] = useState<UserProfile>(PROFILE_ELARA);

  // Search input context
  const [searchQuery, setSearchQuery] = useState("");

  // Map of reviews per book
  const [reviewsMap, setReviewsMap] = useState<Record<string, Review[]>>({
    gatsby: DEFAULT_REVIEWS,
    "shadows-alchemist": [
      {
        id: "alch-1",
        reviewerName: "Prague Reader",
        reviewerInitials: "PR",
        rating: 5,
        timeAgo: "1 day ago",
        content: "A absolute triumph of atmosphere! If you love deep gothic lighting and alchemist history, you will find yourself completely lost inside Mira's prose.",
        helpfulCount: 42,
        commentCount: 2,
      },
    ],
  });

  const handleToggleTheme = () => {
    setIsWarmMode(!isWarmMode);
  };

  const handleProfileSwap = (profileType: "elara" | "kuriyan") => {
    if (profileType === "elara") {
      setUserProfile(PROFILE_ELARA);
    } else {
      setUserProfile(PROFILE_KURIYAN);
    }
  };

  const handleBookClick = (bookId: string) => {
    setSelectedBookId(bookId);
  };

  const handleSearchQuerySubmitFromHome = (query: string) => {
    setSearchQuery(query);
    // Automatically add to profile's search history
    if (query && !userProfile.searchHistory.includes(query)) {
      setUserProfile((prev) => ({
        ...prev,
        searchHistory: [query, ...prev.searchHistory.slice(0, 5)],
      }));
    }
  };

  // Add book to sanctuary library purchases dynamically
  const handleAddToLibrary = (bookId: string) => {
    if (userProfile.purchases.includes(bookId)) {
      // Remove or let it stay, let's toggle / support adding to collect!
      setUserProfile((prev) => ({
        ...prev,
        purchases: prev.purchases.filter((id) => id !== bookId),
      }));
      return;
    }

    const clickedBook = books.find((b) => b.id === bookId);
    if (!clickedBook) return;

    // Build creative new activity log entry
    const newActivity: UserActivity = {
      id: `act-add-${Date.now()}`,
      type: "finished",
      bookTitle: clickedBook.title,
      detail: `Acquired for the library archive collection • ${clickedBook.author}`,
      timeLabel: "Added Just Now",
      coverUrl: clickedBook.coverUrl,
    };

    setUserProfile((prev) => ({
      ...prev,
      purchases: [bookId, ...prev.purchases],
      recentActivity: [newActivity, ...prev.recentActivity],
    }));
  };

  // Append new review dynamically to book's detail map
  const handlePublishReview = (bookId: string, rating: number, text: string) => {
    const existing = reviewsMap[bookId] || [];
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      reviewerName: userProfile.name,
      reviewerInitials: userProfile.name
        .split(" ")
        .map((n) => n[0])
        .join(""),
      rating,
      timeAgo: "Just now",
      content: text,
      helpfulCount: 0,
      commentCount: 0,
    };

    setReviewsMap((prev) => ({
      ...prev,
      [bookId]: [newReview, ...existing],
    }));

    // Update the average rating for the book in standard state!
    setBooks((prevBooks) =>
      prevBooks.map((b) => {
        if (b.id === bookId) {
          const newReviewCount = b.reviewCount + 1;
          const newAvgRating = (b.rating * b.reviewCount + rating) / newReviewCount;
          return {
            ...b,
            rating: Number(newAvgRating.toFixed(1)),
            reviewCount: newReviewCount,
          };
        }
        return b;
      })
    );

    // Append to profile recent activities
    const bookTitle = books.find((b) => b.id === bookId)?.title || "Curated Volume";
    const activity: UserActivity = {
      id: `act-${Date.now()}`,
      type: "note",
      bookTitle,
      detail: `Review published: "${text.slice(0, 48)}..." • Rating: ${rating}/5`,
      timeLabel: "Posted Just Now",
    };

    setUserProfile((prev) => ({
      ...prev,
      recentActivity: [activity, ...prev.recentActivity],
    }));
  };

  const handleClearHistory = () => {
    setUserProfile((prev) => ({
      ...prev,
      searchHistory: [],
    }));
  };

  const handleProfileUpdate = (updated: Partial<UserProfile>) => {
    setUserProfile((prev) => ({
      ...prev,
      ...updated,
    }));
  };

  // Find book details currently active
  const activeBook = selectedBookId ? books.find((b) => b.id === selectedBookId) : null;

  return (
    <div
      id="app-container"
      className="min-h-screen text-on-surface antialiased pb-20 bg-transparent"
    >
      {/* Sticky Main Header Component */}
      <Header
        onSearchClick={() => {
          setSelectedBookId(null);
          setTab("search");
        }}
      />

      {/* Main Core Render Router Switch */}
      <main id="main-content-flow" className="container mx-auto max-w-5xl px-2">
        <motion.div
          key={selectedBookId ? `detail-${selectedBookId}` : `tab-${currentTab}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {activeBook ? (
            <BookDetailScreen
              book={activeBook}
              userProfile={userProfile}
              reviews={reviewsMap[activeBook.id] || []}
              onBackClick={() => setSelectedBookId(null)}
              onAddToLibrary={handleAddToLibrary}
              onAddReview={handlePublishReview}
            />
          ) : (
            <>
              {currentTab === "home" && (
                <HomeScreen
                  books={books}
                  userProfile={userProfile}
                  onBookClick={handleBookClick}
                  onSearchQuery={handleSearchQuerySubmitFromHome}
                  setTab={setTab}
                />
              )}

              {currentTab === "search" && (
                <SearchScreen
                  books={books}
                  userProfile={userProfile}
                  searchQuery={searchQuery}
                  onSearchQueryChange={handleSearchQuerySubmitFromHome}
                  onBookClick={handleBookClick}
                  onAddToLibrary={handleAddToLibrary}
                />
              )}

              {currentTab === "library" && (
                <LibraryScreen
                  books={books}
                  userProfile={userProfile}
                  onBookClick={handleBookClick}
                />
              )}

              {currentTab === "profile" && (
                <ProfileScreen
                  books={books}
                  userProfile={userProfile}
                  onBookClick={handleBookClick}
                  onProfileUpdate={handleProfileUpdate}
                  onClearHistory={handleClearHistory}
                  onToggleTheme={handleToggleTheme}
                  onProfileSwap={handleProfileSwap}
                />
              )}
            </>
          )}
        </motion.div>
      </main>

      {/* Unified Bottom Drawer and Sidebar Navigation Component */}
      <BottomNav currentTab={currentTab} setTab={(tab) => {
        setSelectedBookId(null); // Clear selected book detail view when clicking tabs
        setTab(tab);
      }} />
    </div>
  );
}
