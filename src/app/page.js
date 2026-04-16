import HeroVideo from "./components/sections/HeroVideo.jsx";
import Introduction from "./components/sections/Introduction.jsx";
import ThreeImageGallery from "./components/features/galleries/ThreeImageGallery.jsx";

export default function Home() {
  return (
    <main>
      <HeroVideo
        video="https://res.cloudinary.com/dnhvjwqak/video/upload/v1774915754/hompageHero_v2w2zz.mp4"
        poster="/images/poster/poster.png"
      />
      <Introduction
        title="A Place for Restoration"
        content="Resting on the shores of Lake Toxaway nestled in the lush embrace of the North Carolina mountains, you'll find The Greystone. A personal hotel, gracious and fire lit with views to take your breath away."
      />
      <ThreeImageGallery
        image1="https://res.cloudinary.com/dnhvjwqak/image/upload/v1774911300/lobby1_qwmhct.png"
        alt1="Cozy Greystone Lobby with plush leather chairs and a lit stone fireplace."
        image2="https://res.cloudinary.com/dnhvjwqak/image/upload/v1774911300/lake1_tegj3p.png"
        alt2="A man on his boat in the middle of lake toxaway with a sunset on the water"
        image3="https://res.cloudinary.com/dnhvjwqak/image/upload/v1774911279/AccessibilityHero_djldip.jpg"
        alt3="An areial shot of the greystone bar on a vibrant green hill next to the clear waters of a lake"
      />
    </main>
  );
}
