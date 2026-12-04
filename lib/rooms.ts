export interface RoomImage {
  src: string;
  alt: string;
}

export interface Room {
  slug: string;
  name: string;
  tagline: string;
  view: "Sea view" | "Garden view" | "Patio view";
  sleeps: string;
  floor: string;
  description: string[];
  features: string[];
  images: RoomImage[];
}

export const rooms: Room[] = [
  {
    slug: "double-deluxe-sea",
    name: "Double Deluxe Sea",
    tagline: "Sea view · Deluxe double",
    view: "Sea view",
    sleeps: "2 guests",
    floor: "Second floor",
    description: [
      "Located on the second floor, this deluxe double room offers panoramic views overlooking the Victorian façade around Douglas Bay.",
      "It features a king-size bed and a sitting area with a table by the bay window, the perfect spot to admire the stunning sea views over a morning coffee.",
    ],
    features: [
      "Panoramic views over Douglas Bay",
      "King-size bed",
      "Sitting area with table by the bay window",
      "Private en-suite bathroom",
      "High-speed Wi-Fi",
      "Flat-screen TV",
      "Coffee & tea-making facilities",
      "Desk",
    ],
    images: [
      { src: "/images/rooms/deluxe-1.jpg", alt: "Double Deluxe Sea room with king-size bed and feature wallpaper at Kings' House" },
      { src: "/images/rooms/deluxe-2.jpg", alt: "Second view of the Double Deluxe Sea room" },
      { src: "/images/rooms/deluxe-bath-a.jpg", alt: "En-suite bathroom of the Double Deluxe Sea room" },
      { src: "/images/rooms/deluxe-bath-b.jpg", alt: "Bathroom detail in the Double Deluxe Sea room" },
    ],
  },
  {
    slug: "family-garden-view",
    name: "Family Garden View",
    tagline: "Garden view · Up to 3 beds",
    view: "Garden view",
    sleeps: "3 guests",
    floor: "Second or third floor",
    description: [
      "This family room, located on the second or third floor, offers beautiful views over the tranquil garden.",
      "It features a super king-size bed and a single bed, with the option to be arranged as three single beds, ideal for families or small groups.",
    ],
    features: [
      "Peaceful garden views",
      "Super king-size bed plus single bed",
      "Can be arranged as three single beds",
      "Private en-suite bathroom",
      "Free high-speed Wi-Fi",
      "Flat-screen TV",
      "Coffee & tea-making facilities",
      "Desk",
    ],
    images: [
      { src: "/images/rooms/family-1.jpg", alt: "Family Garden View room at Kings' House" },
      { src: "/images/rooms/family-2.jpg", alt: "Second view of the Family Garden View room" },
    ],
  },
  {
    slug: "double-sea-view",
    name: "Double Sea View",
    tagline: "Sea view · Double",
    view: "Sea view",
    sleeps: "2 guests",
    floor: "First floor",
    description: [
      "Located on the first floor, this beautifully designed room offers stunning sea views across Douglas Bay.",
      "Please note that due to its size, a cot is not available in this room.",
    ],
    features: [
      "Stunning sea views",
      "Comfortable double bed",
      "Private en-suite bathroom",
      "High-speed Wi-Fi",
      "Flat-screen TV",
      "Coffee & tea-making facilities",
    ],
    images: [
      { src: "/images/rooms/double-sea-1.jpg", alt: "Double Sea View room at Kings' House" },
      { src: "/images/rooms/double-sea-2.jpg", alt: "Second view of the Double Sea View room" },
      { src: "/images/rooms/double-sea-3.jpg", alt: "Detail of the Double Sea View room" },
    ],
  },
  {
    slug: "small-double-sea-view",
    name: "Small Double Sea View",
    tagline: "Sea view · Double",
    view: "Sea view",
    sleeps: "2 guests",
    floor: "Second floor",
    description: [
      "Located on the second floor, this charming small double room offers beautiful sea views and features an exclusive dedicated bathroom with a shower, just opposite the room.",
      "It includes a comfortable king-size bed. Due to the room's size, a cot is not available.",
    ],
    features: [
      "Beautiful sea views",
      "King-size bed",
      "Dedicated private bathroom with shower, just opposite the room",
      "High-speed Wi-Fi",
      "Flat-screen TV",
      "Coffee & tea-making facilities",
    ],
    images: [
      { src: "/images/rooms/small-double-1.jpg", alt: "Small Double Sea View room at Kings' House" },
      { src: "/images/rooms/small-double-2.jpg", alt: "Second view of the Small Double Sea View room" },
      { src: "/images/rooms/small-double-bath.jpg", alt: "Dedicated bathroom of the Small Double Sea View room" },
    ],
  },
  {
    slug: "double-twin-sea-view",
    name: "Double / Twin Sea View",
    tagline: "Sea view · Double or twin",
    view: "Sea view",
    sleeps: "2 guests",
    floor: "Second or third floor",
    description: [
      "Located on the second or third floor, this flexible room offers stunning sea views and can be arranged as a double or a twin.",
      "A desk is provided for added convenience.",
    ],
    features: [
      "Stunning sea views",
      "Arranged as double or twin",
      "Private en-suite bathroom",
      "High-speed Wi-Fi",
      "Flat-screen TV",
      "Coffee & tea-making facilities",
      "Desk",
    ],
    images: [
      { src: "/images/rooms/twin-sea-1.jpg", alt: "Double/Twin Sea View room at Kings' House" },
      { src: "/images/rooms/twin-sea-2.jpg", alt: "Second view of the Double/Twin Sea View room" },
    ],
  },
  {
    slug: "double-twin-garden-view",
    name: "Double / Twin Garden View",
    tagline: "Garden view · Double or twin",
    view: "Garden view",
    sleeps: "2 guests",
    floor: "First or second floor",
    description: [
      "Located on the first or second floor, this room offers beautiful views over the garden and can be arranged as a double or a twin.",
      "A desk is provided for added convenience.",
    ],
    features: [
      "Beautiful garden views",
      "Arranged as double or twin",
      "Private en-suite bathroom",
      "High-speed Wi-Fi",
      "Flat-screen TV",
      "Coffee & tea-making facilities",
      "Desk",
    ],
    images: [
      { src: "/images/rooms/twin-garden-1.jpg", alt: "Double/Twin Garden View room at Kings' House" },
      { src: "/images/rooms/twin-garden-2.jpg", alt: "Second view of the Double/Twin Garden View room" },
      { src: "/images/rooms/twin-garden-3.jpg", alt: "Detail of the Double/Twin Garden View room" },
    ],
  },
  {
    slug: "studio-patio-double",
    name: "Studio Patio Double",
    tagline: "Patio view · Double · Pet friendly",
    view: "Patio view",
    sleeps: "2 guests (+ pets)",
    floor: "Ground floor",
    description: [
      "Located on the ground floor, this double room is set in an independent small house on the patio, with separate access through the side of the house.",
      "The room features a comfortable king-size bed and is perfect for those travelling with pets. It also includes a small kitchenette with a fridge and microwave.",
    ],
    features: [
      "Independent small house on the patio",
      "Private access through the side of the house",
      "King-size bed",
      "Pet friendly",
      "Kitchenette with fridge and microwave",
      "High-speed Wi-Fi",
      "Flat-screen TV",
      "Coffee & tea-making facilities",
    ],
    images: [
      { src: "/images/rooms/studio-1.jpg", alt: "Studio Patio Double room at Kings' House" },
      { src: "/images/rooms/studio-2.jpg", alt: "Second view of the Studio Patio Double room" },
      { src: "/images/rooms/studio-3.jpg", alt: "Third view of the Studio Patio Double room" },
      { src: "/images/rooms/studio-kitchen.jpg", alt: "Kitchenette in the Studio Patio Double" },
      { src: "/images/rooms/studio-bath.jpg", alt: "Bathroom in the Studio Patio Double" },
    ],
  },
  {
    slug: "twin-room-ground-floor",
    name: "Twin Room, Ground Floor",
    tagline: "Patio view · Twin · Pet friendly",
    view: "Patio view",
    sleeps: "2 guests",
    floor: "Ground floor",
    description: [
      "Nestled on the ground floor within a charming independent cottage on the patio, this cosy twin room offers private side access for added convenience.",
      "The room features two comfortable single beds and an en-suite bathroom with a shower. Ideal for friends or family travelling together, and perfect for those travelling with pets.",
    ],
    features: [
      "Independent cottage on the patio",
      "Private entrance",
      "Two single beds",
      "Pet friendly",
      "Private en-suite bathroom",
      "High-speed Wi-Fi",
      "Flat-screen TV",
      "Coffee & tea-making facilities",
      "Travel cot available",
    ],
    images: [
      { src: "/images/rooms/studio-1.jpg", alt: "Twin Room on the ground floor of the cottage at Kings' House" },
      { src: "/images/rooms/studio-3.jpg", alt: "Second view of the ground floor twin room" },
      { src: "/images/rooms/studio-bath.jpg", alt: "En-suite bathroom of the ground floor twin room" },
    ],
  },
];

export function getRoom(slug: string) {
  return rooms.find((r) => r.slug === slug);
}
