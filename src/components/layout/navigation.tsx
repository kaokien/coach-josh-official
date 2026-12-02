'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useUser, UserButton } from '@clerk/nextjs';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/components/theme-provider';

// Button Component for Login (internal use)
const NavButton = ({ children, variant = 'primary', size = 'default', className, ...props }: any) => (
  <button
    className={cn(
      "group relative inline-flex items-center justify-center gap-2 rounded-full border font-bold uppercase tracking-wide transition-all duration-200",
      size === 'default' && "px-6 py-3 text-sm",
      size === 'small' && "px-5 py-2 text-xs",
      variant === 'primary' && "bg-[#c9a747] border-[#c9a747] text-[#010101] hover:bg-[#efd689]",
      variant === 'outline' && "bg-[var(--bg-card)] border-[var(--border-card)] text-[var(--text-primary)] hover:border-[#c9a747] hover:text-[var(--gold-text)]",
      className
    )}
    {...props}
  >
    <span className="relative z-10 flex items-center gap-2">{children}</span>
  </button>
);

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isSignedIn, isLoaded, user } = useUser();
  const { isLight, toggleTheme } = useTheme();

  const ThemeToggleButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
        isLight
          ? 'border-slate-200 bg-white text-[#0F172A] shadow-sm hover:border-[#c9a747]'
          : 'border-white/[0.14] bg-[#090909] text-[#f5f5f5] hover:border-[#c9a747]/60'
      }`}
    >
      {isLight ? (
        <>
          <Moon size={13} className="text-[#9a7b24]" />
          <span>Dark</span>
        </>
      ) : (
        <>
          <Sun size={13} className="text-[#c9a747]" />
          <span>Light</span>
        </>
      )}
    </button>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex flex-col leading-none">
          <motion.div
            className="flex flex-col leading-none"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <span
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl md:text-3xl font-normal uppercase tracking-wide text-[var(--text-primary)] group-hover:text-[#c9a747] transition-colors"
            >
              Coach Josh
            </span>
            <span className="mt-0.5 h-0.5 w-8 rounded-full bg-[#c9a747]" />
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          <Link href="/#programs" className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--gold-text)] transition-colors">
            Courses
          </Link>
          <Link href="/#coaching" className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--gold-text)] transition-colors">
            1-on-1 Coaching
          </Link>
          <Link href="/#community" className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--gold-text)] transition-colors">
            Community
          </Link>
          <Link href="/links" className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--gold-text)] transition-colors">
            Links
          </Link>
          <Link href="/about" className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--gold-text)] transition-colors">
            About
          </Link>

          {ThemeToggleButton}

          {/* Conditional Login/User Button */}
          {!isLoaded ? (
            <div className="w-20 h-9 rounded-full bg-[var(--bg-subtle)] animate-pulse border border-[var(--border-card)]" />
          ) : isSignedIn ? (
            <div className="flex items-center gap-4">
              <Link
                href="/blueprint"
                className="text-sm font-semibold text-[var(--gold-text)] hover:text-[#c9a747] transition-colors"
              >
                My Training
              </Link>
              <div className="border border-[#c9a747]/40 rounded-full p-0.5 bg-[var(--bg-card)]">
                <UserButton afterSignOutUrl="/" />
              </div>
            </div>
          ) : (
            <Link href="/sign-in">
              <NavButton variant="outline" size="small">
                Login
              </NavButton>
            </Link>
          )}
        </nav>

        {/* Mobile Actions: Light/Dark Toggle + Menu Button */}
        <div className="flex items-center gap-2.5 md:hidden">
          {ThemeToggleButton}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#c9a747] transition-colors"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-7"
        >
          <nav className="flex flex-col gap-5">
            <Link
              href="/#programs"
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl uppercase tracking-wide text-[var(--text-primary)] hover:text-[#c9a747]"
              onClick={() => setIsOpen(false)}
            >
              Courses
            </Link>
            <Link
              href="/#coaching"
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl uppercase tracking-wide text-[var(--text-primary)] hover:text-[#c9a747]"
              onClick={() => setIsOpen(false)}
            >
              1-on-1 Coaching
            </Link>
            <Link
              href="/#community"
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl uppercase tracking-wide text-[var(--text-primary)] hover:text-[#c9a747]"
              onClick={() => setIsOpen(false)}
            >
              Community
            </Link>
            <Link
              href="/links"
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl uppercase tracking-wide text-[var(--gold-text)]"
              onClick={() => setIsOpen(false)}
            >
              Quick Links
            </Link>
            <Link
              href="/about"
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl uppercase tracking-wide text-[var(--text-muted)]"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/ugc"
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl uppercase tracking-wide text-[var(--text-muted)]"
              onClick={() => setIsOpen(false)}
            >
              Partnerships
            </Link>

            {isSignedIn ? (
              <div className="flex flex-col gap-4 mt-3 pt-4 border-t border-[var(--border-subtle)]">
                <Link
                  href="/blueprint"
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-2xl uppercase tracking-wide text-[var(--gold-text)]"
                  onClick={() => setIsOpen(false)}
                >
                  My Training
                </Link>
                <div className="flex items-center gap-3">
                  <div className="border border-[#c9a747]/40 rounded-full p-0.5 bg-[var(--bg-page)]">
                    <UserButton afterSignOutUrl="/" />
                  </div>
                  <span className="text-sm text-[var(--text-muted)]">
                    {user?.firstName || 'Account'}
                  </span>
                </div>
              </div>
            ) : (
              <Link href="/sign-in" onClick={() => setIsOpen(false)}>
                <NavButton variant="primary" className="w-full mt-2">
                  Login / Sign Up
                </NavButton>
              </Link>
            )}
          </nav>
        </motion.div>
      )}
    </header>
  );
};

export default Navigation;
