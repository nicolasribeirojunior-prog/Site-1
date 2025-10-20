
"use server";

import { z } from "zod";

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = formSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return { message: "error" };
  }
  
  try {
    // Here you would typically send an email or save to a database.
    // We'll simulate a successful submission.
    console.log("Form data submitted:", validatedFields.data);
    return { message: "success" };
  } catch (error) {
    console.error("Form submission error:", error);
    return { message: "error" };
  }
}
