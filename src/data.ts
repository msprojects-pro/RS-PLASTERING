import { ServiceItem, GalleryItem, TestimonialItem } from "./types";

export const BUSINESS_INFO = {
  name: "RS Plastering",
  tagline: "Reliable affordable plastering done right.",
  phone: "07530 712879",
  phoneFormatted: "07530 712879",
  email: "rsplasteringmidlands@gmail.com", // Professional placeholder email
  address: "Walsall & Brownhills, West Midlands, UK",
  areasCovered: [
    "Walsall",
    "Brownhills",
    "Aldridge",
    "Lichfield",
    "Bloxwich",
    "Pelsall",
    "Clayhanger",
    "Shenstone",
    "Cannock",
    "Sutton Coldfield"
  ],
  yearsExperience: "2+",
  aboutText: "I'm a young plasterer based in Walsall / Brownhills with 2 years of professional experience. I'm exceptionally clean, tidy, and take immense pride in delivering a perfectly smooth finish. Built on the core values of fair, transparent pricing and honest work, I handle projects of any scale—no job is too small.",
  whyChooseUs: [
    {
      title: "Clean & Tidy Work",
      description: "We protect your carpets, floors, and furniture with heavy-duty dust sheets, leaving your home spotless."
    },
    {
      title: "Built on Perfection",
      description: "Taking genuine pride in a flat, glass-smooth finish on every wall and ceiling."
    },
    {
      title: "Fair & Honest Pricing",
      description: "Transparent, itemized quotes with no hidden costs. Honest rates for exceptional workmanship."
    },
    {
      title: "No Job Too Small",
      description: "From repairing a small patch of damaged drywall to plastering a whole house, we've got you covered."
    }
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    id: "skimming",
    title: "Skimming & Plastering",
    description: "Professional multi-finish skimming on walls and ceilings to achieve a glass-smooth surface ready for painting or wallpapering.",
    iconName: "Paintbrush"
  },
  {
    id: "boarding",
    title: "Plasterboarding & Drylining",
    description: "Expert boarding of brickwork, ceilings, and timber frames. Includes dot-and-dab, stud wall boarding, and tape/joint prep.",
    iconName: "Layers"
  },
  {
    id: "artex",
    title: "Artex Cover-ups",
    description: "Say goodbye to dated, stippled ceilings. We safely flatten and skim over old Artex patterns for a sleek, modern finish.",
    iconName: "EyeOff"
  },
  {
    id: "renovations",
    title: "House Renovations",
    description: "Full plastering support for your home renovation projects. Knock-throughs, extensions, bedroom updates, and open-plan skimming.",
    iconName: "Home"
  },
  {
    id: "garden-rooms",
    title: "Garden Rooms & Offices",
    description: "Complete interior boarding, insulation, and skimming services to turn your outbuildings and garden cabins into luxury livable spaces.",
    iconName: "Compass"
  },
  {
    id: "repairs",
    title: "Repairs & Maintenance",
    description: "Patchwork repairs, water damage restoration, fixing cracks, and replacing old blown plaster after plumbing or electrical rewires.",
    iconName: "Wrench"
  },
  {
    id: "rendering",
    title: "Rendering Services",
    description: "Internal backing coats (like sand & cement or hardwall) and external rendering to protect and beautify your property's brickwork.",
    iconName: "Shield"
  },
  {
    id: "ceiling-wall",
    title: "Ceiling & Wall Renovation",
    description: "Replacing sagging ceilings, overboarding old lath and plaster, and restructuring walls to revive tired rooms.",
    iconName: "Grid"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Flawless Hand Plastering in Progress",
    category: "Skimming",
    imageUrl: "/images/plastering_work_1782297376230.jpg"
  },
  {
    id: "gal-2",
    title: "Pristine Living Room Finish",
    category: "Living Room",
    imageUrl: "/images/hero_background_1782297347792.jpg"
  },
  {
    id: "gal-3",
    title: "Premium Garden Room Plastering",
    category: "Garden Rooms",
    imageUrl: "/images/garden_room_1782297395038.jpg"
  },
  {
    id: "gal-4",
    title: "Smooth Ceiling and Spotlights Preparation",
    category: "Ceilings",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600"
  },
  {
    id: "gal-5",
    title: "Plasterboard Boarding and Drylining Prep",
    category: "Boarding",
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600"
  },
  {
    id: "gal-6",
    title: "Perfect Flat Finish, Ready for Paint",
    category: "Skimming",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Mark T.",
    location: "Walsall",
    rating: 5,
    text: "Absolutely brilliant job. Rhys was neat, tidy, and the finish on our living room ceiling is smooth as glass. Covered up some horrible old Artex with zero mess. Highly recommended!",
    date: "June 2026"
  },
  {
    id: "test-2",
    name: "Sarah D.",
    location: "Brownhills",
    rating: 5,
    text: "Rhys plastered our new garden office. Friendly lad, turned up on time, gave a very fair quote and did an impeccable job. Will definitely use RS Plastering again.",
    date: "May 2026"
  },
  {
    id: "test-3",
    name: "James R.",
    location: "Aldridge",
    rating: 5,
    text: "Fair play to Rhys, he did a fantastic job skimming our bedroom walls. Super tidy worker, laid down dust sheets everywhere, and left the room spotless. Extremely polite and hard-working.",
    date: "April 2026"
  },
  {
    id: "test-4",
    name: "Linda H.",
    location: "Cannock",
    rating: 5,
    text: "Needed some plasterboard repaired after an electrical rewire. Small job but Rhys sorted it within a couple of days. Excellent communication and very honest price.",
    date: "June 2026"
  }
];
