import { images } from "@/data/images";
import type { Testimonial } from "@/types/testimonial";

export const testimonialsData = {
  overline: "Loved by freelancers",
  title: "Freelancers get paid faster with Quillpay",
  items: [
    {
      id: "maya-okafor",
      quote:
        "My invoices finally look as polished as my design work. Clients comment on it, and I get paid days earlier than before.",
      name: "Maya Okafor",
      role: "Freelance UX Designer",
      location: "Brooklyn, NY",
      resultChip: "Branded invoices",
      rating: 5,
      avatar: images.testimonials.maya,
    },
    {
      id: "daniel-reyes",
      quote:
        "I log my hours during the month and turn them into an invoice in one click. It saves me an evening of admin every month.",
      name: "Daniel Reyes",
      role: "Freelance Full-Stack Developer",
      location: "Denver, CO",
      resultChip: "Saves an evening a month",
      rating: 5,
      avatar: images.testimonials.daniel,
    },
    {
      id: "priya-nair",
      quote:
        "The automatic reminders are a lifesaver. I never have to send an awkward follow-up email again.",
      name: "Priya Nair",
      role: "Brand Consultant",
      location: "Seattle, WA",
      resultChip: "No more chasing",
      rating: 5,
      avatar: images.testimonials.priya,
    },
  ] satisfies Testimonial[],
};
