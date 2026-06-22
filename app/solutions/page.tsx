import type { Metadata } from "next";
import SolutionsPage from "@/components/solutions/SolutionsPage";

export const metadata: Metadata = {
  title: "Solutions | IITIL",
  description:
    "Explore IITIL's comprehensive technology solutions including data intelligence, AI, cloud services, DevOps, cybersecurity, and industry-focused digital transformation solutions.",
};

export default function Solutions() {
  return <SolutionsPage />;
}
