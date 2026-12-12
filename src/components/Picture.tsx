import bank from "../assets/pictures/bank.webp";
import book from "../assets/pictures/book.webp";
import budget from "../assets/pictures/budget.webp";
import chart from "../assets/pictures/chart.webp";
import coin from "../assets/pictures/coin.webp";
import college from "../assets/pictures/college.webp";
import essay from "../assets/pictures/essay.webp";
import globe from "../assets/pictures/globe.webp";
import mic from "../assets/pictures/mic.webp";
import robot from "../assets/pictures/robot.webp";
import shop from "../assets/pictures/shop.webp";
import trophy from "../assets/pictures/trophy.webp";
import type { PictureId } from "../lib/pictures";

const art: Record<PictureId, { src: string; tint: string }> = {
  bank: { src: bank, tint: "lilac" },
  book: { src: book, tint: "rose" },
  budget: { src: budget, tint: "mint" },
  chart: { src: chart, tint: "sky" },
  coin: { src: coin, tint: "mint" },
  college: { src: college, tint: "sky" },
  essay: { src: essay, tint: "rose" },
  globe: { src: globe, tint: "mint" },
  mic: { src: mic, tint: "sky" },
  robot: { src: robot, tint: "lilac" },
  shop: { src: shop, tint: "lilac" },
  trophy: { src: trophy, tint: "sky" },
};

// A drawing in the style of our reels on its own pale tint. Decoration only: the words next to it
// always say the same thing.
export function Picture({ id, className = "" }: { id: PictureId; className?: string }) {
  return (
    <span className={`pic is-${art[id].tint} ${className}`} aria-hidden="true">
      <img src={art[id].src} alt="" />
    </span>
  );
}
