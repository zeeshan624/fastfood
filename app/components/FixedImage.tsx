"use client";
import { useState } from "react";
import { ImageOff } from "lucide-react";

type Props = {
  src: string;
  alt: string;
  className?: string; // controls the box size (w-X h-X) from parent
  rounded?: string; // tailwind rounded class, default "rounded-sm"
};

/**
 * FixedImage ensures every product/menu/hero image displays at a uniform
 * size regardless of the original uploaded dimensions. The parent passes
 * a fixed width/height via className; this component crops/fits the image
 * inside that box using object-fit: cover, centered. Shows a fallback icon
 * if the image fails to load or src is empty.
 */
export default function FixedImage({ src, alt, className = "", rounded = "rounded-sm" }: Props) {
  const [errored, setErrored] = useState(false);
  const showFallback = !src || errored;

  return (
    <div className={`${className} ${rounded} overflow-hidden bg-[#FFF8F0] shrink-0 relative`}>
      {showFallback ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <ImageOff size={20} className="text-gray-300" />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="lazy"
          onError={() => setErrored(true)}
        />
      )}
    </div>
  );
}
