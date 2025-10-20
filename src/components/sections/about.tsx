
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function About() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'roberto-profile');

  return (
    <section id="sobre-mim" className="relative py-20 md:py-32 text-gray-800 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 animated-gradient -z-10"></div>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
            {profileImage && (
              <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                fill
                className="object-cover"
                data-ai-hint={profileImage.imageHint}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900">
              Quem <span className="text-primary">Sou Eu</span>
            </h2>
            <div className="space-y-4 text-base md:text-lg text-gray-600">
                <p>
                    Sou Roberto, personal trainer e preparador físico com quase 10 anos de experiência no mundo fitness. Sou formado em Educação Física pela Universidade de São Paulo (USP), uma das instituições mais renomadas do país.
                </p>
                <p>
                    Há 2 anos trabalho de forma independente, oferecendo treinos personalizados, consultoria de performance e acompanhamento completo para alunos que buscam transformação corporal, melhora da saúde e qualidade de vida.
                </p>
                <p>
                    Ao longo da minha trajetória, ajudei centenas de pessoas a conquistarem seus objetivos através de treinos eficazes, disciplina e motivação constante.
                </p>
                 <p className="font-bold text-gray-800">
                    Meu propósito é inspirar e transformar — não apenas corpos, mas também mentalidades.
                </p>
            </div>
            <div className="mt-4">
              <a href="#contato">
                <Button size="lg" className="glow-on-hover font-bold text-base">
                  Saiba Mais
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
