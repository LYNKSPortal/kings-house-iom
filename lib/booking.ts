export interface BookableRoom {
  slug: string;
  roomSlug: string;
  name: string;
  size: string;
  sleeps: number;
  beds: string;
  price: string;
  bathroom: string;
  description: string;
  facilities: string[];
  image: string;
  imageAlt: string;
}

export const bookableRooms: BookableRoom[] = [
  {
    slug: "double-twin-sea-view",
    roomSlug: "double-twin-sea-view",
    name: "Double / Twin Room with Sea View",
    size: "20 m² / 215 ft²",
    sleeps: 2,
    beds: "Super king-size or 2 single beds",
    price: "200.00",
    bathroom: "En-suite with shower",
    description:
      "Situated across the second and third floors, these elegantly designed rooms offer breathtaking sea views that create a serene retreat. Guests can enjoy high-speed Wi-Fi, a flat-screen TV, and complimentary coffee and tea-making facilities for added convenience. Ironing facilities are available on request. The spacious en-suite bathrooms feature a shower, a hairdryer, and premium toiletries to ensure a comfortable stay.",
    facilities: [
      "Free Wi-Fi",
      "Flat-screen Freeview TV",
      "Tea and coffee making facilities",
      "Hairdryer",
      "Premium toiletries",
      "Blackout curtains",
      "Laptop friendly workspace",
      "Travel cot available",
    ],
    image: "/images/rooms/twin-sea-1.jpg",
    imageAlt: "Double or twin room with sea view at Kings' House",
  },
  {
    slug: "deluxe-double-sea-view",
    roomSlug: "double-deluxe-sea",
    name: "Deluxe Double Room with Sea View",
    size: "23 m² / 248 ft²",
    sleeps: 2,
    beds: "King bed",
    price: "200.00",
    bathroom: "En-suite with shower",
    description:
      "Perched on the second floor, this deluxe double room offers breathtaking panoramic views of Douglas Bay and the historic Victorian façade. Inside, relax on a plush king-size bed or unwind in the cosy sitting area with a table by the bay window, perfect for soaking in the stunning scenery. Modern amenities include high-speed Wi-Fi, a flat-screen TV, coffee and tea-making facilities, and a desk for work or leisure. The en-suite bathroom features a refreshing shower, a hairdryer, and luxurious toiletries.",
    facilities: [
      "Free Wi-Fi",
      "Flat-screen Freeview TV",
      "Tea and coffee making facilities",
      "Sitting area by the bay window",
      "Hairdryer",
      "Luxury toiletries",
      "Desk",
      "Travel cot available",
    ],
    image: "/images/rooms/deluxe-1.jpg",
    imageAlt: "Deluxe double room with sea view at Kings' House",
  },
  {
    slug: "studio-ensuite-room-only",
    roomSlug: "studio-patio-double",
    name: "Studio En-suite, Room Only",
    size: "16 m² / 172 ft²",
    sleeps: 2,
    beds: "King bed",
    price: "200.00",
    bathroom: "En-suite with shower",
    description:
      "Nestled on the ground floor within an independent cottage on the rear patio, this cosy double room offers private side access for added convenience. Enjoy complimentary Wi-Fi, a flat-screen TV, and tea and coffee-making facilities to start your day right. The plush double-size bed ensures restful nights, and the en-suite bathroom features a shower, hairdryer, and premium toiletries. A compact kitchenette with a small fridge and microwave provides flexibility, making this space ideal for both relaxation and pet-friendly stays.",
    facilities: [
      "Private entrance",
      "Kitchenette with fridge and microwave",
      "Toaster and kitchenware",
      "Pet friendly",
      "Free Wi-Fi",
      "Flat-screen Freeview TV",
      "Hairdryer",
      "Ground floor access",
    ],
    image: "/images/rooms/studio-1.jpg",
    imageAlt: "Studio en-suite cottage room at Kings' House",
  },
  {
    slug: "family-room-garden-view",
    roomSlug: "family-garden-view",
    name: "Family Room with Garden View",
    size: "25 m² / 269 ft²",
    sleeps: 3,
    beds: "Super king-size and single bed, or 3 singles",
    price: "200.00",
    bathroom: "En-suite with shower",
    description:
      "This inviting family room, situated on the second or third floor, offers stunning garden views that create a peaceful retreat. Guests can enjoy complimentary Wi-Fi, a flat-screen TV, and coffee or tea-making facilities for added comfort. The room features a luxurious super king-size bed and a single bed, with flexible options to arrange as three singles. A desk provides workspace, and ironing facilities are available upon request. The modern en-suite bathroom includes a refreshing shower, a hairdryer, and upgraded toiletries to enhance your stay.",
    facilities: [
      "Sleeps up to 3",
      "Flexible bed arrangement",
      "Free Wi-Fi",
      "Flat-screen TV",
      "Tea and coffee making facilities",
      "Hairdryer",
      "Desk",
      "Travel cot available",
    ],
    image: "/images/rooms/family-1.jpg",
    imageAlt: "Family room with garden view at Kings' House",
  },
  {
    slug: "small-sea-view-private-bathroom",
    roomSlug: "small-double-sea-view",
    name: "Small Sea View Room, Private Bathroom",
    size: "12 m² / 129 ft²",
    sleeps: 2,
    beds: "King bed",
    price: "200.00",
    bathroom: "Private bathroom opposite the room",
    description:
      "Perched on the second floor, this charming small double room offers breathtaking sea views that provide a peaceful and scenic retreat. The room features a private bathroom with a shower conveniently located just opposite the door, ensuring ease of access. Inside, guests will find a luxurious king-size bed designed for restful nights and cosy comfort. Please note that due to limited space, a cot is not suitable in this room.",
    facilities: [
      "Private bathroom just opposite",
      "Free Wi-Fi",
      "Flat-screen Freeview TV",
      "Tea and coffee making facilities",
      "Hairdryer",
      "Sea view",
    ],
    image: "/images/rooms/small-double-1.jpg",
    imageAlt: "Small double room with sea view at Kings' House",
  },
  {
    slug: "twin-room-ground-floor",
    roomSlug: "twin-room-ground-floor",
    name: "Twin Room, Ground Floor",
    size: "18 m² / 194 ft²",
    sleeps: 2,
    beds: "2 single beds",
    price: "200.00",
    bathroom: "En-suite with shower",
    description:
      "Nestled on the ground floor within a charming independent cottage on the patio, this cosy twin room offers private side access for added convenience. Enjoy complimentary Wi-Fi, a flat-screen TV, and tea and coffee-making facilities to start your day right. The en-suite bathroom features a shower, hairdryer, and premium toiletries. For added comfort, ironing facilities are available on request.",
    facilities: [
      "Private entrance",
      "Ground floor access",
      "Pet friendly",
      "Free Wi-Fi",
      "Flat-screen Freeview TV",
      "Tea and coffee making facilities",
      "Hairdryer",
      "Travel cot available",
    ],
    image: "/images/rooms/studio-2.jpg",
    imageAlt: "Ground floor twin room at Kings' House",
  },
  {
    slug: "double-twin-garden-view",
    roomSlug: "double-twin-garden-view",
    name: "Double / Twin Room with Garden View",
    size: "23 m² / 248 ft²",
    sleeps: 2,
    beds: "Super king-size or 2 single beds",
    price: "200.00",
    bathroom: "En-suite with shower",
    description:
      "Situated on the first or second floor, this charming room boasts stunning garden views that create a peaceful retreat. Guests can enjoy high-speed Wi-Fi, a flat-screen TV, and complimentary coffee and tea facilities for added comfort. A spacious desk is provided for work or leisure, and ironing facilities are available upon request. The en-suite bathroom features a shower, a hairdryer, and upgraded toiletries to ensure a relaxing stay.",
    facilities: [
      "Free Wi-Fi",
      "Flat-screen Freeview TV",
      "Tea and coffee making facilities",
      "Hairdryer",
      "Upgraded toiletries",
      "Blackout curtains",
      "Desk",
    ],
    image: "/images/rooms/twin-garden-1.jpg",
    imageAlt: "Double or twin room with garden view at Kings' House",
  },
  {
    slug: "double-room-sea-view",
    roomSlug: "double-sea-view",
    name: "Double Room with Sea View",
    size: "18 m² / 194 ft²",
    sleeps: 2,
    beds: "King bed",
    price: "200.00",
    bathroom: "En-suite with shower",
    description:
      "Situated on the first floor, this elegantly appointed room offers breathtaking sea views that create a tranquil retreat. Enjoy modern comforts such as high-speed Wi-Fi, a flat-screen TV, and tea and coffee-making facilities to start your day right. The en-suite bathroom features a refreshing shower, a hairdryer, and premium toiletries. Please note that due to its layout, a cot cannot be accommodated in this room.",
    facilities: [
      "Free Wi-Fi",
      "Flat-screen Freeview TV",
      "Tea and coffee making facilities",
      "Hairdryer",
      "Premium toiletries",
      "Sea view",
    ],
    image: "/images/rooms/double-sea-1.jpg",
    imageAlt: "Double room with sea view at Kings' House",
  },
];
