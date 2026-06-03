import { HeroSection } from "@/components/home/HeroSection";
import { ConsultationForm } from "@/components/shared/ConsultationForm";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { DoctorPreview } from "@/components/home/DoctorPreview";
import { Conditions } from "@/components/home/Conditions";
import { Treatments } from "@/components/home/Treatments";

export default function Home() {
  return (
    <>
      <HeroSection />
      
      <section className="py-20 relative bg-white" id="book-consultation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationForm />
        </div>
      </section>

      <WhyChooseUs />
      <DoctorPreview />
      <Conditions />
      <Treatments />
    </>
  );
}
