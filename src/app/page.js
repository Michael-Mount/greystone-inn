import HeroVideo from "./components/sections/HeroVideo.jsx";
import Introduction from "./components/sections/Introduction.jsx";
import ThreeImageGallery from "./components/features/galleries/ThreeImageGallery.jsx";
import FeatureCarousel from "./components/features/carousel/FeatureCarousel.jsx";

const StaySlides = [
  {
    id: 1,
    eyebrow: "STAY",
    title: "The Mansion",
    description:
      "Built in 1915 by Savannah Heiress Lucy Armstrong Moltz, each guestroom has its own character; some with fireplaces and lake views, others with private entrances and lakeside terraces.",
    link: "/mansion",
    linkText: "View More",
    image:
      "https://res.cloudinary.com/dnhvjwqak/image/upload/v1774911301/MansionHero_vcybd6.jpg",
    alt: "A king size bed placed in a spacious guest room with a vibrant view of the hotel grounds",
  },
  {
    id: 2,
    eyebrow: "STAY",
    title: "The Hillmont",
    description:
      "Tucked into the hill on the shore of Lake Toxaway sits The Hillmont; where the rooms feel private: each with a separate entrance, warm and comfortably tucked into the peninsula. Every room is spacious with large decks overlooking the lake.",
    link: "/hillmont",
    linkText: "View More",
    image:
      "https://res.cloudinary.com/dnhvjwqak/image/upload/v1774911281/HillmontHero_gikz9e.png",
    alt: "A close up of a plush pillow placed atoped a queen size bed with a carful place comoforter",
  },
  {
    id: 3,
    eyebrow: "STAY",
    title: "Lakeside Cottage",
    description:
      "Nestled above the serene spa and overlooking the lake and mountains are two private one bedroom suites. Each suite has a bedroom with luxurious king bed, separate living room and screened in porch.",
    link: "/lakeside",
    linkText: "View More",
    image:
      "https://res.cloudinary.com/dnhvjwqak/image/upload/v1774911279/cottageHero_ym5ghp.jpg",
    alt: "One of the many lakeside cottages on lake toxaway placed in a tree clearing and overlooking the lake",
  },
  {
    id: 4,
    eyebrow: "STAY",
    title: "Vacation Rentals",
    description:
      "Enjoy the privacy of your own home with the concierge services of a luxury hotel when you reserve a stay in a Greystone vacation rental.",
    link: "/rentals",
    linkText: "View More",
    image:
      "https://res.cloudinary.com/dnhvjwqak/image/upload/v1774911303/rentalHolder_zipdp4.png",
    alt: "Luxury guest room with lake-inspired decor",
  },
];

const DineSlides = [
  {
    id: 1,
    eyebrow: "DINE",
    title: "The Restaurant at The Greystone",
    description:
      "Known for its breathtaking views of the lake and mountains, fresh seasonal cuisine and enchanting fire-lit ambience, The Restaurant at The Greystone welcomes guests for breakfast, lunch, dinner and brunch Saturadays and Sundays.",
    link: "/dine/the-restaurant",
    linkText: "View More",
    image:
      "https://res.cloudinary.com/dnhvjwqak/image/upload/v1774911303/resturantTables_bj4wsg.webp",
    alt: "Interior of the resuraunt at Greystone with Lake Toxaway views and modern apmosphere",
  },
  {
    id: 2,
    eyebrow: "DINE",
    title: "Mansion Bar",
    description:
      "Enjoy the easy-going elegance of the Mansion Bar. Relax with a glass of wine, a hand-crafter cocktail of an ice cold beer. We invite you to get comfortable at The Greystone Inn.",
    link: "/dine/mansion-bar",
    linkText: "View More",
    image:
      "https://res.cloudinary.com/dnhvjwqak/image/upload/v1774911279/BarHero_yevpy6.png",
    alt: "The Mansion Bar with its historic rock fireplace and original wooden bar loaded with a wide range of liquoirs and spirts",
  },
];

const ActivitySlides = [
  {
    id: 1,
    eyebrow: "ACTIVITIES",
    title: "Water",
    description:
      "At Greystone Inn, the sparkling waters of Lake Toxaway set the stage for unforgettable outdoor adventures. Guests can enjoy a variety of water-based activities, from kayaking and paddleboarding to peaceful boat rides, all surrounded by the natural beauty of the Blue Ridge Mountains.",
    link: "/experience",
    linkText: "View More",
    image:
      "https://res.cloudinary.com/dnhvjwqak/image/upload/v1774911300/lake2_ioooxj.png",
    alt: "The handcrafted wooden boat named Miss Lucy on a voyage across Lake Toxaway. ",
  },
  {
    id: 2,
    eyebrow: "ACTIVITIES",
    title: "Land",
    description:
      "Greystone Inn offers a range of land-based activities designed to help guests experience the beauty and charm of the surrounding mountains. From scenic hiking trails and leisurely bike rides to lawn games and nearby golf, there are plenty of ways to explore, unwind, and enjoy the outdoors.",
    link: "/activities",
    linkText: "View More",
    image:
      "https://res.cloudinary.com/dnhvjwqak/image/upload/v1774911281/eventHero_rdgih0.jpg",
    alt: "A low angle shot of the Mansion and its classic exteior surround by pink blossom trees.",
  },
];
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
      <FeatureCarousel slides={StaySlides} imageSide="left" />
      <FeatureCarousel slides={DineSlides} imageSide="right" />
      <FeatureCarousel slides={ActivitySlides} imageSide="left" />
    </main>
  );
}
