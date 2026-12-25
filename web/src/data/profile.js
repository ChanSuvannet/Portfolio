import { IconBrandGithub, IconBrandLinkedin, IconBrandTelegram, IconBrandYoutube, IconMail } from "@tabler/icons-react";

const PHOTO = "https://res.cloudinary.com/doa4oilk1/images";
// The last part is only a name, so Google Images sees "chan-suvannet".
const PHOTO_ID = "v1798172701/IMG_1325_tsooge/chan-suvannet.jpg";

// The image host resizes and compresses the photo for each screen size.
const photoUrl = (width) => `${PHOTO}/f_auto,q_auto,w_${width}/${PHOTO_ID}`;

// index.html preloads the same addresses and sizes, so change them there too.
export const photo = {
  src: photoUrl(800),
  srcSet: [480, 800, 1086].map((w) => `${photoUrl(w)} ${w}w`).join(", "),
  sizes: "(min-width: 1152px) 448px, (min-width: 768px) 40vw, 90vw",
};

export const TELEGRAM_URL = "https://t.me/chan_suvannet";
export const YOUTUBE_URL = "https://www.youtube.com/channel/UC-nQ5Fjw3HO98Bzaa5lGb0g";

export const contactLinks = [
  { label: "Email",    value: "suvannetchan@gmail.com", href: "mailto:suvannetchan@gmail.com", icon: IconMail },
  { label: "LinkedIn", value: "chan-suvannet",          href: "https://www.linkedin.com/in/chan-suvannet-63865224a/", icon: IconBrandLinkedin },
  { label: "GitHub",   value: "ChanSuvannet",           href: "https://github.com/ChanSuvannet/", icon: IconBrandGithub },
  { label: "Telegram", value: "@chan_suvannet",         href: TELEGRAM_URL, icon: IconBrandTelegram },
  { label: "YouTube",  value: "Tech Studio",            href: YOUTUBE_URL, icon: IconBrandYoutube },
];

// Props for links that leave the site; email links stay in the same tab.
export const externalProps = (href) =>
  href.startsWith("mailto") ? {} : { target: "_blank", rel: "noopener noreferrer" };
