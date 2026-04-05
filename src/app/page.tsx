import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { VideoSection } from '@/components/VideoSection';
import { DashboardShowcase } from '@/components/DashboardShowcase';
import { Services } from '@/components/Services';
import { Projects } from '@/components/Projects';
import { Team } from '@/components/Team';
import { TechStack } from '@/components/TechStack';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-base-200 text-base-content font-sans">
      <Navbar />
      <main>
        <Hero />
        <VideoSection />
        <DashboardShowcase />
        <Services />
        <Projects />
        <TechStack />
        <Team />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
