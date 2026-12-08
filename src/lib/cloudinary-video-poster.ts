export type HeroVideoTier = "mobile" | "desktop";

function cloudinaryVideoUploadTransform(videoUrl: string, transform: string): string {
  if (/\/video\/upload\/[^/]+\//.test(videoUrl)) {
    return videoUrl.replace(/\/video\/upload\/[^/]+\//, `/video/upload/${transform}/`);
  }
  return videoUrl.replace("/video/upload/", `/video/upload/${transform}/`);
}

/** Hero / background clips — mobile gets a lighter file so phones can load and autoplay. */
export function cloudinaryHeroVideoUrl(videoUrl: string, tier: HeroVideoTier = "desktop"): string {
  if (!videoUrl || !/res\.cloudinary\.com/i.test(videoUrl) || !/\/video\//.test(videoUrl)) {
    return videoUrl;
  }
  const transform =
    tier === "mobile"
      ? "c_limit,w_720,h_1280,q_auto:eco,f_mp4,fl_progressive"
      : "c_limit,w_1920,q_auto:good,f_mp4,fl_progressive";
  return cloudinaryVideoUploadTransform(videoUrl, transform);
}

/** Prefer MP4 delivery for autoplay-friendly hero clips on Cloudinary. */
export function cloudinaryVideoMp4Url(videoUrl: string): string {
  return cloudinaryHeroVideoUrl(videoUrl, "desktop");
}

/** First-frame JPG from a Cloudinary-hosted hero video (cover while video loads). */
export function cloudinaryVideoPosterUrl(videoUrl: string, width = 1600): string {
  if (!videoUrl || !/res\.cloudinary\.com/i.test(videoUrl) || !/\/video\//.test(videoUrl)) {
    return "";
  }
  const transformed = videoUrl.replace(
    "/video/upload/",
    `/video/upload/so_0,f_jpg,q_auto,w_${width}/`,
  );
  return transformed.replace(/\.(mp4|mov|webm)(\?.*)?$/i, ".jpg$2");
}
