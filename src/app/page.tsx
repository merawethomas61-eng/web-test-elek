import { Hero } from "@/components/Hero";
import { Partners } from "@/components/Partners";
import { ServiceCards } from "@/components/ServiceCards";
import { TrustBand } from "@/components/TrustBand";

export default function Home() {
  return (
    <>
      <Hero />
      <ServiceCards />
      <Partners />
      <TrustBand />
    </>
  );
}
