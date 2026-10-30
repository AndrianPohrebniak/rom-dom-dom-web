import { Header, Footer, PhoneFab } from "@/components/layout";
import { LeadDialog } from "@/components/lead/lead-dialog";
import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { TheoryPricing } from "@/components/sections/theory-pricing";
import { PracticePricing } from "@/components/sections/practice-pricing";
import { HowItWorks } from "@/components/sections/how-it-works";
import { AppSection } from "@/components/sections/app";
import { Instructors } from "@/components/sections/instructors";
import { Fleet } from "@/components/sections/fleet";
// import { Faq } from "@/components/sections/faq";
import { LeadForm } from "@/components/sections/lead-form";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Stats />
        <TheoryPricing />
        <PracticePricing />
        <HowItWorks />
        <AppSection />
        <Instructors />
        <Fleet />
        {/* <Faq /> */}
        <LeadForm />
      </main>
      <Footer />
      <PhoneFab />
      <LeadDialog />
    </>
  );
}
