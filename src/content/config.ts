import { defineCollection, z } from 'astro:content';

const sectionsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().optional(),
    subtitle: z.string().optional(),
    highlightText: z.string().optional(),
    ctaText: z.string().optional(),
    ctaLink: z.string().optional(),
    steps: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })).optional(),
    questions: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })).optional(),
    copyrightText: z.string().optional(),
    links: z.array(z.object({
      text: z.string(),
      url: z.string(),
    })).optional(),
    categories: z.array(z.object({
      name: z.string(),
      image: z.string().optional(),
      link: z.string().optional(),
    })).optional(),
    form: z.object({
      action: z.string().optional(),
      nameLabel: z.string(),
      emailLabel: z.string(),
      messageLabel: z.string(),
      submitButtonText: z.string(),
      successMessage: z.string(),
    }).optional(),
  }),
});

const dealsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    retailer: z.string(),
    discount: z.string(),
    link: z.string(),
    category: z.string(),
    image: z.string(),
  }),
});

export const collections = {
  'sections': sectionsCollection,
  'deals': dealsCollection,
};
