import React, { useState } from "react";
import { Book, UserProfile } from "../types";
import { UserCheck, Star, Trash2, LogOut, ChevronRight, UserCog, Check, HelpCircle, Bell, Shield, Palette, X, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface ProfileScreenProps {
  books: Book[];
  userProfile: UserProfile;
  onBookClick: (bookId: string) => void;
  onProfileUpdate: (updated: Partial<UserProfile>) => void;
  onClearHistory: () => void;
  onToggleTheme: () => void;
  onProfileSwap: (profileType: "elara" | "kuriyan") => void;
}

export default function ProfileScreen({
  books,
  userProfile,
  onBookClick,
  onProfileUpdate,
  onClearHistory,
  onToggleTheme,
  onProfileSwap,
}: ProfileScreenProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(userProfile.name);
  const [editedBio, setEditedBio] = useState(userProfile.bio);
  const [editedTitle, setEditedTitle] = useState(userProfile.userTitle);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  const purchasedBooks = books.filter((b) => userProfile.purchases.includes(b.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onProfileUpdate({
      name: editedName,
      bio: editedBio,
      userTitle: editedTitle,
    });
    setIsEditing(false);
    triggerNotification("Profile details saved successfully.");
  };

  const triggerNotification = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => {
      setShowNotification(null);
    }, 4000);
  };

  const handleLogoutSim = () => {
    triggerNotification("Session terminated safely. Simulating visitor mode...");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pb-32 max-w-5xl mx-auto px-4 md:px-6 pt-4 animate-fade-in"
    >
      {/* Alert / Notification banner */}
      {showNotification && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 bg-primary text-white border border-white/10 px-6 py-3.5 rounded-lg shadow-2xl z-50 flex items-center gap-2.5 font-sans text-sm font-semibold tracking-wide"
        >
          <Check className="w-5 h-5 text-gold stroke-[3px]" />
          <span>{showNotification}</span>
        </motion.div>
      )}

      {/* Profile Header Block */}
      <section className="py-8 px-6 bg-surface-container-low rounded-2xl border border-outline-variant/30 flex flex-col md:flex-row items-center gap-6 text-center md:text-left relative mb-8" id="profile-block">
        {/* Profile Swap Tool */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={() => {
              onProfileSwap("elara");
              setEditedName("Elara Vance");
              setEditedBio("Curious, thoughtful, and entirely selective. Finding quiet, beautifully textured narratives that lingering after the back cover is closed.");
              setEditedTitle("Classic Literature Enthusiast");
              triggerNotification("Swapped active profile to Elara Vance");
            }}
            className={`px-3 py-1 text-[10px] font-bold uppercase rounded-md tracking-wider border cursor-pointer select-none transition-colors ${
              userProfile.name.includes("Elara")
                ? "bg-primary text-white border-primary"
                : "bg-white text-secondary border-outline-variant"
            }`}
          >
            Elara Mode
          </button>
          <button
            onClick={() => {
              onProfileSwap("kuriyan");
              setEditedName("Kuriyan");
              setEditedBio("Quietly exploring the profound depths of 19th-century prose. Currently reflecting on the interplay of morality and vanity in high society.");
              setEditedTitle("Classic Literature Scholar");
              triggerNotification("Swapped active profile to Kuriyan");
            }}
            className={`px-3 py-1 text-[10px] font-bold uppercase rounded-md tracking-wider border cursor-pointer select-none transition-colors ${
              userProfile.name.toLowerCase().includes("kuriyan")
                ? "bg-primary text-white border-primary"
                : "bg-white text-secondary border-outline-variant"
            }`}
          >
            Kuriyan Mode
          </button>
        </div>

        {/* User photo */}
        <div className="relative w-28 h-28 md:w-32 md:h-32 flex-shrink-0">
          <img
            alt={userProfile.name}
            className="w-full h-full object-cover rounded-full border-4 border-white shadow-md"
            src={userProfile.avatarUrl}
          />
          <div className="absolute bottom-1 right-1 bg-on-tertiary-container text-white p-1 rounded-full shadow border border-white">
            <UserCheck className="w-4 h-4 fill-white stroke-primary" />
          </div>
        </div>

        {/* Text descriptions */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-baseline md:gap-3 justify-center md:justify-start">
            <h2 className="font-serif text-3xl font-bold text-primary">
              {userProfile.name}
            </h2>
            <span className="inline-flex px-3 py-1 bg-surface-container-high text-on-tertiary-fixed-variant rounded-full font-sans text-xs font-semibold border border-outline-variant/50 self-center md:self-auto mt-2 md:mt-0 select-none">
              {userProfile.userTitle}
            </span>
          </div>
          <p className="mt-3.5 text-secondary text-sm md:text-base leading-relaxed max-w-xl">
            {userProfile.bio}
          </p>

          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-primary text-white px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider rounded-md transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <UserCog className="w-4 h-4" />
              <span>Edit Details</span>
            </button>
            <button
              onClick={handleLogoutSim}
              className="border border-primary text-primary px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider rounded-md transition-all hover:bg-surface-container active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Catalog Logout</span>
            </button>
          </div>
        </div>
      </section>

      {/* Editing Form Slide-down */}
      {isEditing && (
        <motion.form
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSaveProfile}
          className="bg-white/8 backdrop-blur-xl border border-white/12 p-6 rounded-2xl mb-8 shadow-xl flex flex-col gap-4 text-white"
        >
          <div className="flex justify-between items-center pb-2 border-b border-outline-variant/20">
            <h3 className="font-serif text-lg font-bold text-primary">Edit Sanctuary Identity</h3>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="p-1 text-secondary hover:text-primary rounded-full hover:bg-surface-container"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="edited-name" className="block text-xs font-sans font-bold uppercase text-secondary tracking-widest mb-1.5">
                Full Name:
              </label>
              <input
                id="edited-name"
                type="text"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                className="w-full bg-surface border border-outline-variant/60 focus:border-primary p-2.5 text-sm font-sans rounded-md outline-none"
              />
            </div>
            <div>
              <label htmlFor="edited-title" className="block text-xs font-sans font-bold uppercase text-secondary tracking-widest mb-1.5">
                Catalog Role / Title:
              </label>
              <input
                id="edited-title"
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                className="w-full bg-surface border border-outline-variant/60 focus:border-primary p-2.5 text-sm font-sans rounded-md outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="edited-bio" className="block text-xs font-sans font-bold uppercase text-secondary tracking-widest mb-1.5">
              Personal Reflection / Bio:
            </label>
            <textarea
              id="edited-bio"
              value={editedBio}
              rows={3}
              onChange={(e) => setEditedBio(e.target.value)}
              className="w-full bg-surface border border-outline-variant/60 focus:border-primary p-2.5 text-sm font-sans rounded-md outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto sm:ml-auto bg-primary text-white font-sans text-xs font-bold uppercase tracking-widest py-3 px-6 rounded-md cursor-pointer transition-colors"
          >
            Commit Identity
          </button>
        </motion.form>
      )}

      {/* My Purchases Section with horizontal scroll */}
      <section className="mb-12" id="purchases-section">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h3 className="font-serif text-2xl text-primary font-medium tracking-tight">
              My Purchases
            </h3>
            <p className="font-sans text-[10px] text-secondary uppercase tracking-widest mt-0.5 select-none">
              Sanctuary Permanent Collection
            </p>
          </div>
          <button
            onClick={() => triggerNotification("You have acquired the fullest classical portfolio.")}
            className="font-sans text-xs font-bold uppercase tracking-wider text-on-tertiary-container hover:underline hover:text-tertiary transition-all cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide custom-scrollbar snap-x">
          {purchasedBooks.map((book) => (
            <motion.div
              whileHover={{ y: -3 }}
              key={book.id}
              onClick={() => onBookClick(book.id)}
              className="flex-shrink-0 w-32 snap-start cursor-pointer group"
            >
              <div className="aspect-[2/3] bg-surface-dim rounded-lg overflow-hidden book-card-glow border border-outline-variant/20 mb-2 font-serif">
                <img
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  alt={book.title}
                  src={book.coverUrl}
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="font-sans text-xs font-bold text-primary truncate">
                {book.title}
              </p>
              <p className="font-sans text-[10px] text-secondary truncate mt-0.5">
                {book.author}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Activity Logs & Search Logs Grid */}
      <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch" id="profile-history">
        {/* Recent Activity Logs */}
        <div className="flex flex-col">
          <h3 className="font-serif text-xl md:text-2xl text-primary font-medium tracking-tight mb-4 select-none">
            Recent Activity
          </h3>
          <div className="space-y-4 flex-1">
            {userProfile.recentActivity.map((act) => (
              <div
                key={act.id}
                className="p-4 bg-surface-container-low/60 rounded-xl border border-outline-variant/20 flex gap-4 items-start"
              >
                {act.coverUrl ? (
                  <div className="w-12 h-18 bg-surface-container-high rounded overflow-hidden shadow-sm flex-shrink-0 book-card-inner-glow cursor-pointer" onClick={() => onBookClick("gatsby")}>
                    <img className="w-full h-full object-cover" alt="book cover" src={act.coverUrl} />
                  </div>
                ) : (
                  <div className="p-2.5 bg-primary-container rounded-lg text-primary flex-shrink-0 select-none">
                    <Sparkles className="w-4 h-4 text-gold stroke-[2px]" />
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-1 text-xs text-secondary mb-1">
                    {act.rating ? (
                      <>
                        <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                        <span className="font-serif font-semibold text-primary">{act.rating}</span>
                        <span className="text-secondary/70">• {act.timeLabel}</span>
                      </>
                    ) : (
                      <span>{act.timeLabel}</span>
                    )}
                  </div>
                  <h4 className="font-sans text-sm font-bold text-primary">
                    {act.bookTitle}
                  </h4>
                  <p className="font-sans text-xs text-secondary mt-1 italic">
                    {act.detail}
                  </p>
                  {act.progressPercent && (
                    <div className="w-full h-1 mt-2.5 bg-secondary-container rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold rounded-full"
                        style={{ width: `${act.progressPercent}%` }}
                      ></div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search Term logs */}
        <div className="flex flex-col">
          <h3 className="font-serif text-xl md:text-2xl text-primary font-medium tracking-tight mb-4 select-none">
            Search History
          </h3>
          <div className="bg-surface-container-low/40 border border-outline-variant/30 rounded-xl p-4 flex-grow flex flex-col justify-between">
            {userProfile.searchHistory.length === 0 ? (
              <p className="font-sans text-xs text-secondary italic py-6 text-center">
                Your search library logs are currently empty.
              </p>
            ) : (
              <div className="space-y-1">
                {userProfile.searchHistory.map((term, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2 rounded hover:bg-surface-container/60 transition-colors group cursor-pointer"
                  >
                    <span className="font-sans text-sm text-primary">{term}</span>
                    <span className="font-sans text-[11px] text-secondary/60 select-none group-hover:text-primary">
                      Search log
                    </span>
                  </div>
                ))}
              </div>
            )}
            {userProfile.searchHistory.length > 0 && (
              <button
                onClick={() => {
                  onClearHistory();
                  triggerNotification("Search history cleared.");
                }}
                className="mt-4 flex items-center gap-1.5 text-xs font-sans font-bold uppercase text-secondary hover:text-primary tracking-wider border-t border-outline-variant/30 pt-3 cursor-pointer self-start select-none"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear all history</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Account Settings Forms links */}
      <section id="support-section">
        <h3 className="font-serif text-xl text-primary font-medium tracking-tight mb-4 select-none">
          Account & Preferences
        </h3>
        <div className="bg-white rounded-xl border border-outline-variant/40 overflow-hidden shadow-sm">
          {[
            {
              id: "notifications",
              label: "Notification Configuration",
              icon: Bell,
              action: () => triggerNotification("Critical updates are now pinned to visual alerts."),
            },
            {
              id: "theme",
              label: "Toggle Sanctuary Page Lighting (Warm Mode)",
              icon: Palette,
              action: onToggleTheme,
            },
            {
              id: "help",
              label: "Help & Technical Support Logs",
              icon: HelpCircle,
              action: () => triggerNotification("Connecting with local archives... support is live!"),
            },
            {
              id: "privacy",
              label: "Data Cataloging Privacy Code",
              icon: Shield,
              action: () => triggerNotification("Local sandbox encryption holds all library variables strictly secure."),
            },
          ].map((setting) => {
            const Icon = setting.icon;
            return (
              <button
                key={setting.id}
                onClick={setting.action}
                className="w-full flex items-center justify-between p-4 hover:bg-surface-container/40 transition-colors group cursor-pointer border-b border-outline-variant/20 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-primary group-hover:scale-105 transition-transform" />
                  <span className="font-sans text-sm text-primary font-medium text-left">
                    {setting.label}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-secondary group-hover:translate-x-1 transition-transform" />
              </button>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
