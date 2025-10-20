
import { Instagram, Mail, Phone } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';

const socialLinks = [
  { icon: Instagram, href: '#', 'aria-label': 'Instagram' },
  { icon: Phone, href: '#', 'aria-label': 'WhatsApp' },
  { icon: Mail, href: '#', 'aria-label': 'Email' },
];

export default function Contact() {
  return (
    <section id="contato" className="py-20 md:py-32 bg-red-950/80 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Entre em Contato
          </h2>
          <p className="text-lg text-red-200 mb-12">
            Pronto para começar sua transformação? Envie uma mensagem.
          </p>
        </div>
        <div className="max-w-xl mx-auto">
          <ContactForm />
          <div className="mt-12 flex justify-center items-center gap-8">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                aria-label={link['aria-label']}
                className="text-red-200 hover:text-white hover:scale-110 transition-all duration-300"
              >
                <link.icon size={28} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
