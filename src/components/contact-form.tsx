
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from "@/app/actions";
import { useFormState } from "react-dom";
import { useEffect } from "react";

const formSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres."),
  email: z.string().email("Por favor, insira um email válido."),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres."),
});

const initialState = {
    message: "",
};

export function ContactForm() {
  const { toast } = useToast();
  const [state, formAction] = useFormState(submitContactForm, initialState);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  useEffect(() => {
    if (state?.message === 'success') {
      toast({
        title: "Mensagem Enviada!",
        description: "Obrigado pelo contato. Retornarei em breve.",
      });
      form.reset();
    } else if (state?.message === 'error') {
       toast({
        title: "Erro ao Enviar",
        description: "Houve um problema ao enviar sua mensagem. Tente novamente.",
        variant: "destructive",
      });
    }
  }, [state, toast, form]);


  return (
    <Form {...form}>
      <form action={formAction} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="Nome" {...field} className="bg-white/90 text-gray-900 border-transparent placeholder:text-gray-500 focus:bg-white focus:ring-primary" />
              </FormControl>
              <FormMessage className="text-white" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="E-mail" {...field} className="bg-white/90 text-gray-900 border-transparent placeholder:text-gray-500 focus:bg-white focus:ring-primary" />
              </FormControl>
              <FormMessage className="text-white" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Textarea
                  placeholder="Mensagem"
                  {...field}
                  className="bg-white/90 text-gray-900 border-transparent min-h-[120px] placeholder:text-gray-500 focus:bg-white focus:ring-primary"
                />
              </FormControl>
              <FormMessage className="text-white" />
            </FormItem>
          )}
        />
        <Button type="submit" size="lg" className="w-full font-bold text-lg bg-primary hover:bg-primary/90 glow-on-hover active:scale-[0.98]">
          Enviar Mensagem
        </Button>
      </form>
    </Form>
  );
}
