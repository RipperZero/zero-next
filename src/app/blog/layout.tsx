import { Metadata } from "next";
import { cacheLife } from "next/cache";

import dayjs from "dayjs";

import { SITE_TITLE } from "./_internal/constants/constants";

const metadata: Metadata = {
  icons: "/favicon.ico",
  description: "Learn how to build a personal website using Next.js",
  openGraph: {
    title: SITE_TITLE,
    images: [
      {
        url: `https://og-image.vercel.app/${encodeURI(
          SITE_TITLE,
        )}.png?theme=light&md=0&fontSize=75px&images=https%3A%2F%2Fassets.vercel.com%2Fimage%2Fupload%2Ffront%2Fassets%2Fdesign%2Fnextjs-black-logo.svg`,
      },
    ],
  },
};

type BlogLayoutProps = LayoutProps<"/blog">;

async function BlogLayout({ children }: BlogLayoutProps) {
  "use cache";
  cacheLife({ revalidate: 60 });

  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <div>BlogLayout build time {dayjs().format("YYYY-MM-DD HH:mm:ss")}</div>
      {children}
    </div>
  );
}

export type { BlogLayoutProps };
export default BlogLayout;
export { metadata };
