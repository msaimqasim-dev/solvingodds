import { pageMetadata } from "@/lib/metadata";
import { Home } from "@/screens/Home";
import { HERO_CONTENT } from "@/data/homepageContent";

export const metadata = pageMetadata({
    title: "SolvingOdds | Independent Digital Studio for Businesses & Agencies",
    description:
      "Custom websites, graphic design and social media for local businesses. SolvingOdds also offers white-label design and development for agencies.",
    path: "/",
    image: HERO_CONTENT.media.src,
  });

export default Home;
