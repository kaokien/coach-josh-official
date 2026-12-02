'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useUser, UserButton } from '@clerk/nextjs';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

// Button Component for Login (internal use)
const NavButton = ({ children, variant = 'primary', size = 'default', className, ...props }: any) => (
  <button
    className={cn(
      "group relative inline-flex items-center justify-center gap-2 rounded-full border font-bold uppercase tracking-wide transition-all duration-200",
      size === 'default' && "px-6 py-3 text-sm",
      size === 'small' && "px-5 py-2 text-xs",
      variant === 'primary' && "bg-[#c9a747] border-[#c9a747] text-[#010101] hover:bg-[#efd689]",
      variant === 'outline' && "bg-[#090909] border-white/[0.16] text-[#f5f5f5] hover:border-[#c9a747]/60 hover:text-[#c9a747]",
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

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/[0.1] bg-[#010101]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex flex-col leading-none">
          <motion.div
            className="flex flex-col leading-none"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <span
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl md:text-3xl font-normal uppercase tracking-wide text-[#f5f5f5] group-hover:text-[#c9a747] transition-colors"
            >
              Coach Josh
            </span>
            <span className="mt-0.5 h-0.5 w-8 rounded-full bg-[#c9a747]" />
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/#programs" className="text-sm font-medium text-[#8f8f8f] hover:text-[#c9a747] transition-colors">
            Courses
          </Link>
          <Link href="/#coaching" className="text-sm font-medium text-[#8f8f8f] hover:text-[#c9a747] transition-colors">
            1-on-1 Coaching
          </Link>
          <Link href="/#community" className="text-sm font-medium text-[#8f8f8f] hover:text-[#c9a747] transition-colors">
            Community
          </Link>
          <Link href="/links" className="text-sm font-medium text-[#8f8f8f] hover:text-[#c9a747] transition-colors">
            Links
          </Link>
          <Link href="/about" className="text-sm font-medium text-[#8f8f8f] hover:text-[#c9a747] transition-colors">
            About
          </Link>

          {/* Conditional Login/User Button */}
          {!isLoaded ? (
            <div className="w-20 h-9 rounded-full bg-white/[0.08] animate-pulse border border-white/[0.12]" />
          ) : isSignedIn ? (
            <div className="flex items-center gap-4">
              <Link
                href="/blueprint"
                className="text-sm font-semibold text-[#c9a747] hover:text-[#efd689] transition-colors"
              >
                My Training
              </Link>
              <div className="border border-[#c9a747]/40 rounded-full p-0.5 bg-[#090909]">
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

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-xl border border-white/[0.14] bg-[#090909] text-[#f5f5f5] hover:border-[#c9a747]/60 transition-colors"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-t border-white/[0.1] bg-[#090909] px-6 py-7"
        >
          <nav className="flex flex-col gap-5">
            <Link
              href="/#programs"
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl uppercase tracking-wide text-[#f5f5f5] hover:text-[#c9a747]"
              onClick={() => setIsOpen(false)}
            >
              Courses
            </Link>
            <Link
              href="/#coaching"
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl uppercase tracking-wide text-[#f5f5f5] hover:text-[#c9a747]"
              onClick={() => setIsOpen(false)}
            >
              1-on-1 Coaching
            </Link>
            <Link
              href="/#community"
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl uppercase tracking-wide text-[#f5f5f5] hover:text-[#c9a747]"
              onClick={() => setIsOpen(false)}
            >
              Community
            </Link>
            <Link
              href="/links"
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl uppercase tracking-wide text-[#c9a747]"
              onClick={() => setIsOpen(false)}
            >
              Quick Links
            </Link>
            <Link
              href="/about"
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl uppercase tracking-wide text-[#8f8f8f]"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/ugc"
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl uppercase tracking-wide text-[#8f8f8f]"
              onClick={() => setIsOpen(false)}
            >
              Partnerships
            </Link>

            {isSignedIn ? (
              <div className="flex flex-col gap-4 mt-3 pt-4 border-t border-white/[0.1]">
                <Link
                  href="/blueprint"
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-2xl uppercase tracking-wide text-[#c9a747]"
                  onClick={() => setIsOpen(false)}
                >
                  My Training
                </Link>
                <div className="flex items-center gap-3">
                  <div className="border border-[#c9a747]/40 rounded-full p-0.5 bg-[#010101]">
                    <UserButton afterSignOutUrl="/" />
                  </div>
                  <span className="text-sm text-[#8f8f8f]">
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
