import { About } from '@/components/About';
import { Achievements } from '@/components/Achievements';
import { Contact } from '@/components/Contact';
import { Hero } from '@/components/Hero';
import { Portfolio } from '@/components/Portfolio';
import { Services } from '@/components/Services';
import { Skills } from '@/components/Skills';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Portfolio />
      <About />
      <Services />
      <Skills />
      <Achievements />
      <Contact />
    </main>
  );
}
