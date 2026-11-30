import type { Metadata } from "next";
import { TestimonialsView } from "@/components/testimonials-view";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Sample KARM Finance borrower stories across secured facilities.",
};

export default function TestimonialsPage() {
  return <TestimonialsView />;
}
