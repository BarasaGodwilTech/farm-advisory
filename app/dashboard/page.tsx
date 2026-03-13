import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Dashboard } from "@/components/dashboard";

export const metadata = {
  title: "Dashboard | AgriAdvisor",
  description: "View agricultural insights, crop statistics, and farming analytics.",
};

export default function DashboardPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Dashboard />
      <Footer />
    </main>
  );
}
