import building2 from "../assets/building2.jpg";
import building3 from "../assets/building3.jpg";
import hero from "../assets/hero.png";

export const projects = [
  {
    id: "green-heights",

    status: "completed", // completed | ongoing | upcoming

    name: "Green Heights",

    location: "Vijayawada",

    shortDescription:
      "Premium gated community with modern living.",
    
    fullDescription:
      "Green Heights is a thoughtfully planned residential community offering spacious homes, landscaped gardens, modern lifestyle amenities and easy access to schools, hospitals and highways.",

    heroImage: building2,

    units: 120,

    pricePerSqft: 4200,

    brochure: "/brochures/green-heights.pdf",
    embedmap:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3827.2082957270295!2d80.56136737492469!3d16.414244284316332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35f6b505eda9a7%3A0x78bc4cda0a07679e!2sMayuri%20Tech%20Park!5e0!3m2!1sen!2sin!4v1775315842044!5m2!1sen!2sin",

    amenities: [
      { name: "Swimming Pool", icon: "pool" },
      { name: "Gymnasium", icon: "gym" },
      { name: "Club House", icon: "club" },
      { name: "Children Play Area", icon: "play" },
      { name: "24/7 Security", icon: "security" }
    ],

    floorPlans: [
      {
        type: "2 BHK",
        image: building2,
        file: "/plans/2bhk.pdf"
      },
      {
        type: "3 BHK",
        image: building3,
        file: "/plans/3bhk.pdf"
      }
    ],

    gallery: [
      building2,
      building2,
      building2
    ]
  },
  {
    id: "green-heights",

    status: "ongoing", // completed | ongoing | upcoming

    name: "Green Heights",

    location: "Vijayawada",

    shortDescription:
      "Premium gated community with modern living.",
    
    fullDescription:
      "Green Heights is a thoughtfully planned residential community offering spacious homes, landscaped gardens, modern lifestyle amenities and easy access to schools, hospitals and highways.",

    heroImage: building2,

    units: 120,

    pricePerSqft: 4200,

    brochure: "/brochures/green-heights.pdf",

    amenities: [
      { name: "Swimming Pool", icon: "pool" },
      { name: "Gymnasium", icon: "gym" },
      { name: "Club House", icon: "club" },
      { name: "Children Play Area", icon: "play" },
      { name: "24/7 Security", icon: "security" }
    ],

    floorPlans: [
      {
        type: "2 BHK",
        image: "/images/plans/2bhk.jpg",
        file: "/plans/2bhk.pdf"
      },
      {
        type: "3 BHK",
        image: "/images/plans/3bhk.jpg",
        file: "/plans/3bhk.pdf"
      }
    ],

    gallery: [
      "/images/gallery/1.jpg",
      "/images/gallery/2.jpg",
      "/images/gallery/3.jpg"
    ]
  },

  {
    id: "green-heights",

    status: "upcoming", // completed | ongoing | upcoming

    name: "Green Heights",

    location: "Vijayawada",

    shortDescription:
      "Premium gated community with modern living.",
    
    fullDescription:
      "Green Heights is a thoughtfully planned residential community offering spacious homes, landscaped gardens, modern lifestyle amenities and easy access to schools, hospitals and highways.",

    heroImage: building2,

    units: 120,

    pricePerSqft: 4200,

    brochure: "/brochures/green-heights.pdf",

    amenities: [
      { name: "Swimming Pool", icon: "pool" },
      { name: "Gymnasium", icon: "gym" },
      { name: "Club House", icon: "club" },
      { name: "Children Play Area", icon: "play" },
      { name: "24/7 Security", icon: "security" }
    ],

    floorPlans: [
      {
        type: "2 BHK",
        image: "/images/plans/2bhk.jpg",
        file: "/plans/2bhk.pdf"
      },
      {
        type: "3 BHK",
        image: "/images/plans/3bhk.jpg",
        file: "/plans/3bhk.pdf"
      }
    ],

    gallery: [
      "/images/gallery/1.jpg",
      "/images/gallery/2.jpg",
      "/images/gallery/3.jpg"
    ]
  },

  {
    id: "green-heights",

    status: "completed", // completed | ongoing | upcoming

    name: "Green Heights",

    location: "Vijayawada",

    shortDescription:
      "Premium gated community with modern living.",

    fullDescription:
      "Green Heights is a thoughtfully planned residential community offering spacious homes, landscaped gardens, modern lifestyle amenities and easy access to schools, hospitals and highways.",

    heroImage: building2,

    units: 120,

    pricePerSqft: 4200,

    brochure: "/brochures/green-heights.pdf",

    amenities: [
      { name: "Swimming Pool", icon: "pool" },
      { name: "Gymnasium", icon: "gym" },
      { name: "Club House", icon: "club" },
      { name: "Children Play Area", icon: "play" },
      { name: "24/7 Security", icon: "security" }
    ],

    floorPlans: [
      {
        type: "2 BHK",
        image: "/images/plans/2bhk.jpg",
        file: "/plans/2bhk.pdf"
      },
      {
        type: "3 BHK",
        image: "/images/plans/3bhk.jpg",
        file: "/plans/3bhk.pdf"
      }
    ],

    gallery: [
      "/images/gallery/1.jpg",
      "/images/gallery/2.jpg",
      "/images/gallery/3.jpg"
    ]
  }
];