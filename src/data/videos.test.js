import { projects } from "./projects";
import { videoOf, videos } from "./videos";

test("every video belongs to a project, once, with a file and a length", () => {
  const ids = projects.map((p) => p.id);
  const all = Object.values(videos);
  expect(Object.keys(videos).filter((id) => !ids.includes(id))).toEqual([]);
  expect(all.filter((v) => !/^[\w-]+$/.test(v.file) || !(v.seconds > 10 && v.seconds < 180))).toEqual([]);
  expect(all.filter((v) => v.youtube !== undefined && !/^[\w-]{11}$/.test(v.youtube))).toEqual([]);
  expect(new Set(all.map((v) => v.file)).size).toBe(all.length);
});

test("a video on YouTube gives its address, and one that is not there yet its file", () => {
  const list = { shield: { file: "shield", youtube: "abcdefghijk", seconds: 47 }, lyon: { file: "lyon", seconds: 59 } };
  expect(videoOf("shield", list)).toMatchObject({
    youtube: "abcdefghijk",
    href: "https://www.youtube.com/shorts/abcdefghijk",
    label: { fr: "Voir la vidéo YouTube (47 s, en anglais)", en: "Watch the YouTube video (47 s)" },
  });
  expect(videoOf("lyon", list)).toMatchObject({ youtube: null, href: null, file: expect.stringMatching(/\/lyon\.mp4$/) });
  expect(videoOf("ais", list)).toBeNull();
  expect(videoOf(undefined, list)).toBeNull();
});
