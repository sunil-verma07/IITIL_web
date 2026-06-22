import type { Metadata } from "next";
import AboutPage from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About Us | IITIL",
  description:
    "Learn how IITIL helps organizations transform data into intelligent business outcomes through advanced analytics, AI, cloud technologies, and enterprise solutions.",
};

export default function About() {
  return <AboutPage />;
}
