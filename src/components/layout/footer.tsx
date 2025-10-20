
import { Instagram, Mail, Phone } from 'lucide-react';

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com', 'aria-label': 'Instagram', target: '_blank' },
  { icon: Phone, href: 'https://wa.me/5511972281006', 'aria-label': 'WhatsApp', target: '_blank' },
  { icon: Mail, href: 'mailto:contato@robertofitness.com', 'aria-label': 'Email' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border/10 py-8">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <div className="flex justify-center items-center gap-6 mb-4">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              aria-label={link['aria-label']}
              target={link.target || '_self'}
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              <link.icon size={20} />
            </a>
          ))}
        </div>
        <p className="text-sm mb-2">
          © {currentYear} Roberto Personal – Todos os direitos reservados.
        </p>
        <a
          href="#inicio"
          className="text-sm text-primary hover:underline"
        >
          Voltar ao topo
        </a>
      </div>
    </footer>
  );
}
