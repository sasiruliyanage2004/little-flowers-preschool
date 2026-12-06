'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Maximize2, Play, Youtube, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PageHeroBanner } from '@/components/ui/PageHeroBanner';
import {
  BeveledMediaFrame,
  RevealBlock,
  ShowcaseFrame,
} from '@/components/ui/MotionPrimitives';
import { galleryItems } from '@/data/galleryData';
import { Lightbox } from '@/components/ui/Lightbox';
import { schoolInfo } from '@/data/siteContent';

export function GalleryView() {
  const { t, isSinhala } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const g = t.galleryPage;
  const langKey = isSinhala ? 'si' : 'en';

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const filters = [
    { key: 'all', label: g.filterAll },
    { key: 'classroom', label: g.filterClassroom },
    { key: 'activities', label: g.filterActivities },
    { key: 'outdoor', label: g.filterOutdoor },
  ];

  const filteredItems =
    activeFilter === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <div className="pt-24 lg:pt-32 pb-20 bg-canvas transition-colors duration-300">
      {/* Hero Banner */}
      <PageHeroBanner badge={g.badge} title={g.heroTitle} subtitle={g.heroSubtitle}>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {filters.map((flt) => {
            const isSelected = activeFilter === flt.key;
            return (
              <button
                key={flt.key}
                type="button"
                onClick={() => setActiveFilter(flt.key)}
                className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                  isSinhala ? 'font-sinhala' : 'font-heading'
                } ${
                  isSelected
                    ? 'text-white'
                    : 'bg-surface/90 text-fg hover:bg-surface-elevated border border-line'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'gallery-filter-pill'}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-brand-cta shadow-md"
                  />
                )}
                <span className="relative z-10">{flt.label}</span>
              </button>
            );
          })}
        </div>
      </PageHeroBanner>

      {/* Main Gallery Grid */}
      <section className="py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, idx) => (
              <RevealBlock key={item.id} delay={(idx % 6) * 0.05}>
                <button
                  type="button"
                  onClick={() => setSelectedPhotoIndex(idx)}
                  aria-label={`View photo: ${item.title[langKey]}`}
                  className="group w-full text-left relative rounded-4xl p-[1.5px] bg-gradient-to-br from-[#E5C174]/70 via-line to-[#D6A84B]/45 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer aspect-[4/3] focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent"
                >
                  <span className="block relative w-full h-full rounded-[calc(2rem-1.5px)] overflow-hidden bg-surface">
                    <Image
                      src={item.imageSrc}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <span className="block absolute inset-x-0 bottom-0 p-6 text-white transform translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="flex items-center justify-between mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-yellow-sunshine text-charcoal text-[10px] font-bold uppercase tracking-wider">
                          {item.category}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                          <Maximize2 className="w-4 h-4" />
                        </span>
                      </span>
                      <span
                        className={`block font-bold text-lg text-white ${
                          isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                        }`}
                      >
                        {item.title[langKey]}
                      </span>
                      <span className="block font-body text-xs text-white/85 mt-1 line-clamp-2">
                        {item.description[langKey]}
                      </span>
                    </span>
                  </span>
                </button>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Video Gallery & Official YouTube Channel Integration */}
      <section className="py-20 bg-canvas-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={isSinhala ? 'වීඩියෝ දසුන්' : 'Video Highlights'}
            title={isSinhala ? 'අපේ දූ දරුවන්ගේ සුන්දර රංගනයන්' : 'Live Energy & Stage Performances'}
            subtitle={g.videoNotice}
            badgeColor="yellow"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
            <ShowcaseFrame innerClassName="p-0 flex flex-col justify-between" showDotGrid={false}>
              <div>
                <BeveledMediaFrame
                  roundedClassName="rounded-none"
                  innerRoundedClassName="rounded-none"
                  innerClassName="aspect-video w-full bg-charcoal"
                >
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster="/images/opt-preschool-activity-banner.jpg"
                    className="w-full h-full object-cover"
                    aria-label="Little Flowers Preschool children running and playing happily in courtyard"
                  >
                    <source src="/videos/preschool-children-running.webm" type="video/webm" />
                    <source src="/videos/preschool-children-running.mp4" type="video/mp4" />
                    Your browser does not support HTML5 video.
                  </video>
                </BeveledMediaFrame>
                <div className="p-6 sm:p-8">
                  <span className="inline-block px-3 py-1 rounded-full bg-pastel-sky text-fg text-xs font-bold uppercase tracking-wider mb-2">
                    {isSinhala ? 'මිදුලේ සෙල්ලම්' : 'Courtyard Play'}
                  </span>
                  <h3
                    className={`text-xl font-bold text-fg mb-2 ${
                      isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                    }`}
                  >
                    {isSinhala ? 'සිනහවෙන් හා සතුටින් පියවර තබන දරුවන්' : 'Children Running with Joy Across the Courtyard'}
                  </h3>
                  <p className="font-body text-fg-secondary text-sm">
                    {isSinhala
                      ? 'මාකොළ ලිට්ල් ෆ්ලවර්ස් පෙර පාසලේ සුරක්ෂිත පරිසරය තුළ දරුවන් විඳින ප්‍රබෝධවත් නිදහස.'
                      : 'Authentic preschool moments capturing happiness, freedom, and health in our sunny Makola courtyard.'}
                  </p>
                </div>
              </div>
            </ShowcaseFrame>

            <ShowcaseFrame delay={0.08} innerClassName="p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    <Youtube className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-red-500 block">
                      Official YouTube Channel
                    </span>
                    <h3 className="font-heading font-bold text-xl text-fg">
                      @littleflowerspreschool3677
                    </h3>
                  </div>
                </div>

                <p className="font-body text-fg-secondary text-base leading-relaxed mb-6">
                  {isSinhala
                    ? 'අපගේ නිල යූටියුබ් නාලිකාව ඔස්සේ දරුවන්ගේ වාර්ෂික ළමා දින ප්‍රසංග (“අපි පුංචි පුංචි තරු වගේ” වැනි සුන්දර ගීත හා නැටුම්), ගුරු උපහාර සහ සැමරුම් අවස්ථා සජීවීව නරඹන්න.'
                    : 'Explore our official preschool YouTube channel featuring children’s variety shows, cultural stage dances, nursery musical recitals, and precious festival memories.'}
                </p>

                <div className="p-4 rounded-2xl bg-pastel-pink/55 border border-line flex items-center gap-3 text-fg text-xs sm:text-sm font-medium mb-6">
                  <Play className="w-4 h-4 fill-red-600 text-red-600 shrink-0" />
                  <span>
                    {isSinhala
                      ? 'ප්‍රධාන ආචාරිණී ඉන්ද්‍රාණි වෙත්තසිංහ මියගේ ගුරු මගපෙන්වීම යටතේ ඉදිරිපත් කෙරෙන දරුවන්ගේ නිර්මාණ.'
                      : 'Preschool variety show items guided by Principal Mrs. Indrani Wettasinghe.'}
                  </span>
                </div>
              </div>

              <a
                href={schoolInfo.contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-red-600 hover:bg-red-700 text-white font-heading font-bold text-sm shadow-md transition-all transform hover:scale-[1.02] active:scale-[0.98] min-h-[48px]"
              >
                <span>{isSinhala ? 'නිල යූටියුබ් නාලිකාවට පිවිසෙන්න' : 'Visit Official YouTube Channel'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </ShowcaseFrame>
          </div>
        </div>
      </section>

      <Lightbox
        items={filteredItems}
        currentIndex={selectedPhotoIndex}
        onClose={() => setSelectedPhotoIndex(null)}
        onNext={() =>
          setSelectedPhotoIndex((prev) =>
            prev !== null ? (prev + 1) % filteredItems.length : 0
          )
        }
        onPrev={() =>
          setSelectedPhotoIndex((prev) =>
            prev !== null
              ? (prev - 1 + filteredItems.length) % filteredItems.length
              : 0
          )
        }
      />
    </div>
  );
}
