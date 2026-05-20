"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportLeadsSchema = exports.queryLeadsSchema = exports.deleteLeadSchema = exports.getLeadSchema = exports.updateLeadSchema = exports.createLeadSchema = void 0;
const zod_1 = require("zod");
const objectIdRegex = /^[0-9a-fA-F]{24}$/;
const objectIdSchema = zod_1.z.string().regex(objectIdRegex, 'Invalid MongoDB ObjectId format');
exports.createLeadSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2, 'Name must be at least 2 characters long'),
        email: zod_1.z.string().email('Invalid email address'),
        status: zod_1.z.enum(['New', 'Contacted', 'Qualified', 'Lost']).default('New'),
        source: zod_1.z.enum(['Website', 'Instagram', 'Referral']),
        assignedTo: objectIdSchema.optional(),
    }),
});
exports.updateLeadSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2).optional(),
        email: zod_1.z.string().email().optional(),
        status: zod_1.z.enum(['New', 'Contacted', 'Qualified', 'Lost']).optional(),
        source: zod_1.z.enum(['Website', 'Instagram', 'Referral']).optional(),
        assignedTo: objectIdSchema.nullable().optional(),
    }),
    params: zod_1.z.object({
        id: objectIdSchema,
    }),
});
exports.getLeadSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: objectIdSchema,
    }),
});
exports.deleteLeadSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: objectIdSchema,
    }),
});
exports.queryLeadsSchema = zod_1.z.object({
    query: zod_1.z.object({
        search: zod_1.z.string().optional(),
        status: zod_1.z.enum(['New', 'Contacted', 'Qualified', 'Lost']).optional(),
        source: zod_1.z.enum(['Website', 'Instagram', 'Referral']).optional(),
        sortBy: zod_1.z.enum(['latest', 'oldest']).default('latest').optional(),
        page: zod_1.z.string().transform((val) => parseInt(val, 10)).pipe(zod_1.z.number().int().min(1)).default('1').optional(),
        limit: zod_1.z.string().transform((val) => parseInt(val, 10)).pipe(zod_1.z.number().int().min(1)).default('10').optional(),
    }),
});
exports.exportLeadsSchema = zod_1.z.object({
    query: zod_1.z.object({
        search: zod_1.z.string().optional(),
        status: zod_1.z.enum(['New', 'Contacted', 'Qualified', 'Lost']).optional(),
        source: zod_1.z.enum(['Website', 'Instagram', 'Referral']).optional(),
        sortBy: zod_1.z.enum(['latest', 'oldest']).default('latest').optional(),
    }),
});
