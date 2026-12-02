'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Play, Clock, Loader2 } from 'lucide-react';

interface Video {
  id: string;
  title: string;
  description: string;
  date: string;
  thumbnail: string;
  link: string;
}

export default function RecentUploads() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/youtube')
      .then((res) => res.json())
      .then((data) => {
        if (data.videos) {
          setVideos(data.videos.slice(0, 4));
        } else {
          setError(true);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load videos:', err);
        setError(true);
        setLoading(false);
      });
  }, []);

  return (
    <section className="w-full bg-[#010101] py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#c9a747]/30 bg-[#c9a747]/10 px-3.5 py-1 text-xs font-semibold text-[#c9a747]">
              <Play size={12} /> Fresh Content
            </div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-4xl md:text-5xl font-normal uppercase tracking-wide text-[#f5f5f5]"
            >
              Latest Uploads
            </h2>
          </div>
          <a
            href="https://www.youtube.com/@Coachjoshofficial"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-[#c9a747] hover:text-[#efd689] transition-colors flex items-center gap-1.5"
          >
            View Channel <ExternalLink size={14} />
          </a>
        </div>

        {/* Content Grid */}
        {loading ? (
          <div className="flex h-40 items-center justify-center">
            <Loader2 className="animate-spin text-[#c9a747]" size={28} />
          </div>
        ) : error ? (
          <div className="text-center py-12 rounded-2xl border border-white/[0.12] bg-[#090909]">
            <p className="text-sm text-[#8f8f8f]">
              Unable to load videos.{' '}
              <a
                href="https://www.youtube.com/@Coachjoshofficial"
                target="_blank"
                rel="noreferrer"
                className="text-[#c9a747] hover:text-[#efd689] underline"
              >
                Visit channel &rarr;
              </a>
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {videos.map((video) => (
              <a
                key={video.id}
                href={video.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#090909] hover:border-[#c9a747]/50 hover:bg-[#0d0d0d] transition-all duration-200 cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video w-full overflow-hidden border-b border-white/[0.08] bg-[#121212] pointer-events-none">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-[#c9a747] p-2.5 rounded-full">
                      <Play size={18} className="text-[#010101] fill-[#010101]" />
                    </div>
                  </div>
                </div>

                {/* Text Info */}
                <div className="p-4 flex flex-col flex-1 justify-between pointer-events-none">
                  <div>
                    <h3 className="text-sm font-semibold leading-snug text-[#f5f5f5] line-clamp-2 mb-1.5 group-hover:text-[#c9a747] transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-xs text-[#8f8f8f] line-clamp-2 mb-3">
                      {video.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#8f8f8f]/70 pt-3 border-t border-white/[0.08]">
                    <Clock size={12} className="text-[#c9a747]" />
                    <span>{video.date}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
