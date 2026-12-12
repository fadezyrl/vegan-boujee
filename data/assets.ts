export const BRAND_LOGO = "/logo/vegan.png";

export const VIDEOS = [
  "/assets/videos/video-01.mp4",
  "/assets/videos/video-02.mp4",
  "/assets/videos/video-03.mp4",
  "/assets/videos/video-04.mp4",
  "/assets/videos/video-05.mp4",
  "/assets/videos/video-06.mp4",
  "/assets/videos/video-07.mp4",
] as const;

const imagePath = (filename: string): string =>
  encodeURI(`/images/${filename}`);

const assetImagePath = (filename: string): string =>
  encodeURI(`/assets/images/${filename}`);

const clientImagePath = (filename: string): string =>
  encodeURI(`/assets/clients-data/${filename}`);

const clientVideoPath = (filename: string): string =>
  encodeURI(`/assets/clients-data/${filename}`);

export const CLIENT_VIDEOS = {
  bookingCta: clientVideoPath(
    "WhatsApp Video 2026-12-12 at 5.46.21 PM.mp4",
  ),
} as const;

export const IMAGES = {
  hairServices: imagePath("HAIR+SERVICES.webp"),
  team: imagePath("Team.webp"),
  studio: imagePath("IMG_9757.webp"),
  founderPortrait: imagePath("A910F163-BC21-4ED7-9A13-9629A3FDCBEF.webp"),
  chantelPortrait: assetImagePath("chantel-portrait.jpg"),
  sanctuaryGathering: assetImagePath("sanctuary-gathering.jpg"),
  sanctuaryCircle: assetImagePath("sanctuary-circle.jpg"),
  sanctuarySingingBowl: assetImagePath("sanctuary-singing-bowl.jpg"),
  sanctuarySingingBowlAlt: assetImagePath("sanctuary-singing-bowl-alt.jpg"),
  spaceSoundBath: assetImagePath("space-sound-bath.jpg"),
  spaceSoundBathMirror: assetImagePath("space-sound-bath-mirror.jpg"),
  beautyLashesBrows: assetImagePath("beauty-lashes-brows.jpg"),
  trainingLashBrowBeforeAfter: assetImagePath(
    "training-lash-brow-before-after.jpg",
  ),
  work: [
    imagePath("image-asset.webp"),
    imagePath("image-asset (1).webp"),
    imagePath("image-asset (2).webp"),
    imagePath("image-asset (3).webp"),
    imagePath("image-asset (4).webp"),
    imagePath("image-asset (5).webp"),
    imagePath("image-asset (6).webp"),
    imagePath("image-asset (7).webp"),
    imagePath("image-asset (8).webp"),
  ],
  clientWork: [
    clientImagePath("WhatsApp Image 2026-12-12 at 5.46.19 PM.jpeg"),
    clientImagePath("WhatsApp Image 2026-12-12 at 5.46.19 PM (1).jpeg"),
    clientImagePath("WhatsApp Image 2026-12-12 at 5.46.20 PM.jpeg"),
    clientImagePath("WhatsApp Image 2026-12-12 at 5.46.20 PM (1).jpeg"),
    clientImagePath("WhatsApp Image 2026-12-12 at 5.46.22 PM.jpeg"),
    clientImagePath("WhatsApp Image 2026-12-12 at 5.46.22 PM (1).jpeg"),
    clientImagePath("WhatsApp Image 2026-12-12 at 5.46.23 PM.jpeg"),
    clientImagePath("WhatsApp Image 2026-12-12 at 5.46.23 PM (1).jpeg"),
    clientImagePath("WhatsApp Image 2026-12-12 at 5.46.24 PM.jpeg"),
  ],
} as const;

export type VideoSrc =
  | (typeof VIDEOS)[number]
  | (typeof CLIENT_VIDEOS)[keyof typeof CLIENT_VIDEOS];
export type ImageSrc =
  | typeof IMAGES.hairServices
  | typeof IMAGES.team
  | typeof IMAGES.studio
  | typeof IMAGES.founderPortrait
  | typeof IMAGES.chantelPortrait
  | typeof IMAGES.sanctuaryGathering
  | typeof IMAGES.sanctuaryCircle
  | typeof IMAGES.sanctuarySingingBowl
  | typeof IMAGES.sanctuarySingingBowlAlt
  | typeof IMAGES.spaceSoundBath
  | typeof IMAGES.spaceSoundBathMirror
  | typeof IMAGES.beautyLashesBrows
  | typeof IMAGES.trainingLashBrowBeforeAfter
  | (typeof IMAGES.work)[number]
  | (typeof IMAGES.clientWork)[number];

export type MediaSrc = VideoSrc | ImageSrc;

export const isVideoSrc = (src: MediaSrc): src is VideoSrc =>
  src.endsWith(".mp4");

export const ASSETS = {
  hero: IMAGES.hairServices,
  heroImage: IMAGES.studio,
  studio: IMAGES.studio,
  founder: IMAGES.team,
  team: IMAGES.team,
  founderPortrait: IMAGES.founderPortrait,
  chantelPortrait: IMAGES.chantelPortrait,
  sanctuaryGathering: IMAGES.sanctuaryGathering,
  sanctuaryCircle: IMAGES.sanctuaryCircle,
  sanctuarySingingBowl: IMAGES.sanctuarySingingBowl,
  sanctuarySingingBowlAlt: IMAGES.sanctuarySingingBowlAlt,
  spaceSoundBath: IMAGES.spaceSoundBath,
  spaceSoundBathMirror: IMAGES.spaceSoundBathMirror,
  beautyLashesBrows: IMAGES.beautyLashesBrows,
  trainingLashBrowBeforeAfter: IMAGES.trainingLashBrowBeforeAfter,
  philosophy: IMAGES.chantelPortrait,
  clientMoments: IMAGES.work[1],
  transformations: [
    IMAGES.work[0],
    IMAGES.work[1],
    IMAGES.work[2],
    IMAGES.work[3],
    IMAGES.work[4],
  ],
  gallery: [
    IMAGES.work[0],
    IMAGES.work[1],
    IMAGES.work[2],
    IMAGES.work[3],
    IMAGES.work[4],
    IMAGES.work[5],
    IMAGES.work[6],
    IMAGES.work[7],
    IMAGES.work[8],
  ],
  clientWork: IMAGES.clientWork,
  hairServices: IMAGES.hairServices,
  booking: CLIENT_VIDEOS.bookingCta,
  videos: {
    hero: VIDEOS[0],
    founder: VIDEOS[1],
    booking: CLIENT_VIDEOS.bookingCta,
    transformations: [VIDEOS[2], VIDEOS[3], VIDEOS[4], VIDEOS[5], VIDEOS[6]] as const,
  },
} as const;

export const getVideo = (index: number): VideoSrc =>
  VIDEOS[index % VIDEOS.length];

export const getWorkImage = (index: number): ImageSrc =>
  IMAGES.work[index % IMAGES.work.length];
