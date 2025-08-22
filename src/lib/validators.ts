import { z } from 'zod';

export const mediaFileSchema = z.object({
  // Remove file validation from schema as we'll handle it separately
  title: z.string().min(3, { message: 'Title must be at least 3 characters' }),
  description: z.string().optional(),
});

export type MediaFileFormValues = z.infer<typeof mediaFileSchema>;

// Separate file validation function to use manually
export const validateFile = (file: File | null): { valid: boolean; message?: string } => {
  if (!file) {
    return { valid: false, message: 'Please select a file' };
  }
  
  if (file.size > 100 * 1024 * 1024) {
    return { valid: false, message: 'File size must be less than 100MB' };
  }
  
  const validTypes = ['audio/webm', 'video/webm', 'audio/mp4', 'audio/x-m4a'];
  if (!validTypes.includes(file.type)) {
    return { valid: false, message: 'File must be a valid audio or video format (webm, m4a)' };
  }
  
  return { valid: true };
};