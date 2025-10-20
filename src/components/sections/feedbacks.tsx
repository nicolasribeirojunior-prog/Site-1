
"use client";

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { cn } from '@/lib/utils';


const allFeedbacks = [
  { name: 'Maria L.', text: 'O Roberto mudou completamente meu estilo de vida. Hoje sou outra pessoa!' },
  { name: 'Carlos M.', text: 'Os treinos são intensos, personalizados e realmente trazem resultado.' },
  { name: 'Fernanda R.', text: 'Acompanhamento incrível! Sempre motivando e ajustando cada detalhe.' },
  { name: 'João P.', text: 'Melhor personal que já tive. Foco total e conhecimento de sobra.' },
  { name: 'Luciana D.', text: 'Em 6 meses com o Roberto, perdi 12kg e ganhei muita confiança.' },
  { name: 'Marcos A.', text: 'Treinos que realmente fazem diferença. Super recomendo.' },
  { name: 'Patrícia T.', text: 'Ele entende o limite de cada pessoa e sabe extrair o melhor.' },
  { name: 'Gustavo V.', text: 'Trabalhar com ele é ter resultado e motivação todos os dias.' },
  { name: 'Bianca F.', text: 'A energia do Roberto é contagiante! Me fez amar treinar.' },
  { name: 'Renato C.', text: 'Acompanhamento técnico e humano. Um profissional exemplar.' },
  { name: 'Ana S.', text: 'Resultados visíveis em pouco tempo. Profissionalismo ímpar.' },
  { name: 'Pedro B.', text: 'Didática excelente e treinos que desafiam na medida certa.' },
  { name: 'Sofia G.', text: 'Paciência e dedicação definem o Roberto. Recomendo de olhos fechados.' },
  { name: 'Lucas F.', text: 'Superou minhas expectativas. Os resultados falam por si.' },
  { name: 'Juliana P.', text: 'Consegui atingir metas que achava impossíveis. Gratidão!' },
  { name: 'Ricardo A.', text: 'Um verdadeiro mentor, não apenas um personal trainer.' },
  { name: 'Camila T.', text: 'Treinar com o Roberto é um investimento em saúde e bem-estar.' },
  { name: 'Daniel M.', text: 'Técnica apurada e um olhar atento para cada movimento.' },
  { name: 'Laura V.', text: 'Motivação e energia que contagiam. Os treinos voam!' },
  { name: 'Felipe N.', text: 'Transformou minha relação com a atividade física. Sou muito mais ativo hoje.' },
];

export default function Feedbacks() {
    const [isOpen, setIsOpen] = useState(false)
  const initialFeedbacks = allFeedbacks.slice(0, 10);
  const remainingFeedbacks = allFeedbacks.slice(10);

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
