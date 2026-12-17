"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Play, X, ChevronLeft, ChevronRight, Film, Camera, Expand } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface MediaItem {
  id: string;
  type: "video" | "image";
  src: string;
  fallbackSrc?: string;
  poster?: string;
  alt: string;
  caption: string;
  featured?: boolean;
}

const ESTATE_MEDIA: MediaItem[] = [
  // 3 Estate Films (Cloudinary auto-transcoded MP4 + original fallback + auto poster)
  {
    id: "film-1",
    type: "video",
    src: "https://res.cloudinary.com/depeqzb6z/video/upload/f_auto,q_auto/v1797448658/d052047b-dd44-4b50-8ae6-af6a0523b062_raieok.mp4",
    fallbackSrc:
      "https://res.cloudinary.com/depeqzb6z/video/upload/v1797448658/d052047b-dd44-4b50-8ae6-af6a0523b062_raieok.mp4",
    poster:
      "https://res.cloudinary.com/depeqzb6z/video/upload/so_auto,f_auto,q_auto/v1797448658/d052047b-dd44-4b50-8ae6-af6a0523b062_raieok.jpg",
    alt: "Tenuta di Querceto estate film — olive grove and Tuscan hillside",
    caption: "Estate Film I · Tenuta di Querceto",
  },
  {
    id: "film-2",
    type: "video",
    src: "https://res.cloudinary.com/depeqzb6z/video/upload/f_auto,q_auto/v1797448658/b765e60b-b2ee-4655-a69e-e32d4bfd3d28_zawikq.mp4",
    fallbackSrc:
      "https://res.cloudinary.com/depeqzb6z/video/upload/v1797448658/b765e60b-b2ee-4655-a69e-e32d4bfd3d28_zawikq.mov",
    poster:
      "https://res.cloudinary.com/depeqzb6z/video/upload/so_auto,f_auto,q_auto/v1797448658/b765e60b-b2ee-4655-a69e-e32d4bfd3d28_zawikq.jpg",
    alt: "Tenuta di Querceto estate film — San Godenzo landscape",
    caption: "Estate Film II · San Godenzo",
  },
  {
    id: "film-3",
    type: "video",
    src: "https://res.cloudinary.com/depeqzb6z/video/upload/f_auto,q_auto/v1797448658/28f94081-67b8-416d-a318-4b329e92c5c3_ijadqx.mp4",
    fallbackSrc:
      "https://res.cloudinary.com/depeqzb6z/video/upload/v1797448658/28f94081-67b8-416d-a318-4b329e92c5c3_ijadqx.mov",
    poster:
      "https://res.cloudinary.com/depeqzb6z/video/upload/so_auto,f_auto,q_auto/v1797448658/28f94081-67b8-416d-a318-4b329e92c5c3_ijadqx.jpg",
    alt: "Tenuta di Querceto estate film — harvest and cultivation",
    caption: "Estate Film III · The Grove",
  },

  // 7 Estate Photographs
  {
    id: "photo-4",
    type: "image",
    src: "https://res.cloudinary.com/depeqzb6z/image/upload/v1797448659/b1474894-f487-4ce5-bbda-c3786c63d2ab_pn1cmy.jpg",
    alt: "Sunset panorama over the wooded hills and olive groves of Gugena, San Godenzo",
    caption: "The Hills & Valleys of Gugena",
    featured: true,
  },
  {
    id: "photo-1",
    type: "image",
    src: "https://res.cloudinary.com/depeqzb6z/image/upload/v1797448660/afc5a61e-76d4-46d2-ac9e-0f20e5b7383f_qvqgfd.jpg",
    alt: "Freshly hand-harvested green and purple Tuscan olives in harvest crates",
    caption: "Freshly Harvested Olives",
  },
  {
    id: "photo-6",
    type: "image",
    src: "https://res.cloudinary.com/depeqzb6z/image/upload/v1797448658/b0239603-a093-46f0-ab5e-50062a6be813_rfs1m2.jpg",
    alt: "Hand-combing olives from freshly cut branches onto harvest nets",
    caption: "Hand-Combing the Harvest",
  },
  {
    id: "photo-7",
    type: "image",
    src: "https://res.cloudinary.com/depeqzb6z/image/upload/v1797448657/3cf79eff-525e-4593-8f7b-ecf5dfdf985a_c0oucu.jpg",
    alt: "Vibrant emerald-green 2026 extra virgin olive oil flowing straight from the cold-extraction mill",
    caption: "Fresh Cold-Extracted 2026 Oil",
  },
  {
    id: "photo-5",
    type: "image",
    src: "https://res.cloudinary.com/depeqzb6z/image/upload/v1797448658/61ad4008-dae4-4aab-9b11-24dec9b7d144_n3abat.jpg",
    alt: "Ancient multi-trunk olive tree backlit by Tuscan golden hour sunset",
    caption: "Sunset Through the Olive Grove",
  },
  {
    id: "photo-2",
    type: "image",
    src: "https://res.cloudinary.com/depeqzb6z/image/upload/v1797448660/3190714f-8ba9-4163-84e3-10dee138130c_a3iw4e.jpg",
    alt: "Harvesting high in the historic olive trees with nets spread across the hillside",
    caption: "Hand-Harvesting the Historic Grove",
  },
  {
    id: "photo-3",
    type: "image",
    src: "https://res.cloudinary.com/depeqzb6z/image/upload/v1797448659/63560f77-380f-4631-814b-637f37d2eed6_zjz5it.jpg",
    alt: "Golden hour light across the olive groves and Florentine hills of San Godenzo",
    caption: "Golden Hour · San Godenzo",
  },
];

type FilterTab = "all" | "video" | "image";

export function EstateMediaGallery() {
  const [filter, setFilter] = useState<FilterTab>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    filter === "all"
      ? ESTATE_MEDIA
      : ESTATE_MEDIA.filter((item) => item.type === filter);

  const films = visibleItems.filter((item) => item.type === "video");
  const photos = visibleItems.filter((item) => item.type === "image");

  const openItem = (item: MediaItem) => {
    const idx = visibleItems.findIndex((i) => i.id === item.id);
    if (idx !== -1) setActiveIndex(idx);
  };

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  return (
    <section
      id="estate-gallery"
      className="bg-parchment border-y border-gold-deep/25 py-24 text-ink sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-8 lg:px-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            theme="light"
            overline="From the Estate · Films & Photography"
            title="Life at Tenuta di Querceto"
            description="Authentic moments from our hillside groves, harvest, and restoration in San Godenzo, Tuscany."
          />

          <div
            className="inline-flex border border-gold-deep/35 bg-parchment-deep/60 p-1"
            role="tablist"
            aria-label="Filter estate media"
          >
            {(
              [
                { key: "all", label: "All", count: ESTATE_MEDIA.length },
                { key: "video", label: "Films", count: 3 },
                { key: "image", label: "Photography", count: 7 },
              ] as const
            ).map((tab) => {
              const selected = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(tab.key);
                    setActiveIndex(null);
                  }}
                  className={`cursor-pointer px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors ${
                    selected
                      ? "bg-forest text-gold-light"
                      : "text-ink-muted hover:text-forest"
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Estate Films Row */}
        {films.length > 0 && (
          <div className="mt-14">
            <div className="mb-5 flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.26em] text-gold-deep">
              <Film className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Estate Films</span>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {films.map((film) => (
                <button
                  key={film.id}
                  type="button"
                  onClick={() => openItem(film)}
                  className="group relative flex flex-col overflow-hidden border border-gold-deep/35 bg-nocturne text-left transition-all duration-300 hover:border-gold hover:shadow-[0_20px_50px_rgba(2,23,4,0.22)] cursor-pointer"
                  aria-label={`Play ${film.caption}`}
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-nocturne">
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      poster={film.poster}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    >
                      <source src={film.src} type="video/mp4" />
                      {film.fallbackSrc && <source src={film.fallbackSrc} />}
                    </video>

                    <div className="absolute inset-0 bg-gradient-to-t from-nocturne/85 via-nocturne/15 to-transparent" />

                    {/* Center Play Pill */}
                    <span className="absolute top-1/2 left-1/2 flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/75 bg-nocturne/70 text-gold-light backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-nocturne">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-4">
                      <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-light">
                        {film.caption}
                      </span>
                      <Expand className="h-3.5 w-3.5 text-ivory/75 transition-colors group-hover:text-gold-light" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Estate Photography Grid */}
        {photos.length > 0 && (
          <div className={films.length > 0 ? "mt-14" : "mt-14"}>
            <div className="mb-5 flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.26em] text-gold-deep">
              <Camera className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Estate Photography</span>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {photos.map((photo, index) => {
                // Make the first photo span 2 columns on desktop for an editorial gallery rhythm
                const isLead = index === 0;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => openItem(photo)}
                    className={`group relative overflow-hidden border border-gold-deep/30 bg-forest p-1.5 text-left transition-all duration-300 hover:border-gold hover:shadow-[0_18px_45px_rgba(2,23,4,0.18)] cursor-pointer ${
                      isLead ? "sm:col-span-2 lg:col-span-2" : ""
                    }`}
                    aria-label={`View ${photo.caption}`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-nocturne ${
                        isLead ? "aspect-[16/10] sm:h-full sm:min-h-[300px]" : "aspect-[4/3]"
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes={
                          isLead
                            ? "(max-width: 1024px) 100vw, 50vw"
                            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        }
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-nocturne/75 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3">
                        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/90 group-hover:text-gold-light">
                          {photo.caption}
                        </span>
                        <Expand className="h-3.5 w-3.5 shrink-0 text-gold-light/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-nocturne/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={closeModal}
        >
          <button
            type="button"
            onClick={closeModal}
            className="absolute top-5 right-5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center border border-gold/45 bg-nocturne/80 text-gold-light transition-colors hover:bg-gold hover:text-nocturne"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center border border-gold/40 bg-nocturne/80 text-gold-light transition-colors hover:bg-gold hover:text-nocturne sm:left-6"
            aria-label="Previous media"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center border border-gold/40 bg-nocturne/80 text-gold-light transition-colors hover:bg-gold hover:text-nocturne sm:right-6"
            aria-label="Next media"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            className="relative flex max-h-[88vh] w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.type === "video" ? (
              <video
                key={activeItem.id}
                controls
                autoPlay
                playsInline
                poster={activeItem.poster}
                className="max-h-[78vh] w-auto max-w-full border border-gold/45 bg-black shadow-2xl"
              >
                <source src={activeItem.src} type="video/mp4" />
                {activeItem.fallbackSrc && <source src={activeItem.fallbackSrc} />}
              </video>
            ) : (
              <div className="relative h-[76vh] w-full border border-gold/40 bg-nocturne shadow-2xl">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
            )}

            <div className="mt-4 flex w-full items-center justify-between text-xs text-ivory/80">
              <span className="font-medium uppercase tracking-[0.22em] text-gold-light">
                {activeItem.caption}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-ivory/55">
                {(activeIndex ?? 0) + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
