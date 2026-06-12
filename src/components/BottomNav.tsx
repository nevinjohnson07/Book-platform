import React from "react";
import { Home, Search, BookMarked, User } from "lucide-react";

export type TabType = "home" | "search" | "library" | "profile";

interface BottomNavProps {
  currentTab: TabType;
  setTab: (tab: TabType) => void;
}

export default function BottomNav({ currentTab, setTab }: BottomNavProps) {
  const tabs = [
    { id: "home" as TabType, label: "Home", icon: Home },
    { id: "search" as TabType, label: "Search", icon: Search },
    { id: "library" as TabType, label: "Library", icon: BookMarked },
    { id: "profile" as TabType, label: "Profile", icon: User },
  ];

  return (
    <>
      {/* Mobile & Tablet Bottom Navigation Bar */}
      <nav id="bottom-navigation-bar" className="fixed bottom-0 left-0 w-full z-40 bg-white/12 backdrop-blur-lg border-t border-white/15 shadow-xl px-4 pb-safe pt-2 flex justify-around items-center md:hidden transition-all">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setTab(tab.id)}
              className={`flex flex-col items-center justify-center p-2 transition-all duration-300 relative cursor-pointer ${
                isActive
                  ? "bg-white/20 text-white rounded-full px-5 py-1.5 font-semibold shadow-md border border-white/10"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5px]" : "stroke-[1.8px]"}`} />
                {isActive && (
                  <span className="font-sans text-xs tracking-wide">{tab.label}</span>
                )}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Desktop Sidebar-like Floating Lateral Nav */}
      <nav id="desktop-sidebar-nav" className="hidden md:flex fixed left-6 top-1/2 -translate-y-1/2 flex-col gap-6 bg-white/12 backdrop-blur-lg p-3.5 rounded-full border border-white/15 shadow-lg z-40 transition-all hover:shadow-xl hover:bg-white/15 hover:border-white/22">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setTab(tab.id)}
              className={`p-3.5 rounded-full transition-all duration-300 relative group cursor-pointer ${
                isActive
                  ? "bg-white text-[#110e29] shadow-lg scale-105"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
              title={tab.label}
            >
              <Icon className="w-5 h-5 stroke-[2px]" />
              {/* Tooltip on hover */}
              <span className="absolute left-16 bg-white/95 text-[#110e29] text-xs px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none font-sans font-semibold tracking-wide">
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
