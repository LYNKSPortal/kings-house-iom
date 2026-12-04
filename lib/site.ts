export const site = {
  name: "Kings' House",
  domain: "https://www.kingshouse.im",
  description:
    "Kings' House is a historic Georgian guest house on Queens Promenade, Douglas, Isle of Man, 14 individually decorated en-suite rooms with sea or garden views, warm hospitality and a celebrated breakfast.",
  bookingUrl: "/book",
  externalBookingUrl: "https://book.kingshouse.im/en-GB/rooms",
  phone: {
    mobile: { label: "+44 (0)785 8082 882", href: "tel:+447858082882" },
    landline: { label: "+44 (0)1624 620829", href: "tel:+441624620829" },
  },
  email: "bookings@kingshouse.im",
  eventsEmail: "events@kingshouse.im",
  address: {
    lines: ["Queens Promenade", "Douglas, Isle of Man", "IM2 4NL"],
  },
  checkIn: "From 2:00 pm",
  checkOut: "Until 11:00 am",
  hosts: "Miriam & Robin",
  social: {
    instagram: "https://www.instagram.com/kingshousedouglas/",
    facebook: "https://www.facebook.com/profile.php?id=61575129640637",
  },
  founded: "c. 1822",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/breakfast", label: "Breakfast" },
  { href: "/amenities", label: "Amenities" },
  { href: "/history", label: "History" },
  { href: "/isle-of-man", label: "Isle of Man" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
] as const;
