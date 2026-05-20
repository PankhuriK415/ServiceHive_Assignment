"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeadsController = void 0;
const leads_service_1 = require("../services/leads.service");
class LeadsController {
    leadsService;
    constructor() {
        this.leadsService = new leads_service_1.LeadsService();
    }
    createLead = async (req, res, next) => {
        try {
            const createdBy = req.user.userId;
            const { name, email, status, source, assignedTo } = req.body;
            const lead = await this.leadsService.createLead({
                name,
                email,
                status,
                source,
                assignedTo: assignedTo || undefined,
                createdBy,
            });
            res.status(201).json({
                success: true,
                message: 'Lead created successfully',
                data: lead,
            });
        }
        catch (error) {
            next(error);
        }
    };
    getLeadById = async (req, res, next) => {
        try {
            const { id } = req.params;
            const lead = await this.leadsService.getLeadById(id);
            res.status(200).json({
                success: true,
                data: lead,
            });
        }
        catch (error) {
            next(error);
        }
    };
    updateLead = async (req, res, next) => {
        try {
            const { id } = req.params;
            const { name, email, status, source, assignedTo } = req.body;
            // Allow clearing assignment by passing null
            const updateData = {};
            if (name !== undefined)
                updateData.name = name;
            if (email !== undefined)
                updateData.email = email;
            if (status !== undefined)
                updateData.status = status;
            if (source !== undefined)
                updateData.source = source;
            if (assignedTo !== undefined)
                updateData.assignedTo = assignedTo;
            const lead = await this.leadsService.updateLead(id, updateData);
            res.status(200).json({
                success: true,
                message: 'Lead updated successfully',
                data: lead,
            });
        }
        catch (error) {
            next(error);
        }
    };
    deleteLead = async (req, res, next) => {
        try {
            const { id } = req.params;
            await this.leadsService.deleteLead(id);
            res.status(200).json({
                success: true,
                message: 'Lead deleted successfully',
            });
        }
        catch (error) {
            next(error);
        }
    };
    listLeads = async (req, res, next) => {
        try {
            // Inputs already parsed/validated/coerced by validate(queryLeadsSchema)
            const { search, status, source, sortBy, page, limit } = req.query;
            const result = await this.leadsService.listLeads({
                search,
                status,
                source,
                sortBy,
                page,
                limit,
            });
            res.status(200).json({
                success: true,
                data: result.leads,
                pagination: result.pagination,
            });
        }
        catch (error) {
            next(error);
        }
    };
    exportLeads = async (req, res, next) => {
        try {
            const { search, status, source, sortBy } = req.query;
            const csvString = await this.leadsService.exportLeadsCSV({
                search,
                status,
                source,
                sortBy,
            });
            res.setHeader('Content-Type', 'text/csv');
            res.setHeader('Content-Disposition', 'attachment; filename=leads_export.csv');
            res.status(200).send(csvString);
        }
        catch (error) {
            next(error);
        }
    };
    getDashboardStats = async (_req, res, next) => {
        try {
            const stats = await this.leadsService.getDashboardStats();
            res.status(200).json({
                success: true,
                data: stats,
            });
        }
        catch (error) {
            next(error);
        }
    };
}
exports.LeadsController = LeadsController;
exports.default = LeadsController;
