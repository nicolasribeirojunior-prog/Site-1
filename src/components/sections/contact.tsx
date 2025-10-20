import { ContactForm } from '@/components/contact-form';

export default function Contact() {
  return (
    <section id="contato" className="py-20 md:py-32 bg-destructive text-destructive-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Entre em Contato
          </h2>
          <p className="text-lg text-white/90 mb-12">
            Pronto para começar sua transformação? Envie uma mensagem.
          </p>
        </div>
        <div className="max-w-xl mx-auto">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
