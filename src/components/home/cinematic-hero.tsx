import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO_VIDEO_DESKTOP_SRC, HERO_VIDEO_MOBILE_SRC } from "@/lib/cms-settings";
import { NOVASA_BUSINESS } from "@/lib/novasa-business";
import { media } from "@/lib/catalog";
import { optimizeImageUrl } from "@/lib/cloudinary-url";
import { cloudinaryHeroVideoUrl, cloudinaryVideoPosterUrl } from "@/lib/cloudinary-video-poster";
import { useSiteSettings } from "@/lib/use-site-settings";

const DESKTOP_HERO_POSTER = "/hero-fashion-film-desktop-poster.jpg";
const MOBILE_MAX_WIDTH = 767;

function readHeroViewport(): "mobile" | "desktop" {
  return window.matchMedia(`(max-width: ${MOBILE_MAX_WIDTH}px)`).matches ? "mobile" : "desktop";
}

function tryPlay(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  video.loop = true;
  return video.play();
}

function pickVisibleHeroVideo(
  mobileRef: RefObject<HTMLVideoElement | null>,
  desktopRef: RefObject<HTMLVideoElement | null>,
): HTMLVideoElement | null {
  if (window.matchMedia(`(max-width: ${MOBILE_MAX_WIDTH}px)`).matches) {
    return mobileRef.current ?? desktopRef.current;
  }
  return desktopRef.current ?? mobileRef.current;
}

export function CinematicHero() {
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const coverDismissedRef = useRef(false);
  const fallbackTriedRef = useRef<"mobile" | "desktop" | null>(null);
  const [showCover, setShowCover] = useState(true);
  const [useVideo, setUseVideo] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [viewport, setViewport] = useState<"mobile" | "desktop">(() =>
    typeof window !== "undefined" ? readHeroViewport() : "desktop",
  );
  const { data: siteSettings } = useSiteSettings();

  const desktopFallback = HERO_VIDEO_DESKTOP_SRC;
  const mobileFallback = HERO_VIDEO_MOBILE_SRC;
  const desktopVideo = cloudinaryHeroVideoUrl(
    siteSettings.heroVideoDesktop?.trim() || desktopFallback,
    "desktop",
  );
  const mobileVideo = cloudinaryHeroVideoUrl(
    siteSettings.heroVideoMobile?.trim() || mobileFallback,
    "mobile",
  );

  const mobilePoster = useMemo(() => {
    const fromCloudinary = cloudinaryVideoPosterUrl(mobileVideo, 900);
    if (fromCloudinary) return fromCloudinary;
    return optimizeImageUrl(media.heroImage, 900);
  }, [mobileVideo]);

  const desktopPoster = useMemo(() => {
    const fromCloudinary = cloudinaryVideoPosterUrl(desktopVideo, 1600);
    if (fromCloudinary) return fromCloudinary;
    return DESKTOP_HERO_POSTER;
  }, [desktopVideo]);

  const posterSrc = viewport === "mobile" ? mobilePoster : desktopPoster;

  const dismissCover = useCallback(() => {
    if (coverDismissedRef.current) return;
    coverDismissedRef.current = true;
    setShowCover(false);
  }, []);

  useEffect(() => {
    setViewport(readHeroViewport());

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPrefersReducedMotion(reduced);
    if (reduced) setUseVideo(false);

    const mq = window.matchMedia(`(max-width: ${MOBILE_MAX_WIDTH}px)`);
    const onViewportChange = () => {
      setViewport(mq.matches ? "mobile" : "desktop");
      coverDismissedRef.current = false;
      fallbackTriedRef.current = null;
      setShowCover(true);
      const video = pickVisibleHeroVideo(mobileVideoRef, desktopVideoRef);
      if (video) void tryPlay(video).catch(() => undefined);
    };
    mq.addEventListener("change", onViewportChange);
    return () => mq.removeEventListener("change", onViewportChange);
  }, []);

  const showVideo = useVideo && !prefersReducedMotion;

  useEffect(() => {
    if (!showVideo) return;

    const videos = [mobileVideoRef.current, desktopVideoRef.current].filter(
      (v): v is HTMLVideoElement => v != null,
    );

    const syncCover = (video: HTMLVideoElement) => {
      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) dismissCover();
    };

    const smoothLoop = (video: HTMLVideoElement) => {
      const { duration, currentTime } = video;
      if (!Number.isFinite(duration) || duration <= 0) return;
      if (currentTime >= duration - 0.08) video.currentTime = 0.001;
    };

    const onUserGesture = () => {
      const active = pickVisibleHeroVideo(mobileVideoRef, desktopVideoRef);
      if (active) void tryPlay(active).then(() => dismissCover()).catch(() => undefined);
    };

    const handlers: Array<{ video: HTMLVideoElement; type: string; fn: () => void }> = [];

    for (const video of videos) {
      const onPlaying = () => dismissCover();
      const onLoaded = () => syncCover(video);
      const onTime = () => {
        syncCover(video);
        smoothLoop(video);
      };
      video.addEventListener("playing", onPlaying);
      video.addEventListener("loadeddata", onLoaded);
      video.addEventListener("canplay", onLoaded);
      video.addEventListener("timeupdate", onTime);
      handlers.push(
        { video, type: "playing", fn: onPlaying },
        { video, type: "loadeddata", fn: onLoaded },
        { video, type: "canplay", fn: onLoaded },
        { video, type: "timeupdate", fn: onTime },
      );
      void tryPlay(video).catch(() => undefined);
    }

    document.addEventListener("pointerdown", onUserGesture, { once: true, passive: true });
    document.addEventListener("touchstart", onUserGesture, { once: true, passive: true });

    const tick = window.setInterval(() => {
      const active = pickVisibleHeroVideo(mobileVideoRef, desktopVideoRef);
      if (!active) return;
      if (active.paused) void tryPlay(active).catch(() => undefined);
      else dismissCover();
    }, 700);

    const coverSafety = window.setTimeout(() => {
      const active = pickVisibleHeroVideo(mobileVideoRef, desktopVideoRef);
      if (active && active.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) dismissCover();
    }, 4000);

    return () => {
      document.removeEventListener("pointerdown", onUserGesture);
      document.removeEventListener("touchstart", onUserGesture);
      for (const { video, type, fn } of handlers) {
        video.removeEventListener(type, fn);
      }
      window.clearInterval(tick);
      window.clearTimeout(coverSafety);
    };
  }, [showVideo, dismissCover, mobileVideo, desktopVideo]);

  const handleVideoError = useCallback(
    (tier: "mobile" | "desktop") => {
      const video = tier === "mobile" ? mobileVideoRef.current : desktopVideoRef.current;
      if (!video) return;

      const fallback = tier === "mobile" ? mobileFallback : desktopFallback;
      const currentSrc = tier === "mobile" ? mobileVideo : desktopVideo;

      if (fallbackTriedRef.current !== tier && !currentSrc.includes(fallback)) {
        fallbackTriedRef.current = tier;
        video.src = cloudinaryHeroVideoUrl(fallback, tier);
        void tryPlay(video).catch(() => undefined);
        return;
      }
      setUseVideo(false);
    },
    [desktopFallback, mobileFallback, mobileVideo, desktopVideo],
  );

  return (
    <section className="relative h-[100dvh] min-h-[480px] bg-primary">
      <div className="relative h-full overflow-hidden">
        {showVideo ? (
          <>
            <video
              key={mobileVideo}
              ref={mobileVideoRef}
              className="absolute inset-0 z-0 h-full w-full object-cover [transform:translateZ(0)] md:hidden"
              src={mobileVideo}
              poster={mobilePoster}
              muted
              defaultMuted
              playsInline
              autoPlay
              loop
              preload={viewport === "mobile" ? "auto" : "none"}
              disablePictureInPicture
              onPlaying={dismissCover}
              onLoadedData={dismissCover}
              onError={() => handleVideoError("mobile")}
            />
            <video
              key={desktopVideo}
              ref={desktopVideoRef}
              className="absolute inset-0 z-0 hidden h-full w-full object-cover [transform:translateZ(0)] md:block"
              src={desktopVideo}
              poster={desktopPoster}
              muted
              defaultMuted
              playsInline
              autoPlay
              loop
              preload={viewport === "desktop" ? "auto" : "none"}
              disablePictureInPicture
              onPlaying={dismissCover}
              onLoadedData={dismissCover}
              onError={() => handleVideoError("desktop")}
            />
          </>
        ) : null}

        {showCover ? (
          <picture>
            <source media={`(max-width: ${MOBILE_MAX_WIDTH}px)`} srcSet={mobilePoster} />
            <img
              src={posterSrc}
              alt=""
              width={1600}
              height={900}
              decoding="async"
              fetchPriority="high"
              aria-hidden
              className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover"
              onError={() => dismissCover()}
            />
          </picture>
        ) : null}

        <div className="absolute inset-0 z-[2] bg-hero-shade" />

        <div className="absolute inset-0 z-[3] flex items-center justify-center px-5 text-center text-primary-foreground">
          <div className="max-w-4xl">
            <p className="font-display text-5xl sm:text-7xl lg:text-8xl">NOVASA</p>
            <p className="mt-4 font-display text-2xl leading-snug sm:text-4xl">
              {NOVASA_BUSINESS.productLine}
            </p>
            <p className="mt-3 font-script text-lg tracking-[0.35em] text-accent sm:text-xl">
              {NOVASA_BUSINESS.qualityTagline.toUpperCase()}
            </p>
            <p className="mx-auto mt-5 max-w-lg text-sm tracking-[0.18em] text-primary-foreground/90 sm:text-base">
              {NOVASA_BUSINESS.audienceLabel} · {NOVASA_BUSINESS.instagramHandle} · 📍{" "}
              {NOVASA_BUSINESS.locationShort}
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 bg-accent text-accent-foreground shadow-highlight hover:bg-accent/90"
            >
              <Link to="/shop">
                SHOP THE DROP <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}