import type { Metadata } from "next";
import ReachUsPage from "@/components/reach-us/ReachUsPage";

export const metadata: Metadata = {
  title: "Reach Us | IITIL",
  description:
    "Connect with IITIL to discuss your technology, data intelligence, cloud, AI, and digital transformation requirements. Schedule a consultation with our experts today.",
};

export default function ReachUs() {
  return <ReachUsPage />;
}
