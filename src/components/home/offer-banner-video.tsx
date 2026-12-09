import { useEffect, useMemo, useRef, type RefObject } from "react";
import { HERO_VIDEO_DESKTOP_SRC, HERO_VIDEO_MOBILE_SRC } from "@/lib/cms-settings";
import { cloudinaryHeroVideoUrl, cloudinaryVideoPosterUrl } from "@/lib/cloudinary-video-poster";
import { DIWALI_SALE } from "@/lib/promotions";
import { useSiteSettings } from "@/lib/use-site-settings";
import { cn } from "@/lib/utils";

const MOBILE_MAX_WIDTH = 767;

type OfferBannerVideoProps = {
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

function pickVisibleVideo(
  mobileRef: RefObject<HTMLVideoElement | null>,
  desktopRef: RefObject<HTMLVideoElement | null>,
): HTMLVideoElement | null {
  if (window.matchMedia(`(max-width: ${MOBILE_MAX_WIDTH}px)`).matches) {
    return mobileRef.current ?? desktopRef.current;
  }
  return desktopRef.current ?? mobileRef.current;
}

/** Same Cloudinary hero clips as the top banner — mobile + desktop. */
export function OfferBannerVideo({ className }: OfferBannerVideoProps) {
  const mobileRef = useRef<HTMLVideoElement>(null);
  const desktopRef = useRef<HTMLVideoElement>(null);
  const { data: siteSettings } = useSiteSettings();

  const desktopVideo = cloudinaryHeroVideoUrl(
    siteSettings.heroVideoDesktop?.trim() || HERO_VIDEO_DESKTOP_SRC,
    "desktop",
  );
  const mobileVideo = cloudinaryHeroVideoUrl(
    siteSettings.heroVideoMobile?.trim() || HERO_VIDEO_MOBILE_SRC,
    "mobile",
  );

  const mobilePoster = useMemo(
    () => cloudinaryVideoPosterUrl(mobileVideo, 900) || DIWALI_SALE.bannerSrc,
    [mobileVideo],
  );
  const desktopPoster = useMemo(
    () => cloudinaryVideoPosterUrl(desktopVideo, 1200) || DIWALI_SALE.bannerSrc,
    [desktopVideo],
  );

  useEffect(() => {
    const videos = [mobileRef.current, desktopRef.current].filter(
      (v): v is HTMLVideoElement => v != null,
    );

    const resume = () => {
      const active = pickVisibleVideo(mobileRef, desktopRef);
      if (active) void tryPlay(active).catch(() => undefined);
    };

    for (const video of videos) void tryPlay(video).catch(() => undefined);

    document.addEventListener("touchstart", resume, { once: true, passive: true });
    document.addEventListener("pointerdown", resume, { once: true, passive: true });

    const tick = window.setInterval(resume, 800);

    return () => {
      document.removeEventListener("touchstart", resume);
      document.removeEventListener("pointerdown", resume);
      window.clearInterval(tick);
    };
  }, [mobileVideo, desktopVideo]);

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden bg-primary sm:aspect-[21/9]",
        className,
      )}
    >
      <video
        key={mobileVideo}
        ref={mobileRef}
        className="absolute inset-0 z-0 h-full w-full object-cover md:hidden"
        src={mobileVideo}
        poster={mobilePoster}
        muted
        defaultMuted
        playsInline
        autoPlay
        loop
        preload="auto"
        disablePictureInPicture
        aria-label="Novasa new drop — mobile hero film"
      />
      <video
        key={desktopVideo}
        ref={desktopRef}
        className="absolute inset-0 z-0 hidden h-full w-full object-cover md:block"
        src={desktopVideo}
        poster={desktopPoster}
        muted
        defaultMuted
        playsInline
        autoPlay
        loop
        preload="auto"
        disablePictureInPicture
        aria-label="Novasa new drop — desktop hero film"
      />
    </div>
  );
}