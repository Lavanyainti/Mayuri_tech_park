import greenvalley from "../assets/gallery/greenvalley.jpg";
import luxuryheights from "../assets/gallery/luxuryhights.jpg";

export const gallerydata = [
  {
    id: "green-heights",
    status: "completed",
    name: "Green Heights",
    gallery: [
      { image: greenvalley, category: "exterior" },
      { image: greenvalley, category: "interior" },
      { image: greenvalley, category: "exterior" },
      { image: greenvalley, category: "interior" },
      { image: greenvalley, category: "exterior" },
      { image: greenvalley, category: "interior" },
      { image: greenvalley, category: "exterior" },
      { image: greenvalley, category: "interior" },
      { image: greenvalley, category: "interior" },
    ],
  },

  {
    id: "leight-valley", // ✅ UNIQUE
    status: "ongoing",
    name: "Leight Valley",
    gallery: [
      { image: luxuryheights, category: "exterior" },
      { image: luxuryheights, category: "interior" },
      { image: luxuryheights, category: "exterior" },
      { image: luxuryheights, category: "interior" },
      { image: luxuryheights, category: "exterior" },
      { image: luxuryheights, category: "interior" },
      { image: luxuryheights, category: "exterior" },
      { image: luxuryheights, category: "interior" },
      { image: luxuryheights, category: "interior" },
    ],
  },

  {
    id: "green-heights-phase-2", // ✅ UNIQUE
    status: "completed",
    name: "Green Heights Phase 2",
    gallery: [
      { image: luxuryheights, category: "exterior" },
      { image: greenvalley, category: "interior" },
      { image: greenvalley, category: "exterior" },
      { image: greenvalley, category: "interior" },
      { image: greenvalley, category: "exterior" },
      { image: greenvalley, category: "interior" },
      { image: greenvalley, category: "exterior" },
      { image: greenvalley, category: "interior" },
      { image: greenvalley, category: "interior" },
    ],
  },
];