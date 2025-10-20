import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Feedbacks from '@/components/sections/feedbacks';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <>
      <Header />
      <main className="animate-in fade-in duration-500">
        <Hero />
        <About />
        <Feedbacks />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
