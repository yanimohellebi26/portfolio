/**
 * The short spoken videos that present the projects, one per project:
 * { [project id]: { file, seconds, youtube? } }. `file` is the light copy played in the page, and
 * `seconds` its length. `youtube` is the identifier of the same video on YouTube: it is added once
 * the video answers to an anonymous visitor, and the page then plays it from there.
 * The videos are spoken in English, so the French words say so.
 */
export const videos = {
  "hemicycle-12": { file: "hemicycle-12", seconds: 48, youtube: "QL7o5op4VnA" },
  "course-assistant-m1": { file: "rag-m1", seconds: 45, youtube: "1Pz43SXewfU" },
  aiguilleur: { file: "aiguilleur", seconds: 43 },
  "verified-cypher": { file: "verified-cypher", seconds: 47 },
  pulseroute: { file: "pulseroute", seconds: 42 },
  "point-cloud-3d": { file: "point-cloud-3d", seconds: 48 },
  "xai-graph": { file: "xai-graph", seconds: 57 },
  ais: { file: "ais", seconds: 47 },
  "topk-smoothing": { file: "topk-smoothing", seconds: 44 },
  "angry-repro": { file: "angry-repro", seconds: 52 },
  "cine-agent": { file: "cineagent", seconds: 44, youtube: "iXE-aQvDlm8" },
  hackathon: { file: "amazigh-odyssey", seconds: 42 },
  "unbiased-reviews": { file: "neutraview", seconds: 43 },
  subsense: { file: "subsense", seconds: 42 },
  "linkedin-chat": { file: "linkedin-chat", seconds: 40 },
  "book-rec": { file: "book-rec", seconds: 41 },
  cheat: { file: "cheat", seconds: 38 },
  spam: { file: "spam", seconds: 43 },
  lyon: { file: "lyon", seconds: 59, youtube: "xLT1flQoSmI" },
  nutrimind: { file: "nutrimind", seconds: 42 },
  serie: { file: "serie", seconds: 40 },
  "movie-card": { file: "movie-card", seconds: 38 },
  "welcome-to-lyon": { file: "welcome-to-lyon", seconds: 39 },
  "campus-connect": { file: "campus-connect", seconds: 41 },
  shield: { file: "shield", seconds: 47 },
  pontifex: { file: "pontifex", seconds: 41 },
  mind: { file: "the-mind", seconds: 47 },
  "monde-de-yani": { file: "monde-de-yani", seconds: 42 },
  "graph-color": { file: "graph-color", seconds: 43 },
  drol: { file: "drol", seconds: 38 },
  "poisson-gl": { file: "poisson-gl", seconds: 39 },
};

/* Where the light copies are served from. Another address can be given to a local preview. */
const FILES = process.env.REACT_APP_VIDEOS_URL || "https://yanimohellebi-videos.vercel.app";

/** { youtube, file, href, label, short } of a project's video, or null. Nothing is loaded before the visitor asks for it. */
export function videoOf(id, list = videos) {
  const video = list[id];
  if (!video) return null;
  return {
    youtube: video.youtube || null,
    file: `${FILES}/${video.file}.mp4`,
    href: video.youtube ? `https://www.youtube.com/shorts/${video.youtube}` : null,
    // The words name YouTube once the video is there.
    label: video.youtube
      ? { fr: `Voir la vidéo YouTube (${video.seconds} s, en anglais)`, en: `Watch the YouTube video (${video.seconds} s)` }
      : { fr: `Voir la vidéo (${video.seconds} s, en anglais)`, en: `Watch the video (${video.seconds} s)` },
    short: { fr: `Vidéo (${video.seconds} s)`, en: `Video (${video.seconds} s)` },
  };
}
