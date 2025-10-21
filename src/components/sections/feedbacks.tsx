
"use client";

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, Star } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { cn } from '@/lib/utils';


const allFeedbacks = [
  { name: 'Maria', text: 'O Roberto mudou completamente meu estilo de vida. Hoje sou outra pessoa!' },
  { name: 'Carlos', text: 'Os treinos são intensos, personalizados e realmente trazem resultado.' },
  { name: 'Fernanda', text: 'Acompanhamento incrível! Sempre motivando e ajustando cada detalhe.' },
  { name: 'João', text: 'Melhor personal que já tive. Foco total e conhecimento de sobra.' },
  { name: 'Luciana', text: 'Em 6 meses com o Roberto, perdi 12kg e ganhei muita confiança.' },
  { name: 'Marcos', text: 'Treinos que realmente fazem diferença. Super recomendo.' },
  { name: 'Patrícia', text: 'Ele entende o limite de cada pessoa e sabe extrair o melhor.' },
  { name: 'Gustavo', text: 'Trabalhar com ele é ter resultado e motivação todos os dias.' },
  { name: 'Bianca', text: 'A energia do Roberto é contagiante! Me fez amar treinar.' },
  { name: 'Renato', text: 'Acompanhamento técnico e humano. Um profissional exemplar.' },
  { name: 'Ana', text: 'Resultados visíveis em pouco tempo. Profissionalismo ímpar.' },
  { name: 'Pedro', text: 'Didática excelente e treinos que desafiam na medida certa.' },
  { name: 'Sofia', text: 'Paciência e dedicação definem o Roberto. Recomendo de olhos fechados.' },
  { name: 'Lucas', text: 'Superou minhas expectativas. Os resultados falam por si.' },
  { name: 'Juliana', text: 'Consegui atingir metas que achava impossíveis. Gratidão!' },
  { name: 'Ricardo', text: 'Um verdadeiro mentor, não apenas um personal trainer.' },
  { name: 'Camila', text: 'Treinar com o Roberto é um investimento em saúde e bem-estar.' },
  { name: 'Daniel', text: 'Técnica apurada e um olhar atento para cada movimento.' },
  { name: 'Laura', text: 'Motivação e energia que contagiam. Os treinos voam!' },
  { name: 'Felipe', text: 'Transformou minha relação com a atividade física. Sou muito mais ativo hoje.' },
  { name: 'Beatriz', text: 'Me ajudou a superar uma lesão e voltar a treinar com segurança.' },
  { name: 'Thiago', text: 'O plano alimentar junto com o treino foi o diferencial. Recomendo!' },
  { name: 'Isabela', text: 'Nunca pensei que gostaria tanto de musculação. Obrigada, Roberto!' },
  { name: 'Rodrigo', text: 'Um profissional que inspira confiança desde o primeiro dia.' },
  { name: 'Vanessa', text: 'Didática e treinos que desafiam na medida certa. Excelente!' },
];

const FiveStars = () => (
    <div className="flex gap-1 text-yellow-400 mb-2">
        {Array(5).fill(0).map((_, i) => (
            <Star key={i} size={16} fill="currentColor" />
        ))}
    </div>
)

export default function Feedbacks() {
    const [isOpen, setIsOpen] = useState(false)
  const initialFeedbacks = allFeedbacks.slice(0, 9);
  const remainingFeedbacks = allFeedbacks.slice(9);

  return (
    <section id="feedbacks" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-12">
          O Que Dizem Meus <span className="text-primary">Alunos</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initialFeedbacks.map((feedback, index) => (
            <Card key={index} className="bg-card text-card-foreground border-border/50 shadow-lg hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300">
              <CardContent className="p-6 text-left">
                <FiveStars />
                <p className="italic text-foreground/90">"{feedback.text}"</p>
                <p className="mt-4 font-bold text-primary text-right">- {feedback.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="mt-6">
          <CollapsibleContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {remainingFeedbacks.map((feedback, index) => (
                 <Card key={index} className="bg-card text-card-foreground border-border/50 shadow-lg hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300">
                    <CardContent className="p-6 text-left">
                    <FiveStars />
                    <p className="italic text-foreground/90">"{feedback.text}"</p>
                    <p className="mt-4 font-bold text-primary text-right">- {feedback.name}</p>
                    </CardContent>
                </Card>
              ))}
            </div>
          </CollapsibleContent>
          <div className="mt-12">
            <CollapsibleTrigger asChild>
                <Button variant="outline" size="lg" className="group">
                    {isOpen ? 'Mostrar Menos' : 'Mostrar Mais'}
                    <ChevronDown className={cn("ml-2 h-4 w-4 transition-transform duration-300", isOpen && "rotate-180")} />
                </Button>
            </CollapsibleTrigger>
          </div>
        </Collapsible>
      </div>
    </section>
  );
}
