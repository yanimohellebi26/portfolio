/**
 * The short videos that present the projects, on YouTube, one per project: { [project id]: { youtube, seconds } }.
 * `youtube` is the identifier at the end of the address, `seconds` the length of the video.
 * They are spoken in English, so the French link says so. An entry is added once the video answers
 * to an anonymous visitor; a project without one shows no link.
 */
export const videos = {};

/** { href, label } of a project's video, or null. The site links to YouTube and loads nothing from it. */
export function videoOf(id, list = videos) {
  const video = list[id];
  if (!video) return null;
  return {
    href: `https://www.youtube.com/shorts/${video.youtube}`,
    label: { fr: `Vidéo (${video.seconds} s, en anglais)`, en: `Video (${video.seconds} s)` },
  };
}
