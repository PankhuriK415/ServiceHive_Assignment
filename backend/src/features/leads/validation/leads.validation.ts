import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;
const objectIdSchema = z.string().regex(objectIdRegex, 'Invalid MongoDB ObjectId format');

export const createLeadSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters long'),
    email: z.string().email('Invalid email address'),
    status: z.enum(['New', 'Contacted', 'Qualified', 'Lost']).default('New'),
    source: z.enum(['Website', 'Instagram', 'Referral']),
    assignedTo: objectIdSchema.optional(),
  }),
});

export const updateLeadSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    email: z.string().email().optional(),
    status: z.enum(['New', 'Contacted', 'Qualified', 'Lost']).optional(),
    source: z.enum(['Website', 'Instagram', 'Referral']).optional(),
    assignedTo: objectIdSchema.nullable().optional(),
  }),
  params: z.object({
    id: objectIdSchema,
  }),
});

export const getLeadSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
});

export const deleteLeadSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
});

export const queryLeadsSchema = z.object({
  query: z.object({
    search: z.string().optional(),
    status: z.enum(['New', 'Contacted', 'Qualified', 'Lost']).optional(),
    source: z.enum(['Website', 'Instagram', 'Referral']).optional(),
    sortBy: z.enum(['latest', 'oldest']).default('latest').optional(),
    page: z.string().transform((val) => parseInt(val, 10)).pipe(z.number().int().min(1)).default('1').optional(),
    limit: z.string().transform((val) => parseInt(val, 10)).pipe(z.number().int().min(1)).default('10').optional(),
  }),
});

export const exportLeadsSchema = z.object({
  query: z.object({
    search: z.string().optional(),
    status: z.enum(['New', 'Contacted', 'Qualified', 'Lost']).optional(),
    source: z.enum(['Website', 'Instagram', 'Referral']).optional(),
    sortBy: z.enum(['latest', 'oldest']).default('latest').optional(),
  }),
});
