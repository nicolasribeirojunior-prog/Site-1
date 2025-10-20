
'use client';
import { useState, useEffect } from 'react';
import type { MotivationalQuotesOutput } from '@/ai/flows/dynamic-motivational-quotes';
import { generateMotivationalQuotes } from '@/ai/flows/dynamic-motivational-quotes';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

function MotivationalQuotes() {
  const [data, setData] = useState<MotivationalQuotesOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchQuotes() {
      try {
        const result = await generateMotivationalQuotes();
        setData(result);
      } catch (error) {
        console.error('Failed to generate motivational quotes:', error);
        setData({ quotes: ["A jornada de mil milhas começa com um único passo."] });
      } finally {
        setLoading(false);
      }
    }
    fetchQuotes();
  }, []);

  if (loading) {
    return <div className="h-6 w-3/4 bg-muted/50 rounded-md animate-pulse" />;
  }
  
  return (
    <Carousel
      className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"
      plugins={[Autoplay({ delay: 3000, stopOnInteraction: false })]}
      opts={{
        align: "start",
        loop: true,
      }}
    >
      <CarouselContent>
        {data?.quotes.map((quote, index) => (
          <CarouselItem key={index}>
            <p className="text-lg md:text-xl text-center text-foreground/80 italic">
              "{quote}"
            </p>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center justify-center text-center bg-background">
        <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(to_bottom,white_5%,transparent_80%)]"></div>
        <div className="relative z-10 container mx-auto px-4 flex flex-col items-center gap-8">
            <h1 className="text-7xl md:text-9xl lg:text-[10rem] font-black uppercase tracking-tighter">
                Roberto <span className="text-primary">Personal</span>
            </h1>
            <p className="max-w-2xl text-lg md:text-xl text-muted-foreground">
                Transformando corpos e mentalidades através da disciplina e treinos personalizados.
            </p>
            <div className="mt-8">
                <MotivationalQuotes />
            </div>
        </div>
    </section>
  );
}
