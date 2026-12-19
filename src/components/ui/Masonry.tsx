'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Masonry.css';

export interface MasonryItemData {
  id: string;
  img: string;
  title?: string;
  height: number;
}

interface MasonryGridItem<T extends MasonryItemData = MasonryItemData> {
  item: T;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface MasonryProps<T extends MasonryItemData = MasonryItemData> {
  items: T[];
  onItemClick: (item: T) => void;
}

const STAGGER = 0.05;
const HOVER_SCALE = 0.96;

const useMedia = (queries: string[], values: number[], defaultValue: number) => {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return defaultValue;
    return values[queries.findIndex((q) => matchMedia(q).matches)] ?? defaultValue;
  });

  useEffect(() => {
    const update = () => {
      setValue(values[queries.findIndex((q) => matchMedia(q).matches)] ?? defaultValue);
    };
    const mqls = queries.map((q) => matchMedia(q));
    mqls.forEach((mql) => mql.addEventListener('change', update));
    return () => mqls.forEach((mql) => mql.removeEventListener('change', update));
  }, [queries, values, defaultValue]);

  return value;
};

const useMeasure = (): [React.RefObject<HTMLDivElement | null>, { width: number; height: number }] => {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  return [ref, size];
};

function MasonryItem<T extends MasonryItemData>({
  item,
  onItemClick,
  onMouseEnter,
  onMouseLeave,
}: {
  item: T;
  onItemClick: (item: T) => void;
  onMouseEnter: (item: T) => void;
  onMouseLeave: (item: T) => void;
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      data-key={item.id}
      className="item-wrapper group"
      onClick={() => onItemClick(item)}
      onMouseEnter={() => onMouseEnter(item)}
      onMouseLeave={() => onMouseLeave(item)}
    >
      <div className="item-img relative overflow-hidden bg-neutral-900/90">
        {!isLoaded && (
          <div className="absolute inset-0 bg-neutral-800/80 animate-pulse flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-amber-500/30 border-t-amber-500 animate-spin" />
          </div>
        )}

        <img
          src={item.img}
          alt={item.title || 'Gallery item'}
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-500 ease-out ${
            isLoaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-105 blur-sm'
          }`}
        />
      </div>
    </div>
  );
}

const MASONRY_QUERIES = ['(min-width: 768px)'];
const MASONRY_VALUES = [3];

export default function Masonry<T extends MasonryItemData>({
  items,
  onItemClick,
}: MasonryProps<T>) {
  const columns = useMedia(MASONRY_QUERIES, MASONRY_VALUES, 2);
  const [containerRef, { width }] = useMeasure();

  const grid: MasonryGridItem<T>[] = useMemo(() => {
    if (!width) return [];

    const colHeights = new Array(columns).fill(0);
    const columnWidth = width / columns;

    return items.map((child) => {
      const col = colHeights.indexOf(Math.min(...colHeights));
      const x = columnWidth * col;
      const height = columnWidth * (child.height / 360);
      const y = colHeights[col];

      colHeights[col] += height;

      return { item: child, x, y, w: columnWidth, h: height };
    });
  }, [columns, items, width]);

  const maxGridHeight = useMemo(() => {
    if (!grid.length) return 600;
    return Math.max(...grid.map((i) => i.y + i.h)) + 20;
  }, [grid]);

  const hasMounted = useRef(false);

  useLayoutEffect(() => {
    if (!grid.length) return;

    grid.forEach((entry, index) => {
      const selector = `[data-key="${entry.item.id}"]`;
      const animationProps = {
        x: entry.x,
        y: entry.y,
        width: entry.w,
        height: entry.h,
      };

      if (!hasMounted.current) {
        gsap.fromTo(
          selector,
          {
            opacity: 0,
            x: entry.x,
            y: window.innerHeight + 200,
            width: entry.w,
            height: entry.h,
            filter: 'blur(10px)',
          },
          {
            opacity: 1,
            ...animationProps,
            filter: 'blur(0px)',
            duration: 0.8,
            ease: 'power3.out',
            delay: index * STAGGER,
          }
        );
      } else {
        gsap.to(selector, {
          ...animationProps,
          duration: 0.6,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
    });

    hasMounted.current = true;
  }, [grid]);

  const scaleItem = (item: T, scale: number) => {
    gsap.to(`[data-key="${item.id}"]`, { scale, duration: 0.3, ease: 'power2.out' });
  };

  return (
    <div ref={containerRef} className="list" style={{ minHeight: `${maxGridHeight}px` }}>
      {grid.map((entry) => (
        <MasonryItem
          key={entry.item.id}
          item={entry.item}
          onItemClick={onItemClick}
          onMouseEnter={(item) => scaleItem(item, HOVER_SCALE)}
          onMouseLeave={(item) => scaleItem(item, 1)}
        />
      ))}
    </div>
  );
}
