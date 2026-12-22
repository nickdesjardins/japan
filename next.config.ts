import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /* Pictures are sent as they are. Vercel's resizing has a monthly
       allowance, and once it is used up every picture that isn't cached yet
       answers 402 and stays blank. Remove this line to resize again. */
    unoptimized: true,
    /* YouTube poster frames for the "before you go" videos. Scoped as tightly
       as the thumbnail URLs allow. */
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        port: "",
        pathname: "/vi/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
