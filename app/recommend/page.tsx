import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CropAdvisorForm } from "@/components/crop-advisor-form";

export const metadata = {
  title: "Crop Advisor | AgriAdvisor",
  description: "Get personalized crop recommendations based on your soil and climate conditions.",
};

export default function RecommendPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-8">
        <CropAdvisorForm />
      </div>
      <Footer />
    </main>
  );
}
