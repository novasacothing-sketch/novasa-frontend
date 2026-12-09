import { useEffect, useRef } from "react";
import { DIWALI_SALE } from "@/lib/promotions";
import { cloudinaryHeroVideoUrl, cloudinaryVideoPosterUrl } from "@/lib/cloudinary-video-poster";
import { cn } from "@/lib/utils";

type OfferBannerVideoProps = {
  src?: string;
  className?: string;
};

function tryPlay(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  video.loop = true;
  return video.play();
}

export function OfferBannerVideo({ src, className }: OfferBannerVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const raw = src?.trim() || DIWALI_SALE.bannerVideoSrc;
  const videoSrc = cloudinaryHeroVideoUrl(raw, "mobile");
  const poster = cloudinaryVideoPosterUrl(raw, 1200) || DIWALI_SALE.bannerSrc;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const resume = () => {
      void tryPlay(video).catch(() => undefined);
    };

    resume();
    document.addEventListener("touchstart", resume, { once: true, passive: true });
    document.addEventListener("pointerdown", resume, { once: true, passive: true });

    return () => {
      document.removeEventListener("touchstart", resume);
      document.removeEventListener("pointerdown", resume);
    };
  }, [videoSrc]);

  return (
    <div className={cn("relative aspect-video w-full overflow-hidden bg-primary sm:aspect-[21/9]", className)}>
      <video
        ref={ref}
        key={videoSrc}
        src={videoSrc}
        poster={poster}
        className="absolute inset-0 h-full w-full object-cover"
        muted
        defaultMuted
        playsInline
        autoPlay
        loop
        preload="auto"
        disablePictureInPicture
        aria-label="Novasa new drop promotion"
      />
    </div>
  );
}