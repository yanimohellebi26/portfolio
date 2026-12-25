import { projects } from "./projects";
import { videoOf, videos } from "./videos";

test("every video belongs to a project, once, with a YouTube identifier and a length", () => {
  const ids = projects.map((p) => p.id);
  expect(Object.keys(videos).filter((id) => !ids.includes(id))).toEqual([]);
  expect(Object.values(videos).filter((v) => !/^[\w-]{11}$/.test(v.youtube) || !(v.seconds > 10 && v.seconds < 180))).toEqual([]);
  expect(new Set(Object.values(videos).map((v) => v.youtube)).size).toBe(Object.keys(videos).length);
});

test("a video gives its address and says its length and its language", () => {
  const list = { shield: { youtube: "abcdefghijk", seconds: 47 } };
  expect(videoOf("shield", list)).toEqual({
    href: "https://www.youtube.com/shorts/abcdefghijk",
    label: { fr: "Vidéo (47 s, en anglais)", en: "Video (47 s)" },
  });
  expect(videoOf("lyon", list)).toBeNull();
  expect(videoOf(undefined, list)).toBeNull();
});
