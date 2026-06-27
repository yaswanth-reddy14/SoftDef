export type PlantImage = {
  src: string;
  alt: string;
  position?: string;
  scale?: string;
  fit?: "cover" | "contain";
};

export type Plant = {
  name: string;
  description: string;
  price: string;
  image: PlantImage;
};

export type Review = {
  name: string;
  quote: string;
  avatar: PlantImage;
  stars: number;
};

export const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Plants Type", href: "#plants" },
  { label: "More", href: "#more" },
  { label: "Contact", href: "#contact" },
];

export const featuredPlants: Plant[] = [
  {
    name: "For Your Desks Decorations",
    description:
      "I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!",
    price: "Rs. 599/-",
    image: {
      src: "/reference/plantain-lily.png",
      alt: "Leafy plant in a cream ribbed vase",
      fit: "contain",
      scale: "scale-[1.08]",
    },
  },
  {
    name: "For Your Desks Decorations",
    description:
      "The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming",
    price: "Rs. 399/-",
    image: {
      src: "/reference/sansevieria.png",
      alt: "Succulent plant in a turquoise pot",
      fit: "contain",
      scale: "scale-[1.16]",
    },
  },
];

export const topSellingPlants: Plant[] = [
  {
    name: "Aglaonema plant",
    description:
      "The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care",
    price: "Rs. 300/-",
    image: {
      src: "/reference/aglaonema.png",
      alt: "Aglaonema plant in a speckled white pot",
      fit: "contain",
    },
  },
  {
    name: "Plantain Lilies",
    description:
      "Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes,",
    price: "Rs. 380/-",
    image: {
      src: "/reference/plantain-lily.png",
      alt: "Plantain lilies in a cream vase",
      fit: "contain",
    },
  },
  {
    name: "Cactus",
    description: "It is known for their ability to thrive in arid environments",
    price: "Rs. 259/-",
    image: {
      src: "/reference/cactus.png",
      alt: "Blue-green cactus in an orange pot",
      fit: "contain",
    },
  },
  {
    name: "Swiss cheese Plant",
    description:
      "It is a popular tropical houseplant known for its distinctive, perforated leaves",
    price: "Rs. 400/-",
    image: {
      src: "/reference/swiss-cheese-plant.png",
      alt: "Swiss cheese plant on a small wooden table",
      fit: "contain",
    },
  },
  {
    name: "Sansevieria plant",
    description:
      "It is a popular indoor plant admired for its striking appearance and low-maintenance nature.",
    price: "Rs. 450/-",
    image: {
      src: "/reference/sansevieria-tall.png",
      alt: "Sansevieria plant with upright green leaves",
      fit: "contain",
    },
  },
  {
    name: "Agave plant",
    description:
      "The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.",
    price: "Rs. 359/-",
    image: {
      src: "/reference/agave.png",
      alt: "Agave plant in a white pot",
      fit: "contain",
    },
  },
];

export const reviews: Review[] = [
  {
    name: "Shelly Russel",
    quote:
      "Just got my hands on some absolutely awesome plants, and I couldn't be happier!",
    stars: 4.5,
    avatar: {
      src: "/reference/customer-shelly.png",
      alt: "Portrait of Shelly Russel",
      position: "center",
    },
  },
  {
    name: "Lula Rolfson",
    quote:
      "Each one has its own unique charm and personality, and they've already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.",
    stars: 4.5,
    avatar: {
      src: "/reference/lula-rolfson.png",
      alt: "Portrait of Lula Rolfson",
      position: "50% 24%",
    },
  },
  {
    name: "Carol Huels",
    quote:
      "It's like bringing a little piece of nature indoors. Definitely worth the investment-my plant collection has never looked better!",
    stars: 4.5,
    avatar: {
      src: "/reference/carol-huels.png",
      alt: "Portrait of Carol Huels",
      position: "50% 24%",
    },
  },
];
