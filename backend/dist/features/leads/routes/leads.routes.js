"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const leads_controller_1 = require("../controllers/leads.controller");
const validate_1 = require("../../../middleware/validate");
const leads_validation_1 = require("../validation/leads.validation");
const auth_1 = require("../../../middleware/auth");
const router = (0, express_1.Router)();
const controller = new leads_controller_1.LeadsController();
// Applied requireAuth to all endpoints in this group
router.use(auth_1.requireAuth);
router.post('/', (0, auth_1.requireRole)(['Admin', 'Sales']), (0, validate_1.validate)(leads_validation_1.createLeadSchema), controller.createLead);
router.get('/', (0, auth_1.requireRole)(['Admin', 'Sales']), (0, validate_1.validate)(leads_validation_1.queryLeadsSchema), controller.listLeads);
router.get('/stats', (0, auth_1.requireRole)(['Admin', 'Sales']), controller.getDashboardStats);
router.get('/export', (0, auth_1.requireRole)(['Admin', 'Sales']), (0, validate_1.validate)(leads_validation_1.exportLeadsSchema), controller.exportLeads);
router.get('/:id', (0, auth_1.requireRole)(['Admin', 'Sales']), (0, validate_1.validate)(leads_validation_1.getLeadSchema), controller.getLeadById);
router.patch('/:id', (0, auth_1.requireRole)(['Admin', 'Sales']), (0, validate_1.validate)(leads_validation_1.updateLeadSchema), controller.updateLead);
router.delete('/:id', (0, auth_1.requireRole)(['Admin']), // STRICT RBAC: Only Admin can delete a lead
(0, validate_1.validate)(leads_validation_1.deleteLeadSchema), controller.deleteLead);
exports.default = router;
