import { Intro } from "@/sections/intro/Intro";
import { Career } from "@/sections/career/Career";
import { Contact } from "@/sections/contact/Contact";
import Nav from "@/components/ui/Nav";
import MissionRail from "@/components/ui/MissionRail";

export default function Home() {
  return (
    <main className="w-full flex-col">
      <Nav />
      <MissionRail />
      <Intro />
      <Career />
      <Contact />
    </main>
  );
}
