'use client';

import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Youtube, ExternalLink, Film } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  BeveledMediaFrame,
  RevealBlock,
  ShowcaseFrame,
} from '@/components/ui/MotionPrimitives';
import { schoolInfo } from '@/data/siteContent';

export const VideoShowcaseSection: React.FC = () => {
  const { t, isSinhala } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section className="py-20 lg:py-28 bg-canvas relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge={t.videoShowcase.badge}
          title={t.videoShowcase.headline}
          subtitle={t.videoShowcase.subhead}
          badgeColor="sky"
        />

        <RevealBlock className="max-w-4xl mx-auto">
          <BeveledMediaFrame
            showAura
            roundedClassName="rounded-4xl sm:rounded-5xl"
            innerRoundedClassName="rounded-[calc(2rem-1.5px)] sm:rounded-[calc(2.5rem-1.5px)]"
            innerClassName="bg-charcoal"
          >
            <video
              ref={videoRef}
              poster="/images/opt-preschool-activity-banner.jpg"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              className="w-full aspect-[16/9] object-cover block"
            >
              <source src="/videos/preschool-children-running.webm" type="video/webm" />
              <source src="/videos/preschool-children-running.mp4" type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 opacity-95 transition-opacity duration-300 flex flex-col justify-between p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold tracking-wide">
                  <Film className="w-3.5 h-3.5" />
                  <span>{t.videoShowcase.videoBadge}</span>
                </span>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="p-2.5 rounded-full bg-black/45 hover:bg-black/65 text-white backdrop-blur-md transition-transform duration-200 hover:scale-110 active:scale-95 min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-white text-base sm:text-lg font-heading font-bold drop-shadow-md">
                    {isSinhala ? 'සිනහවෙන් දුවපැන සෙල්ලම් කරන අපේ දරුවන්' : 'Running together with boundless joy and friendship'}
                  </p>
                  <p className="text-white/80 text-xs sm:text-sm drop-shadow">
                    {isSinhala ? 'මාකොළ ලිට්ල් ෆ්ලවර්ස් පෙර පාසල් මිදුලේදී' : 'Little Flowers Preschool Courtyard, Makola'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="p-3 sm:p-4 rounded-full bg-brand-cta hover:bg-brand-cta-hover text-white shadow-lg transition-transform duration-200 hover:scale-110 active:scale-95 shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
                </button>
              </div>
            </div>
          </BeveledMediaFrame>
        </RevealBlock>

        {/* YouTube Channel Feature Box */}
        <ShowcaseFrame
          className="mt-12 max-w-4xl mx-auto"
          innerClassName="p-6 sm:p-8"
          showDotGrid={false}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-left">
              <div className="w-14 h-14 rounded-2xl bg-red-600 flex items-center justify-center text-white shrink-0 shadow-md">
                <Youtube className="w-8 h-8" />
              </div>
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-500 mb-1">
                  <span>{t.videoShowcase.youtubeBadge}</span>
                </div>
                <h3
                  className={`font-bold text-lg sm:text-xl text-fg ${
                    isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                  }`}
                >
                  {isSinhala ? 'ළමා දින ප්‍රසංග සහ වේදිකා රංගනයන්' : 'Children’s Variety Shows & Stage Performances'}
                </h3>
                <p className="text-xs sm:text-sm text-fg-secondary font-body mt-0.5">
                  {t.videoShowcase.youtubeDesc}
                </p>
              </div>
            </div>

            <a
              href={schoolInfo.contact.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-heading font-bold text-sm shadow-md transition-all duration-200 transform hover:scale-105 active:scale-95 shrink-0 min-h-[44px]"
            >
              <span>{t.videoShowcase.visitYoutube}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </ShowcaseFrame>
      </div>
    </section>
  );
};
