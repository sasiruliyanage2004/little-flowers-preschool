'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Maximize2, Camera } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealBlock } from '@/components/ui/MotionPrimitives';
import { galleryItems } from '@/data/galleryData';
import { Lightbox } from '@/components/ui/Lightbox';

export const GalleryPreviewSection: React.FC = () => {
  const { t, isSinhala } = useLanguage();
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const langKey = isSinhala ? 'si' : 'en';

  const previewItems = galleryItems.slice(0, 4);

  return (
    <section
      id="gallery-preview"
      className="py-20 lg:py-28 bg-canvas-alt relative overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge={t.galleryPreview.badge}
          title={t.galleryPreview.headline}
          subtitle={t.galleryPreview.subhead}
          badgeColor="pink"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {previewItems.map((item, idx) => (
            <RevealBlock key={item.id} delay={idx * 0.07}>
              <button
                type="button"
                onClick={() => setSelectedPhotoIndex(idx)}
                aria-label={`View photo: ${item.title[langKey]}`}
                className="group w-full text-left relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer bg-surface border border-brand-accent/25 hover:border-brand-accent/65 aspect-[4/5] focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent"
              >
                <Image
                  src={item.imageSrc}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-300" />

                <div className="absolute inset-x-0 bottom-0 p-5 text-white transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-bold text-base sm:text-lg text-white drop-shadow-md ${
                        isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                      }`}
                    >
                      {item.title[langKey]}
                    </h3>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-white/85 line-clamp-2 drop-shadow-sm">
                    {item.description[langKey]}
                  </p>
                </div>

                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface/95 backdrop-blur-md text-[10px] font-bold text-fg flex items-center gap-1.5 shadow-sm border border-line/60">
                  <Camera className="w-3 h-3 text-brand-cta" />
                  <span>{item.category}</span>
                </div>
              </button>
            </RevealBlock>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-brand-cta text-white font-heading font-bold text-base shadow-md hover:bg-brand-cta-hover hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px]"
          >
            <span>{t.galleryPreview.viewGallery}</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      <Lightbox
        items={previewItems}
        currentIndex={selectedPhotoIndex}
        onClose={() => setSelectedPhotoIndex(null)}
        onNext={() =>
          setSelectedPhotoIndex((prev) =>
            prev !== null ? (prev + 1) % previewItems.length : 0
          )
        }
        onPrev={() =>
          setSelectedPhotoIndex((prev) =>
            prev !== null
              ? (prev - 1 + previewItems.length) % previewItems.length
              : 0
          )
        }
      />
    </section>
  );
};
