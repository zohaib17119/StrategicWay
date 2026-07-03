export enum SocialStrategyContentType {
  IMAGE = "IMAGE",
  VIDEO = "VIDEO",
  DOCUMENT = "DOCUMENT",
  UGC = "UGC",
}

export enum SocialStrategyMediaType {
  TEXT_TO_IMAGE = "TEXT_TO_IMAGE",
  TEXT_TO_VIDEO = "TEXT_TO_VIDEO",
  IMAGE_TO_VIDEO = "IMAGE_TO_VIDEO",
  UGC = "UGC",
}

export enum SocialStrategyAccounts {

  FACEBOOK = "FACEBOOK",
  INSTAGRAM = "INSTAGRAM",
  GMB = "GMB",
  YOUTUBE = "YOUTUBE",
  TWITTER = "TWITTER",
  PINTEREST = "PINTEREST",
  LINKEDIN = "LINKEDIN",
  TIKTOK = "TIKTOK",
  THREADS = "THREADS",
  HUBSPOT = "HUBSPOT",

}

export const platformMapping: SocialStrategyAccounts[] = [
    SocialStrategyAccounts.LINKEDIN,
    SocialStrategyAccounts.TWITTER,
    SocialStrategyAccounts.INSTAGRAM,
    SocialStrategyAccounts.YOUTUBE,
    SocialStrategyAccounts.FACEBOOK,
    SocialStrategyAccounts.PINTEREST,
    SocialStrategyAccounts.TIKTOK,
    SocialStrategyAccounts.THREADS,
    SocialStrategyAccounts.GMB,
    SocialStrategyAccounts.HUBSPOT,
];

export enum SocialStrategyAccountsType {

  FACEBOOK = "FACEBOOK",
  INSTAGRAM = "INSTAGRAM",
  GMB = "GMB",
  YOUTUBE = "YOUTUBE",
  TWITTER = "TWITTER",
  PINTEREST = "PINTEREST",
  LINKEDIN = "LINKEDIN",
  TIKTOK = "TIKTOK",
  THREADS = "THREADS",
  HUBSPOT = "HUBSPOT"

}