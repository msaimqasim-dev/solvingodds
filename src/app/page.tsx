import { pageMetadata } from "@/lib/metadata";
import { Home } from "@/screens/Home";
import { HERO_CONTENT } from "@/data/homepageContent";

export const metadata = pageMetadata({
    title: "SolvingOdds — Independent Digital Studio | Web Design & Development",
    description:
      "SolvingOdds is an independent digital studio specializing in modern website design, development, and creative social media solutions for businesses.",
    path: "/",
    image: HERO_CONTENT.media.src,
  });

export default Home;
