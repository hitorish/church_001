import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Sermons } from "@/components/Sermons";
import { Announcements } from "@/components/Announcements";
import { Gallery } from "@/components/Gallery";
import { FirstVisit } from "@/components/FirstVisit";
import { Contact } from "@/components/Contact";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <About />
      <Services />
      <Sermons />
      <Announcements />
      <Gallery />
      <FirstVisit />
      <Contact />
    </>
  );
}
