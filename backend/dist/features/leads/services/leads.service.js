"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeadsService = void 0;
const lead_repository_1 = require("../repositories/lead.repository");
const errors_1 = require("../../../utils/errors");
const csv_1 = require("../../../utils/csv");
class LeadsService {
    leadRepository;
    constructor() {
        this.leadRepository = new lead_repository_1.LeadRepository();
    }
    async createLead(leadData) {
        return this.leadRepository.create(leadData);
    }
    async getLeadById(id) {
        const lead = await this.leadRepository.findById(id);
        if (!lead) {
            throw new errors_1.NotFoundError('Lead not found');
        }
        return lead;
    }
    async updateLead(id, leadData) {
        // Assert lead exists
        await this.getLeadById(id);
        const updatedLead = await this.leadRepository.update(id, leadData);
        if (!updatedLead) {
            throw new errors_1.NotFoundError('Lead not found for update');
        }
        return updatedLead;
    }
    async deleteLead(id) {
        // Assert lead exists
        await this.getLeadById(id);
        await this.leadRepository.delete(id);
    }
    async listLeads(filters) {
        return this.leadRepository.findPaginated(filters);
    }
    async exportLeadsCSV(filters) {
        const leads = await this.leadRepository.findAllMatching(filters);
        // Map leads structure to flat objects for CSV conversion
        const fields = [
            '_id',
            'name',
            'email',
            'status',
            'source',
            'assignedTo.name',
            'assignedTo.email',
            'createdBy.name',
            'createdAt'
        ];
        const headers = [
            'Lead ID',
            'Name',
            'Email',
            'Status',
            'Source',
            'Assigned To',
            'Assigned Email',
            'Created By',
            'Created Date'
        ];
        return (0, csv_1.convertToCSV)(leads, fields, headers);
    }
    async getDashboardStats() {
        return this.leadRepository.getLeadStats();
    }
}
exports.LeadsService = LeadsService;
exports.default = LeadsService;
