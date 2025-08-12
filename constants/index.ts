import { PropertyProps } from "../interfaces";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Cozy Cottage",
    rating: 4.8,
    address: { city: "Paris", country: "France" },
    image: "/assets/house-image.jpg",
    images: ["/assets/house1.jpg", "/assets/house2.jpg"],
    description: "A beautiful cottage in the heart of Paris.",
    category: ["Wi-Fi", "Kitchen", "Free parking"],
    price: 120,
    reviews: [
      {
        name: "John Doe",
        avatar: "/assets/user1.jpg",
        rating: 5,
        comment: "Amazing stay! Highly recommend.",
      },
    ],
  },
];
