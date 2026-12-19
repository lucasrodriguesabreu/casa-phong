import { z } from 'zod';

const stripMask = (v) => (typeof v === 'string' ? v.replace(/\D/g, '') : v);

export const registerSchema = z.object({
  name: z.string().trim().min(3, 'Informe seu nome completo').max(120),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, 'Mínimo de 3 caracteres')
    .max(30, 'Máximo de 30 caracteres')
    .regex(/^[a-z0-9._]+$/, 'Use apenas letras, números, ponto e sublinhado'),
  email: z.string().trim().toLowerCase().max(190).pipe(z.email('E-mail inválido')),
  whatsapp: z.preprocess(
    stripMask,
    z.string().regex(/^\d{10,13}$/, 'Informe o WhatsApp com DDD'),
  ),
  creci: z
    .string()
    .trim()
    .max(20)
    .optional()
    .transform((v) => v || undefined),
  password: z
    .string()
    .min(8, 'Mínimo de 8 caracteres')
    .max(72, 'Máximo de 72 caracteres')
    .regex(/[A-Za-z]/, 'Inclua ao menos uma letra')
    .regex(/\d/, 'Inclua ao menos um número'),
});

export const loginSchema = z.object({
  identifier: z.string().trim().toLowerCase().min(1, 'Informe usuário ou e-mail').max(190),
  password: z.string().min(1, 'Informe a senha').max(72),
});
