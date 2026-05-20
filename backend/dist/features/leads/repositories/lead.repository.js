"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeadRepository = void 0;
const lead_model_1 = require("./lead.model");
class LeadRepository {
    async create(leadData) {
        const lead = new lead_model_1.LeadModel(leadData);
        return lead.save();
    }
    async findById(id) {
        return lead_model_1.LeadModel.findById(id).populate('createdBy', 'name email').populate('assignedTo', 'name email');
    }
    async update(id, leadData) {
        return lead_model_1.LeadModel.findByIdAndUpdate(id, leadData, { new: true })
            .populate('createdBy', 'name email')
            .populate('assignedTo', 'name email');
    }
    async delete(id) {
        return lead_model_1.LeadModel.findByIdAndDelete(id);
    }
    // Helper to build Mongo query conditions dynamically
    buildQueryConditions(filters) {
        const query = {};
        if (filters.status) {
            query.status = filters.status;
        }
        if (filters.source) {
            query.source = filters.source;
        }
        if (filters.search) {
            const searchRegex = new RegExp(filters.search, 'i');
            query.$or = [
                { name: { $regex: searchRegex } },
                { email: { $regex: searchRegex } }
            ];
        }
        return query;
    }
    async findPaginated(filters) {
        const query = this.buildQueryConditions(filters);
        // Pagination defaults
        const page = Math.max(1, filters.page || 1);
        const limit = Math.max(1, filters.limit || 10);
        const skip = (page - 1) * limit;
        // Sorting
        const sortField = 'createdAt';
        const sortOrder = filters.sortBy === 'oldest' ? 1 : -1;
        const sortObj = { [sortField]: sortOrder };
        const [leads, totalRecords] = await Promise.all([
            lead_model_1.LeadModel.find(query)
                .sort(sortObj)
                .skip(skip)
                .limit(limit)
                .populate('createdBy', 'name email')
                .populate('assignedTo', 'name email')
                .exec(),
            lead_model_1.LeadModel.countDocuments(query).exec(),
        ]);
        const totalPages = Math.ceil(totalRecords / limit);
        return {
            leads,
            pagination: {
                totalRecords,
                currentPage: page,
                totalPages,
                hasNext: page < totalPages,
                hasPrev: page > 1,
                limit,
            },
        };
    }
    async findAllMatching(filters) {
        const query = this.buildQueryConditions(filters);
        const sortOrder = filters.sortBy === 'oldest' ? 1 : -1;
        return lead_model_1.LeadModel.find(query)
            .sort({ createdAt: sortOrder })
            .populate('createdBy', 'name email')
            .populate('assignedTo', 'name email')
            .exec();
    }
    // Summary statistics for Dashboard widgets
    async getLeadStats() {
        const [statusStats, sourceStats, totalLeads] = await Promise.all([
            lead_model_1.LeadModel.aggregate([
                { $group: { _id: '$status', count: { $sum: 1 } } }
            ]),
            lead_model_1.LeadModel.aggregate([
                { $group: { _id: '$source', count: { $sum: 1 } } }
            ]),
            lead_model_1.LeadModel.countDocuments()
        ]);
        const statusCounts = { New: 0, Contacted: 0, Qualified: 0, Lost: 0 };
        statusStats.forEach(item => {
            if (item._id in statusCounts) {
                statusCounts[item._id] = item.count;
            }
        });
        const sourceCounts = { Website: 0, Instagram: 0, Referral: 0 };
        sourceStats.forEach(item => {
            if (item._id in sourceCounts) {
                sourceCounts[item._id] = item.count;
            }
        });
        return {
            statusCounts,
            sourceCounts,
            totalLeads
        };
    }
}
exports.LeadRepository = LeadRepository;
