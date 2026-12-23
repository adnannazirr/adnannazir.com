import type { Metadata } from "next";
import { Hero } from "@/components/hero/Hero";
import { Loader } from "@/components/hero/Loader";
import { Contact } from "@/components/sections/Contact";
import { Intro } from "@/components/sections/Intro";
import { Journey } from "@/components/sections/Journey";
import { Lab } from "@/components/sections/Lab";
import { Philosophy } from "@/components/sections/Philosophy";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Services } from "@/components/sections/Services";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Loader />
      <Hero />
      <Intro />
      <SelectedWork />
      <Services />
      <Journey />
      <Lab />
      <Philosophy />
      <Contact />
    </>
  );
}
