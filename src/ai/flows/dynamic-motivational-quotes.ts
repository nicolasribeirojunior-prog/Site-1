'use server';

/**
 * @fileOverview A flow to generate dynamic motivational fitness quotes.
 *
 * - generateMotivationalQuotes - A function that generates a list of motivational quotes.
 * - MotivationalQuotesOutput - The output type for the generateMotivationalQuotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MotivationalQuotesOutputSchema = z.object({
  quotes: z.array(z.string()).describe('An array of motivational fitness quotes.'),
});
export type MotivationalQuotesOutput = z.infer<typeof MotivationalQuotesOutputSchema>;

export async function generateMotivationalQuotes(): Promise<MotivationalQuotesOutput> {
  return generateMotivationalQuotesFlow();
}

const prompt = ai.definePrompt({
  name: 'motivationalQuotesPrompt',
  output: {schema: MotivationalQuotesOutputSchema},
  prompt: `You are a fitness and motivational expert. Generate 10 short, one-sentence motivational quotes related to fitness and exercise. The response should be a JSON array of strings. Do not include the author of the quote.\n\nFor example:\n{
  "quotes": [
    "Discipline is what transforms.",
    "Sem esforço, não há resultado.",
    "The body achieves what the mind believes.",
    "Fitness is not a destination, it is a way of life.",
    "Your only limit is you."
  ]
}
`,
});

const generateMotivationalQuotesFlow = ai.defineFlow(
  {
    name: 'generateMotivationalQuotesFlow',
    outputSchema: MotivationalQuotesOutputSchema,
  },
  async () => {
    const {output} = await prompt({});
    return output!;
  }
);
