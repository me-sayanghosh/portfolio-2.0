'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface ImagesBadgeProps {
  images: string[];
  onClick: () => void;
}

const FOLDER_SIZE = { width: 34, height: 26 };
const TEASER_SIZE = { width: 22, height: 16 };
const HOVER_SIZE = { width: 48, height: 32 };
const HOVER_TRANSLATE_Y = -35;
const HOVER_SPREAD = 20;
const HOVER_ROTATION = 15;

export function ImagesBadge({ images, onClick }: ImagesBadgeProps) {
  const [isHovered, setIsHovered] = useState(false);

  const displayImages = images.slice(0, 3);
  const tabWidth = FOLDER_SIZE.width * 0.375;
  const tabHeight = FOLDER_SIZE.height * 0.25;

  return (
    <div
      onClick={onClick}
      aria-label="Open gallery"
      className="relative inline-flex cursor-pointer items-center perspective-[1000px] transform-3d select-none group active:scale-95 transition-transform"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className={cn(
          "relative flex-shrink-0 transition-all duration-300 transform-gpu",
          isHovered ? "grayscale-0 opacity-100 scale-105" : "grayscale opacity-80"
        )}
        style={{
          width: FOLDER_SIZE.width,
          height: FOLDER_SIZE.height,
          transformStyle: "preserve-3d",
        }}
      >
        <div className="absolute inset-0 rounded-[4px] bg-gradient-to-b from-amber-400 to-amber-500 shadow-md">
          <div
            className="absolute left-0.5 rounded-t-[2px] bg-gradient-to-b from-amber-300 to-amber-400"
            style={{
              top: -tabHeight * 0.65,
              width: tabWidth,
              height: tabHeight,
            }}
          />
        </div>

        {displayImages.map((image, index) => {
          const totalImages = displayImages.length;

          const baseRotation =
            totalImages === 1
              ? 0
              : totalImages === 2
                ? (index - 0.5) * HOVER_ROTATION
                : (index - 1) * HOVER_ROTATION;

          const hoverY = HOVER_TRANSLATE_Y - (totalImages - 1 - index) * 3;
          const hoverX =
            totalImages === 1
              ? 0
              : totalImages === 2
                ? (index - 0.5) * HOVER_SPREAD
                : (index - 1) * HOVER_SPREAD;

          const teaseY = -4 - (totalImages - 1 - index) * 1;
          const teaseRotation =
            totalImages === 1
              ? 0
              : totalImages === 2
                ? (index - 0.5) * 3
                : (index - 1) * 3;

          return (
            <motion.div
              key={index}
              className="absolute top-0.5 left-1/2 origin-bottom overflow-hidden rounded-[3px] bg-white shadow-sm ring-1 shadow-black/10 ring-black/10"
              animate={{
                x: `calc(-50% + ${isHovered ? hoverX : 0}px)`,
                y: isHovered ? hoverY : teaseY,
                rotate: isHovered ? baseRotation : teaseRotation,
                width: isHovered ? HOVER_SIZE.width : TEASER_SIZE.width,
                height: isHovered
                  ? HOVER_SIZE.height
                  : TEASER_SIZE.height,
              }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 25,
                delay: index * 0.03,
              }}
              style={{
                zIndex: 10 + index,
              }}
            >
              <img
                src={image}
                alt={`Preview ${index + 1}`}
                className={cn(
                  "h-full w-full object-cover transition-all duration-300",
                  isHovered ? "grayscale-0" : "grayscale opacity-90"
                )}
              />
            </motion.div>
          );
        })}

        <motion.div
          className="absolute inset-x-0 bottom-0 h-[85%] origin-bottom rounded-[4px] bg-gradient-to-b from-amber-300 to-amber-400 shadow-md"
          animate={{
            rotateX: isHovered ? -45 : -25,
            scaleY: isHovered ? 0.8 : 1,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 25,
          }}
          style={{
            transformStyle: "preserve-3d",
            zIndex: 20,
          }}
        >
          <div className="absolute top-1 right-1 left-1 h-px bg-amber-200/50" />
        </motion.div>
      </motion.div>
    </div>
  );
}
