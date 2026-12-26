/**
 * Konfigurasi terpusat Nukil Media.
 * Ubah domain, email, atau URL sosial media cukup di file ini.
 */

export const SITE = {
  name: "Nukil Media",
  shortName: "NUKIL",
  domain: "nukil.my.id",
  url: "https://nukil.my.id",
  email: "halo@nukil.my.id",
  tagline: "Menukil Momen Terbaik dari Kreator Indonesia",
  description:
    "Jaringan media digital short-form Indonesia yang mengkurasi momen terbaik podcast, gaming, dan hiburan kreator ke YouTube Shorts, TikTok, Instagram Reels, dan Facebook Reels.",
  locale: "id_ID",
  lang: "id",
  updatedAt: "25 Desember 2026",
  updatedAtEn: "December 25, 2026",
} as const;

export type PlatformKey = "youtube" | "tiktok" | "instagram" | "facebook";

export interface ChannelLink {
  platform: PlatformKey;
  label: string;
  handle: string;
  url: string;
}

export interface Channel {
  id: string;
  name: string;
  niche: string;
  handle: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  accentText: string;
  avatarKey: "podcast" | "gaming";
  description: string;
  scheduleHint: string;
  links: ChannelLink[];
}

export const CHANNELS: Channel[] = [
  {
    id: "podcast",
    name: "Nukil Podcast",
    niche: "Podcast & Talkshow",
    handle: "@nukilpodcast",
    accent: "#FF8A00",
    accentSoft: "rgba(255, 138, 0, 0.12)",
    accentBorder: "rgba(255, 138, 0, 0.45)",
    accentText: "#FFA940",
    avatarKey: "podcast",
    description:
      "Klip obrolan tajam, insight bisnis, komedi, dan cerita inspiratif dari podcast terbaik Indonesia.",
    scheduleHint: "Shorts & Reels harian",
    links: [
      {
        platform: "youtube",
        label: "YouTube Shorts",
        handle: "@nukilpodcast",
        url: "https://www.youtube.com/@nukilpodcast",
      },
      {
        platform: "tiktok",
        label: "TikTok",
        handle: "@nukilpodcast",
        url: "https://www.tiktok.com/@nukilpodcast",
      },
      {
        platform: "instagram",
        label: "Instagram Reels",
        handle: "@nukilpodcast",
        url: "https://www.instagram.com/nukilpodcast",
      },
      {
        platform: "facebook",
        label: "Facebook Reels",
        handle: "@nukilpodcast",
        url: "https://www.facebook.com/nukilpodcast/",
      },
    ],
  },
  {
    id: "gaming",
    name: "Nukil Gaming",
    niche: "Gaming & Streamer",
    handle: "@nukilgaming",
    accent: "#08E8F8",
    accentSoft: "rgba(8, 232, 248, 0.11)",
    accentBorder: "rgba(8, 232, 248, 0.42)",
    accentText: "#3EEFFF",
    avatarKey: "gaming",
    description:
      "Momen clutch, reaksi pecah, jumpscare, dan highlight paling seru dari streamer gaming Indonesia.",
    scheduleHint: "Highlight & reaksi harian",
    links: [
      {
        platform: "youtube",
        label: "YouTube Shorts",
        handle: "@nukilgaming",
        url: "https://www.youtube.com/@nukilgaming",
      },
      {
        platform: "tiktok",
        label: "TikTok",
        handle: "@nukilgaming",
        url: "https://www.tiktok.com/@nukilgaming",
      },
      {
        platform: "instagram",
        label: "Instagram Reels",
        handle: "@nukilgaming",
        url: "https://www.instagram.com/nukilgaming",
      },
      {
        platform: "facebook",
        label: "Facebook Reels",
        handle: "@nukilgaming",
        url: "https://www.facebook.com/nukilgaming/",
      },
    ],
  },
];

export const ALL_SOCIAL_URLS: string[] = CHANNELS.flatMap((c) =>
  c.links.map((l) => l.url)
);
