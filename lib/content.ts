export const ratingSummary = {
  google: { score: "4.8", count: 69 },
  tripadvisor: { score: "4.4", count: 71 },
} as const;

export interface Review {
  name: string;
  source: "Google" | "Tripadvisor" | "Airbnb";
  text: string;
}

export const reviews: Review[] = [
  {
    name: "Dawn & Steve",
    source: "Tripadvisor",
    text: "Wow! Kings' House has the best continental breakfast of a B&B that I have ever seen (and eaten!). Each morning we were greeted with at least 10 different freshly cut fruits, cheeses, hams, croissants, pains au chocolat, crumpets, mini-muffins, waffles, various breads and healthy yoghurt, all fresh and absolutely delicious. The customer service, both before and after arrival, really was second to none.",
  },
  {
    name: "Wendy Fawcett",
    source: "Google",
    text: "Great find! Greeted with a warm welcome on arrival, everyone who worked here went out of their way to help and always with a smile. Room was as described, exceptionally clean and checked every day. Breakfast was just fab, something for everyone, best I had in a long time. Would def stay again!",
  },
  {
    name: "Cam A",
    source: "Tripadvisor",
    text: "I accidentally booked the dates for our stay on the wrong month but they sorted it for me. We stayed in the studio room which was spacious enough for a couple and had nearly everything you need. Great value for money and the breakfast is so good, a buffet full of fresh fruit and juices, spreads, crumpets, muffins, pancakes, waffles and more. I would definitely come back again.",
  },
  {
    name: "Carole & Steve",
    source: "Tripadvisor",
    text: "The B&B is in a great location around a 5 minute drive from the ferry port. It overlooks the sea and is right next door to a pub, so easy to enjoy a pint or two after exploring the island, and although it is next door to the pub we never heard any noise from there. We cannot praise the welcome we had, nothing was too much trouble.",
  },
  {
    name: "Dog JUDGE",
    source: "Google",
    text: "I stayed an amazing week at the Kings. The hard working owners and staff are lovely and so helpful and friendly. I spoke to some locals who speak highly of this hotel.",
  },
  {
    name: "Stephen Ball",
    source: "Google",
    text: "Can't fault this B&B. Its location is around 5 min drive from the ferry port and overlooking the sea. Room was clean & tidy, towels replaced every day, coffee, tea and biscuits replenished also. Great selection of breakfast available.",
  },
  {
    name: "Sally A",
    source: "Tripadvisor",
    text: "We loved everything about our stay at Kings' House and received a warm welcome from Miriam, Lesley and the whole team. We stayed in the Deluxe Double Room with a sea view and found it spacious, clean and comfortable, the armchairs in the bay window were an added treat. The Queens Hotel Pub next door served great food for lunch and dinner.",
  },
  {
    name: "Alan G",
    source: "Tripadvisor",
    text: "This was my first visit to the Isle of Man to see family, and I honestly couldn't rate this place highly enough. The room was spotlessly clean, with fresh towels every day, and it was a huge bonus that my dog was welcome too. Right on the promenade with a lovely sea view, perfect for taking the dog for walks along the seafront. The owners and staff were superb throughout.",
  },
  {
    name: "Barbara & Anne",
    source: "Tripadvisor",
    text: "Really lovely guest house, I go to the Isle of Man to see my son often and this is the best place I have stayed. Great room, comfy beds, quiet and peaceful, loved the lounge. Breakfast was amazing. Miriam and Lesley are so friendly, nothing was too much trouble. Will be staying again.",
  },
  {
    name: "James",
    source: "Google",
    text: "A lovely guest house on the promenade. The breakfast is satisfactory, you have a menu to choose from so the lovely and friendly family knows what you want to have. The rooms are basic but comfortable, you have a free TV.",
  },
  {
    name: "Rob Briggs",
    source: "Google",
    text: "Excellent B&B where the owners genuinely care about you and your stay. Our room was spacious with a great view. Location is good and the breakfast was fabulous. Nothing was too much trouble and our hosts even helped out when we arrived early. Highly recommended.",
  },
  {
    name: "J W",
    source: "Google",
    text: "Leslie made us feel so at home that we sometimes woke up in the morning forgetting we are in a B&B! The room was beautiful and the location ideal for restaurants within walking distance.",
  },
  {
    name: "Tee",
    source: "Tripadvisor",
    text: "Great location, owners are most welcoming and accommodating to our needs. Lovely room, clean. Great breakfast, again accommodating to your wants and requirements.",
  },
  {
    name: "Megan J",
    source: "Tripadvisor",
    text: "The staff went above and beyond to look after my partner and I. We have never been treated like family before when staying somewhere new. We will be back again, that's for sure.",
  },
  {
    name: "Philip R",
    source: "Tripadvisor",
    text: "Fantastic stay at Kings' House, 2 adults and the dog. Everything you could possibly want. Hosts Miriam and Robin, accompanied by Lesley, ensure the perfect stay.",
  },
  {
    name: "Sam H",
    source: "Tripadvisor",
    text: "My partner and I had the absolute pleasure of staying at this lovely hotel. We were welcomed with a lovely friendly greeting from Miriam and Leslie. They were very accommodating and considerate of our needs. The breakfasts they make are top notch, it has a real family feel to it.",
  },
  {
    name: "Debby M",
    source: "Tripadvisor",
    text: "Where to start, so friendly, helpful and informative. Location is opposite the sea front along the promenade, close to shops and eateries. Our room was well decorated, spacious, clean and had the most powerful shower, plus tea & coffee facilities, free wifi and a big TV. A secure garage to park your motorbike, a great feature.",
  },
  {
    name: "Heather S",
    source: "Tripadvisor",
    text: "Such a lovely friendly place to stay! From the minute I arrived I felt at home. My room was large with a great sea view, lots of steps to get to the room at the top, but worth it!",
  },
  {
    name: "Catherine K",
    source: "Tripadvisor",
    text: "We were let down with our accommodation when we came to stay on the Isle of Man, thank goodness we found this little gem of a guest house. The room was beautiful (Room 9) with a sea view, spotlessly clean, and the breakfast in the morning was excellent, especially the scrambled eggs.",
  },
  {
    name: "Paul C",
    source: "Tripadvisor",
    text: "We had an excellent 4 night stay at Kings' House for the Southern 100 racing. We had a fantastic sea view with a very large comfortable bed. The breakfasts were great and really set us up for the day.",
  },
  {
    name: "Malcolm B",
    source: "Tripadvisor",
    text: "We were moved to a room with a sea view and the chairs in the bay window were well used throughout our stay. Breakfast was piping hot and mega. If you want a stay in a clean guest house with a super host and a 5-star breakfast, this is the place for you.",
  },
  {
    name: "David E",
    source: "Tripadvisor",
    text: "Had the most wonderful stay here. The breakfasts catered for every whim, I am vegetarian and was catered for beautifully. The room was magnificent with a great view.",
  },
  {
    name: "Glenn K",
    source: "Tripadvisor",
    text: "Traditional B&B, stayed for 6 nights. Room was clean and cosy with all the amenities needed. Excellent breakfast choice and amazing hospitality, perfectly suitable for business, holidays, solo travellers, couples and families.",
  },
  {
    name: "maybelle61",
    source: "Tripadvisor",
    text: "A gem of a guesthouse. We had a beautiful room with doors opening out to a private garden, the rooms are spotless and breakfast was always very good. In a great spot, would highly recommend it to anyone.",
  },
];

export interface BreakfastItem {
  name: string;
  tagline: string;
  description?: string;
  bullets?: string[];
  image: string;
  alt: string;
}

export const breakfastItems: BreakfastItem[] = [
  {
    name: "Full English",
    tagline: "Hearty, classic breakfast favourite",
    description:
      "A classic cooked breakfast with eggs, bacon, sausage, baked beans, grilled tomatoes, mushrooms, and toast.",
    image: "/images/breakfast/b1.jpg",
    alt: "Full English breakfast with egg, bacon, sausage, beans and toast",
  },
  {
    name: "Veggie English",
    tagline: "Delicious and plant-based",
    description:
      "A delicious vegetarian twist on the classic, featuring eggs, vegetarian sausages, baked beans, grilled tomatoes, mushrooms, and toast.",
    image: "/images/breakfast/b2.jpg",
    alt: "Vegetarian cooked breakfast with eggs, veggie sausage, beans and bacon-style strips",
  },
  {
    name: "Avocado & Egg Toast",
    tagline: "Flavourful, and perfectly balanced",
    description: "Creamy avocado with perfectly cooked eggs on toasted bread.",
    image: "/images/breakfast/b3.jpg",
    alt: "Poached eggs and avocado on toasted bread",
  },
  {
    name: "Porridge with Fruits",
    tagline: "A warm and wholesome start to your day",
    description: "Warm and comforting oats topped with fresh seasonal fruit.",
    image: "/images/breakfast/b4.jpg",
    alt: "Porridge topped with fresh berries and kiwi",
  },
  {
    name: "Sweet or Savoury Pancakes",
    tagline: "Like a hug on a plate",
    description:
      "A warm stack of comfort to start your day right. Pancakes your way: sweet delights or savoury bites.",
    image: "/images/breakfast/b5.jpg",
    alt: "Stack of pancakes with caramel and icing sugar",
  },
  {
    name: "Continental",
    tagline: "Light, fresh breakfast favourite",
    description:
      "A lighter European-style breakfast featuring a selection of fresh pastries, croissants, preserves, fruit, yoghurt, cheese, cold meats, and toast or bread, served with tea or coffee.",
    image: "/images/breakfast/hero.jpg",
    alt: "Continental breakfast spread with fresh fruit, pastries and orange juice",
  },
  {
    name: "Lunchboxes",
    tagline: "Fuelled for the day",
    bullets: [
      "Freshly prepared lunchboxes available daily",
      "Includes a refreshing drink",
      "With delicious homemade snacks",
      "Perfect for days out or on-the-go meals",
    ],
    image: "/images/breakfast/b6.jpg",
    alt: "Freshly prepared lunchboxes served picnic-style",
  },
];

export const islandLinks = [
  {
    name: "Visit Isle of Man",
    description: "The official tourism guide, attractions, events, food & drink and island inspiration.",
    href: "https://www.visitisleofman.com/",
  },
  {
    name: "Steam Packet Company",
    description: "Ferries to and from the Isle of Man, sailing into Douglas Sea Terminal.",
    href: "https://www.steam-packet.com/",
  },
  {
    name: "Isle of Man Transport",
    description: "Heritage railways, the Manx Electric Railway, horse trams and island buses.",
    href: "https://www.iombusandrail.im/",
  },
  {
    name: "Isle of Man TT Races",
    description: "The world's greatest road race, the TT Grandstand is just a short walk away.",
    href: "https://www.iomttraces.com/",
  },
  {
    name: "Manx Grand Prix",
    description: "The amateur riders' festival of racing on the legendary Mountain Course.",
    href: "https://manxgrandprix.co.uk/",
  },
  {
    name: "Southern 100",
    description: "The friendly races, road racing in the south of the island each July.",
    href: "https://southern100.com/",
  },
] as const;
