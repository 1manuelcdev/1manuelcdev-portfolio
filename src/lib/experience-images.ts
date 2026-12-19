import { z } from "zod";

export const maxExperienceImages = 4;
export const experienceImageSchema = z.object({
  url: z.string().url("URL inválida").startsWith("https://", "Use uma URL HTTPS"),
  alt: z.string().trim().max(200, "Use até 200 caracteres"),
});
export const experienceImagesSchema = z
  .array(experienceImageSchema)
  .max(maxExperienceImages, "Adicione até 4 imagens");

export type ExperienceImage = z.infer<typeof experienceImageSchema>;
