import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { Showcase } from '@/components/sections/showcase';
import { Services } from '@/components/sections/services';
import { Steps } from '@/components/sections/steps';
import { Contact } from '@/components/sections/contact';
import { JsonLd } from '@/components/json-ld';
import { organizationJsonLd } from '@/lib/structured-data';

export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Navbar />
      <main>
        <Hero />
        <Showcase />
        <Services />
        <Steps />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
