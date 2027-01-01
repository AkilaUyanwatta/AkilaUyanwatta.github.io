// Edit this file to change the chart and the project list.
// Dates are "YYYY-MM". Leave out "to" for something that is still going on.
export const channels = [
  { name: "Biomedical engineering degree", periods: [{ from: "2016-10", to: "2021-05" }] },
  { name: "Research", periods: [{ from: "2018-09", to: "2019-12" }] },
  { name: "Consulting", periods: [{ from: "2020-06", to: "2020-09" }] },
  { name: "Retail software", periods: [{ from: "2021-02" }] },
  { name: "Lecturing", periods: [{ from: "2022-03", to: "2023-05" }, { from: "2024-07", to: "2024-10" }] },
  { name: "Leading teams", periods: [{ from: "2023-11" }] },
];

const github = "https://github.com/AkilaUyanwatta/";
export const projects = [
  {
    name: "Spectrogram",
    text: "A practice app for singers and music learners. It sets a 10-minute daily plan, scores your singing, teaches music theory, and finds the melody in a song so you can practise it. It works offline, and your audio stays in the browser.",
    links: [
      ["Start practising", "https://akilauyanwatta.github.io/spectrogram/today.html"],
      ["Learn music theory", "https://akilauyanwatta.github.io/spectrogram/theory.html"],
      ["Open the player", "https://akilauyanwatta.github.io/spectrogram/spectro.html"],
      ["Spectrogram code", github + "spectrogram"],
    ],
  },
  {
    name: "Status monitor",
    text: "A public status page designed for free hosting. Node.js with no npm dependencies, and SQLite backed up continuously to Cloudflare R2.",
    links: [["Status monitor code", github + "status-monitor"]],
  },
  {
    name: "Portal starter",
    text: "A Claude Code skill that creates a full-stack Astro, Express and MongoDB app with sign-in, roles, an audit log and tests already in place.",
    links: [["Portal starter code", github + "portal-starter"]],
  },
  {
    name: "Reel maker",
    text: "A Claude Code skill that turns a folder of clips, or one long video, into reels, working step by step with DaVinci Resolve. It can also subtitle a finished video from its lyrics or script.",
    links: [["Reel maker code", github + "reel-creator-claude-skill"]],
  },
  {
    name: "BM-Signals",
    text: "Heart, brain and muscle signals explored in Python. The traces at the top of this page come from its muscle recording.",
    links: [["BM-Signals code", github + "BM-Signals"]],
  },
  {
    name: "Hexacopter",
    text: "A six-motor drone I built as a student. It can fly by itself, with nobody at the controls.",
    links: [],
  },
  {
    name: "Instacheck",
    text: "Shows who doesn't follow you back on Instagram. It reads your own data export in the browser, so nothing is uploaded.",
    links: [["Open Instacheck", "https://instacheck.pages.dev"], ["Instacheck code", github + "Instacheck"]],
  },
];
