import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CropsLibrary } from "@/components/crops-library";

export const metadata = {
  title: "Crop Library | AgriAdvisor",
  description: "Explore our comprehensive database of crops with detailed growing conditions and farming tips.",
};

export default function CropsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <CropsLibrary />
      <Footer />
    </main>
  );
}
