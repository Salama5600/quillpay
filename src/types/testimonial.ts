import type { ImageAsset } from "@/types/image";

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  location: string;
  resultChip: string;
  rating: number;
  avatar: ImageAsset;
};
