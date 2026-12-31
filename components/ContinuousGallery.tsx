'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Expand, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

type Category = 'All' | 'Classrooms' | 'Events' | 'Celebrations';

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<Category, 'All'>;
  objectPos?: string;
}

const campusPhotos: GalleryItem[] = [
  {
    id: 'classroom-1',
    src: '/gallery/item-6.webp',
    title: 'Interactive Classroom Coaching',
    caption: 'Focused bilingual problem-solving and exam guidance sessions inside our Gajwel centre.',
    category: 'Classrooms',
  },
  {
    id: 'batch-1',
    src: '/gallery/item-4.webp',
    title: 'Student Batch & Faculty',
    caption: 'Teachers’ Day gathering with our students, mentors, and Founder Prashanth.',
    category: 'Celebrations',
    objectPos: 'object-[center_20%]',
  },
  {
    id: 'flag-1',
    src: '/gallery/item-10.webp',
    title: 'National Day Flag Hoisting',
    caption: 'Students and faculty coming together on our campus terrace for the ceremony.',
    category: 'Events',
  },
  {
    id: 'gathering-1',
    src: '/gallery/item-11.webp',
    title: 'Campus Celebration & Tribute',
    caption: 'Celebrating national occasions and community values together with students.',
    category: 'Events',
  },
  {
    id: 'batch-2',
    src: '/gallery/item-1.webp',
    title: 'Full Batch Group Portrait',
    caption: 'Our uniformed batch standing together with faculty after mentoring sessions.',
    category: 'Celebrations',
    objectPos: 'object-[center_25%]',
  },
  {
    id: 'cake',
    src: '/gallery/item-2.webp',
    title: 'Teachers’ Day Celebration',
    caption: 'Warm moments appreciating our faculty mentors during the batch celebration.',
    category: 'Celebrations',
  },
  {
    id: 'classroom-2',
    src: '/gallery/item-7.webp',
    title: 'Small-Batch Mentorship',
    caption: 'Hands-on doubt clearing and counselling discussions with students.',
    category: 'Classrooms',
  },
  {
    id: 'batch-3',
    src: '/gallery/item-5.webp',
    title: 'Mentors & Achievers',
    caption: 'Team spirit and daily encouragement driving consistent exam preparation.',
    category: 'Celebrations',
    objectPos: 'object-[center_22%]',
  },
];

const categories: Category[] = ['All', 'Classrooms', 'Events', 'Celebrations'];

export default function ContinuousGallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [expanded, setExpanded] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === 'All'
      ? campusPhotos
      : campusPhotos.filter((p) => p.category === activeCategory);

  const visiblePhotos = expanded || activeCategory !== 'All' ? filtered : filtered.slice(0, 4);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
  }, [filtered.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selectedIndex, handleNext, handlePrev]);

  const selected = selectedIndex !== null ? filtered[selectedIndex] : null;

  return (
    <section id="gallery" className="py-14 sm:py-18 bg-[#f5f7ff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header matching reference style */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                Campus Life Gallery
              </h2>
            </div>
            <p className="text-sm text-slate-muted">Learn. Grow. Achieve.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedIndex(null);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-body hover:border-indigo-300'
                }`}
              >
                {cat}
              </button>
            ))}

            {activeCategory === 'All' && (
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-white border border-slate-300 hover:bg-slate-50 text-ink text-xs font-bold transition-colors ml-1"
              >
                {expanded ? 'Show Less' : 'View More Photos'}
                <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Modern 4-column Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visiblePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View photo: ${photo.title}`}
              className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-white p-1 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-purple-300 transition-all duration-300 hover:-translate-y-1 text-left"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-ink">
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`object-cover ${photo.objectPos ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091233]/85 via-transparent to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                <span className="absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/90 text-ink shadow-xs">
                  {photo.category}
                </span>
                <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow-xs">
                  <Expand aria-hidden="true" className="w-3.5 h-3.5" />
                </span>
                <p className="absolute bottom-2.5 left-3 right-3 text-xs font-bold text-white leading-snug line-clamp-1">
                  {photo.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox with Prev / Next */}
      <AnimatePresence>
        {selected && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#071124]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 overscroll-contain"
          >
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#09142B] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="absolute left-3 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-black/85 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute right-3 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-black/85 text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="relative w-full aspect-[16/10] bg-black">
                <Image
                  src={selected.src}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                  unoptimized
                />
              </div>

              <div className="p-5 sm:p-6 border-t border-white/10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold text-amber-300">{selected.category}</span>
                  <h3 className="font-display text-xl font-bold">{selected.title}</h3>
                  <p className="text-sm text-blue-100 mt-1">{selected.caption}</p>
                </div>
                <span className="text-xs font-semibold text-blue-200 tabular-nums shrink-0">
                  {selectedIndex + 1} / {filtered.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
