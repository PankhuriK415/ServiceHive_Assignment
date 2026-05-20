import { Router } from 'express';
import { LeadsController } from '../controllers/leads.controller';
import { validate } from '../../../middleware/validate';
import { 
  createLeadSchema, 
  updateLeadSchema, 
  getLeadSchema, 
  deleteLeadSchema, 
  queryLeadsSchema, 
  exportLeadsSchema 
} from '../validation/leads.validation';
import { requireAuth, requireRole } from '../../../middleware/auth';

const router = Router();
const controller = new LeadsController();

// Applied requireAuth to all endpoints in this group
router.use(requireAuth);

router.post(
  '/', 
  requireRole(['Admin', 'Sales']), 
  validate(createLeadSchema), 
  controller.createLead
);

router.get(
  '/', 
  requireRole(['Admin', 'Sales']), 
  validate(queryLeadsSchema), 
  controller.listLeads
);

router.get(
  '/stats', 
  requireRole(['Admin', 'Sales']), 
  controller.getDashboardStats
);

router.get(
  '/export', 
  requireRole(['Admin', 'Sales']), 
  validate(exportLeadsSchema), 
  controller.exportLeads
);

router.get(
  '/:id', 
  requireRole(['Admin', 'Sales']), 
  validate(getLeadSchema), 
  controller.getLeadById
);

router.patch(
  '/:id', 
  requireRole(['Admin', 'Sales']), 
  validate(updateLeadSchema), 
  controller.updateLead
);

router.delete(
  '/:id', 
  requireRole(['Admin']), // STRICT RBAC: Only Admin can delete a lead
  validate(deleteLeadSchema), 
  controller.deleteLead
);

export default router;
