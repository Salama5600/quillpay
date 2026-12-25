import type { ImageAsset } from "@/types/image";

export const images = {
  heroAvatars: [
    {
      src: "/src/assets/images/hero_avatar_one_1797612059745.jpg",
      alt: "Portrait of a smiling freelance graphic designer in a sunlit home studio",
      width: 512,
      height: 512,
    },
    {
      src: "/src/assets/images/hero_avatar_two_1797612060064.jpg",
      alt: "Portrait of a freelance software developer smiling beside his laptop",
      width: 512,
      height: 512,
    },
    {
      src: "/src/assets/images/hero_avatar_three_1797612058907.jpg",
      alt: "Portrait of a freelance writer smiling by a bright apartment window",
      width: 512,
      height: 512,
    },
    {
      src: "/src/assets/images/hero_avatar_four_1797612060353.jpg",
      alt: "Portrait of a freelance photographer holding a camera in a bright studio",
      width: 512,
      height: 512,
    },
    {
      src: "/src/assets/images/hero_avatar_five_1797612061066.jpg",
      alt: "Portrait of a smiling freelance video editor in her modern home office",
      width: 512,
      height: 512,
    },
  ] satisfies ImageAsset[],
  testimonials: {
    maya: {
      src: "/src/assets/images/testimonial_maya_1797612075102.jpg",
      alt: "Portrait of Maya Okafor, freelance UX designer in Brooklyn, NY",
      width: 512,
      height: 512,
    },
    daniel: {
      src: "/src/assets/images/testimonial_daniel_1797612074640.jpg",
      alt: "Portrait of Daniel Reyes, freelance full-stack developer in Denver, CO",
      width: 512,
      height: 512,
    },
    priya: {
      src: "/src/assets/images/testimonial_priya_1797612072985.jpg",
      alt: "Portrait of Priya Nair, brand consultant in Seattle, WA",
      width: 512,
      height: 512,
    },
  } satisfies Record<"maya" | "daniel" | "priya", ImageAsset>,
  problemDesk: {
    src: "/src/assets/images/problem_desk_1797612074073.jpg",
    alt: "Freelancer sitting overwhelmed at a home office desk surrounded by paper invoices, folders, and a laptop",
    width: 1200,
    height: 900,
  } satisfies ImageAsset,
  ctaRelaxed: {
    src: "/src/assets/images/cta_relaxed_1797612080689.jpg",
    alt: "Relaxed freelancer smiling with a cup of coffee beside her laptop in a sunlit home office",
    width: 1200,
    height: 900,
  } satisfies ImageAsset,
};
