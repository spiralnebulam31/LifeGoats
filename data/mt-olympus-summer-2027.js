import {
  accommodationIcon,
  altitudeIcon,
  durationIcon,
  elementsIcon,
  groupIcon,
  nature,
  peace,
  hikers,
  food,
  goat,
} from "@/src/assets/index.js";
import heroImage from "@/src/assets/photo-galleries/jun25/IMG_20250614_145831.jpg";
import mariaAndAnastasia from "@/src/assets/photo-galleries/jun25/IMG_20250610_094415.jpg";
import gorgeCascade from "@/src/assets/details/jun2025/photo-2.jpg";
import groupOnStonePath from "@/src/assets/photo-galleries/oct25/1768874687374.jpg";
import greenHillside from "@/src/assets/photo-galleries/may24/olympus24312.jpg";
import greenPath from "@/src/assets/photo-galleries/jun25/IMG_20250609_163401.jpg";
import groupOnSlope from "@/src/assets/photo-galleries/may24/olympus24311.jpg";
import beechForestPath from "@/src/assets/photo-galleries/may24/olympus24313.jpg";
import valleyLight from "@/src/assets/photo-galleries/jun25/IMG_20250609_172218.jpg";
import refugeSunrise from "@/src/assets/photo-galleries/may24/olympus24301.jpg";
import gorgeWaterfall from "@/src/assets/photo-galleries/jun25/IMG_20250611_154216.jpg";
import peaksView from "@/src/assets/photo-galleries/may24/olympus24303.jpg";
import chamois from "@/src/assets/photo-galleries/may24/olympus24305.jpg";
import sunsetRidge from "@/src/assets/photo-galleries/jun25/IMG_20250609_202331.jpg";
import refugeBenches from "@/src/assets/photo-galleries/may24/olympus24304.jpg";
import greenValley from "@/src/assets/photo-galleries/jun25/IMG_20250610_091011.jpg";
import mistyForest from "@/src/assets/photo-galleries/may24/olympus24205.jpg";
import restingBoots from "@/src/assets/events/mt-olympus-jun-2025.jpg";

export const summer2027Hero = {
  image: heroImage,
  locationTitle: "Mount Olympus, Greece",
  date: "August/September 2027",
  p1: "A summer retreat in the great outdoors, filled with tranquility, yoga, beautiful landscapes and wholesome meals.",
  p2: "",
};

export const summer2027Intro = {
  image: mariaAndAnastasia,
  imageAlt: "Maria and Anastasia sitting together on the rocks above a snow-filled gully on Mount Olympus",
  communityLink: { href: "/", text: "Read more about our community" },
  paragraphs: [
    "Welcome to the world of Life Goats, a community and event series for people who value relationship building and spending quality time together in the great outdoors.",
    "Greece is best known for its ancient monuments and its islands, but it’s actually a mountainous country, with 413 mountains over 1,000m high, 53 of which are over 2,000m. Mount Olympus is the highest of them all, with its highest peak, Mytikas, reaching 2,918m.",
    "This is a chance to discover another side of Greece, far from the crowded islands. Together, we’ll wander along well-preserved mountain paths, take in breathtaking views, enjoy outdoor yoga on the mountain and under the stars, and share delicious local food and good company along the way.",
  ],
  highlight: {
    title: "You don’t have to climb to the top to feel the magic",
    text: "This retreat is built around the foothills of Mount Olympus: forest trails, river gorges, waterfalls and the town of Litochoro. Going up to the high mountain huts is entirely optional, for anyone who wants that extra challenge.",
  },
};

export const summer2027Overview = [
  {
    index: 0,
    alt: "nature",
    image: peace,
    title: "Breathe",
    text: "Whether up on the mountain or down by the sea, the natural environment is a source of inspiration and healing. We will be spending time in both locations, to experience the best of both worlds.",
  },
  {
    index: 1,
    alt: "peace",
    image: peace,
    title: "Move",
    text: "The retreat is designed to be a time and space for people-centered professionals to relax, reflect, recharge and connect with kindred spirit professionals. Activities will be focused on self-care and development as well as community relationship building, with plenty of time to rest and enjoy the surroundings.",
  },
  {
    index: 2,
    alt: "group of hikers",
    image: hikers,
    title: "Connect",
    text: "The retreat is invite-only, offering you the opportunity to engage with a remarkable and diverse group of like-minded individuals. If I’ve invited you, it's because I admire and like you and would love to stay connected over the years as we all pursue our own paths. ",
  },
  {
    index: 3,
    alt: "food",
    image: food,
    title: "Explore",
    text: "Apart from local Greek & Mediterranean cuisine options available - I will personally prepare 2 delicious feasts, using a traditional brick oven with the oversight and help of a special seasoned chef.",
  },
  {
    index: 4,
    alt: "hiker climbing Mount Olympus",
    image: hikers,
    title: "Recharge",
    text: "All fitness levels welcome. This is not a competition. The hike is planned so that we are challenged but remain safe and focused on what is most important: enjoyment and relationship building.",
  },
  {
    index: 5,
    alt: "goat",
    image: goat,
    title: "Just Be",
    text: "The chamois, wild goats that live in Alpine terrains in Europe, can be seen at the Plateau of Muses, surrounded by green and tranquility. Actual goats are not included in the retreat, but they are welcome to join!",
  },
];

export const summer2027Details = [
  {
    name: "When",
    icon: durationIcon,
    alt: "",
    text: "Aug/Sep 2027",
  },
  {
    name: "Group",
    icon: groupIcon,
    alt: "",
    text: 15,
    text2: " people",
    initialNumber: 0,
  },
  {
    name: "Where",
    icon: altitudeIcon,
    alt: "",
    text: "Litochoro & Mount Olympus",
  },
  {
    name: "Elements",
    icon: elementsIcon,
    alt: "",
    text: "mountain, sea, river",
  },
  {
    name: "Accommodation",
    icon: accommodationIcon,
    alt: "",
    text: "rental apartments, hotels, mountain huts",
  },
];

export const summer2027DetailsImages = [
  { image: groupOnStonePath, alt: "A group of hikers with backpacks climbing a stone path through the forest" },
  { image: greenHillside, alt: "Hikers crossing a green hillside dotted with pine trees" },
  { image: greenPath, alt: "A rocky path winding through green shrubs and pine forest" },
  { image: groupOnSlope, alt: "Hikers with backpacks climbing a green mountain slope" },
  { image: beechForestPath, alt: "Hikers far ahead on a path through a bright green beech forest" },
  { image: valleyLight, alt: "Soft light over a deep green valley framed by pine trees" },
];

export const summer2027Plans = [
  {
    id: "lower-slopes",
    label: "At the foot of the mountain",
    title: "Forest trails, gorges and waterfalls",
    tagline: "For every fitness level",
    image: gorgeCascade,
    imageAlt: "A waterfall tumbling down a rocky wall in the Enipeas gorge",
    summary:
      "We’ll spend our days hiking the lower slopes of Mount Olympus at a relaxed pace, returning to Litochoro each evening.",
    points: [
      "Walk the Enipeas Gorge, with its wooden bridges over the river, numerous waterfalls and crystal-clear water.",
      "For anyone brave enough, take a cold dip in the pools under the Enipeas waterfalls.",
      "Explore the forest trails around Prionia (1,100m) and the Saint Dionysios monastery.",
      "Enjoy outdoor yoga sessions in the forest, by the river and under the stars.",
      "Discover Litochoro, a beautiful town at the foot of the mountain, and the Mount Olympus museum.",
      "Spend time at the beach near Litochoro, just a short drive away.",
      "Sleep in comfortable accommodation in Litochoro or a nearby village.",
    ],
  },
  {
    id: "classic-route",
    label: "Higher up",
    title: "Our ‘classic’ route to the Plateau of the Muses",
    tagline: "For anyone who wants to go higher",
    image: refugeSunrise,
    imageAlt: "A mountain refuge on the Plateau of the Muses at sunrise, below a rocky peak",
    summary:
      "A multi-day hike up to the high mountain huts, with nights spent on the mountain. Steep at times, but always on safe, well-preserved paths.",
    days: [
      {
        title: "First day",
        points: [
          "Leave Litochoro early in the morning (around 6am) for Gortsia, a mountain location at 1,137m, where the hike begins.",
          "Short breaks for snacks, water and catching our breath, and a longer stop at Petrostruga Refuge (1,940m).",
          "A break on Skourta peak (2,483m), then on towards Laimos and the Plateau of the Muses.",
          "Reach our mountain hut early in the evening: Giosos Apostolidis (2,697m) or Christos Kakalos (2,650m), depending on availability.",
          "A gentle outdoor yoga session by the hut, to stretch after the climb as the sun sets over the peaks.",
          "Time to rest, eat, chat, enjoy the sunset or simply be there in the fresh air, without Wi-Fi and without distractions.",
        ],
      },
      {
        title: "Mountain days (1 to 2 nights)",
        points: [
          "Start the day with outdoor yoga on the Plateau of the Muses, often above the clouds.",
          "Optionally, scramble up to Mytikas, the highest peak, whose base is a short distance from the huts.",
          "Optionally, hike to shorter peaks nearby.",
          "Plenty of time to rest and enjoy the views together.",
        ],
      },
      {
        title: "Last day",
        points: [
          "Leave the hut early in the morning and head down a different route to Spilios Agapitos refuge (2,100m).",
          "After a break, continue down to Prionia (1,100m), which has a restaurant and a car park.",
          "Decide together whether to extend the hike into the Enipeas Gorge, or head back to Litochoro by car.",
          "A final stretching session to rest our legs after the descent.",
        ],
      },
    ],
  },
];

export const summer2027PlansOutro = [
  "How we spend our time will depend on the group. Once we know who’s coming, we’ll decide together whether everyone heads up to the higher altitudes, or whether we’ll be a mixed group.",
  "For a mixed group, we’ll arrange the dates so that the high group arrives first to do the classic route. When they come down, they’ll meet the low group, who will have just arrived, and we’ll spend the rest of the retreat together at the foot of the mountain.",
];

export const summer2027Practical = [
  {
    title: "Getting there",
    text: "There are daily flights from several London airports to Thessaloniki. From there, Litochoro is just over an hour away by car, train or coach. Depending on arrival and departure dates, we can share cars from and to Thessaloniki, or hire a minivan for a larger group.",
    map: [
      {
        id: "thessaloniki-airport",
        name: "Thessaloniki Airport",
        description: "Macedonia International Airport (SKG)",
        lat: 40.5197,
        lng: 22.9709,
      },
    ],
  },
  {
    title: "The retreat base",
    map: [
      {
        id: "litochoro",
        name: "Litochoro",
        description: "A small town at the foot of Mount Olympus",
        lat: 40.1029,
        lng: 22.5026,
      },
    ],
    text: "There are plenty of places to stay at the foot of the mountain, in Litochoro and the nearby villages. Closer to the retreat, and depending on the size of the group, we’ll either book accommodation for everyone or share our suggestions. If anyone joins the classic route, we’ll book spaces in the mountain huts.",
  },
];

export const summer2027Pricing = {
  tiers: [
    {
      title: "Gods",
      accommodation: "Hotel room",
      location: "Litochoro",
      notes: ["Double room", "Private bathroom"],
    },
    {
      title: "Demigods",
      accommodation: "Private room in a rental apartment",
      location: "Litochoro",
      notes: ["Private bedroom", "Shared kitchen and living space"],
    },
    {
      title: "Mere mortals",
      accommodation: "Shared room in a rental apartment",
      location: "Litochoro",
      notes: ["Shared bedroom", "Shared kitchen and living space"],
    },
  ],
  includedTitle: "What’s included",
  included: [
    { description: "Guided day hikes on the lower slopes of Mount Olympus" },
    { description: "Outdoor yoga sessions on the mountain and under the stars" },
    { description: "Wholesome meals together" },
    { description: "Help arranging shared transport to and from Thessaloniki airport" },
    { description: "Mountain hut bookings for anyone joining the classic route" },
  ],
  note: "Exact prices will be shared once the dates and accommodation are confirmed.",
};

export const summer2027Contact = {
  name: "Anastasia",
  whatsappNumber: "306973900026",
  displayNumber: "+30 697 390 0026",
};

export const summer2027Photos = [
  { image: gorgeWaterfall, alt: "A waterfall cascading over rocks into a stream in the Enipeas gorge" },
  { image: peaksView, alt: "Rocky peaks of Mount Olympus with patches of snow under a blue sky" },
  { image: chamois, alt: "A chamois standing on a grassy slope near the summit" },
  { image: sunsetRidge, alt: "Golden evening light over a forested mountain ridge" },
  { image: refugeBenches, alt: "Wooden benches outside a mountain refuge at sunrise" },
  { image: greenValley, alt: "A green valley seen between tall pine trees" },
  { image: mistyForest, alt: "Pine forest disappearing into the mist" },
  { image: restingBoots, alt: "Hiking boots resting on the grass above a mountain valley" },
];
