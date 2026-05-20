import { LeadModel } from './lead.model';
import { ILeadDocument, ILead, ILeadFilter, IPaginatedLeadsResponse } from '../types/leads.types';

export class LeadRepository {
  async create(leadData: Partial<ILead>): Promise<ILeadDocument> {
    const lead = new LeadModel(leadData);
    return lead.save();
  }

  async findById(id: string): Promise<ILeadDocument | null> {
    return LeadModel.findById(id).populate('createdBy', 'name email').populate('assignedTo', 'name email');
  }

  async update(id: string, leadData: Partial<ILead>): Promise<ILeadDocument | null> {
    return LeadModel.findByIdAndUpdate(id, leadData, { new: true })
      .populate('createdBy', 'name email')
      .populate('assignedTo', 'name email');
  }

  async delete(id: string): Promise<ILeadDocument | null> {
    return LeadModel.findByIdAndDelete(id);
  }

  // Helper to build Mongo query conditions dynamically
  private buildQueryConditions(filters: ILeadFilter): any {
    const query: any = {};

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

  async findPaginated(filters: ILeadFilter): Promise<IPaginatedLeadsResponse> {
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
      LeadModel.find(query)
        .sort(sortObj as any)
        .skip(skip)
        .limit(limit)
        .populate('createdBy', 'name email')
        .populate('assignedTo', 'name email')
        .exec(),
      LeadModel.countDocuments(query).exec(),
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

  async findAllMatching(filters: Omit<ILeadFilter, 'page' | 'limit'>): Promise<ILeadDocument[]> {
    const query = this.buildQueryConditions(filters);
    const sortOrder = filters.sortBy === 'oldest' ? 1 : -1;
    
    return LeadModel.find(query)
      .sort({ createdAt: sortOrder } as any)
      .populate('createdBy', 'name email')
      .populate('assignedTo', 'name email')
      .exec();
  }

  // Summary statistics for Dashboard widgets
  async getLeadStats(): Promise<{ statusCounts: any; sourceCounts: any; totalLeads: number }> {
    const [statusStats, sourceStats, totalLeads] = await Promise.all([
      LeadModel.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ]),
      LeadModel.aggregate([
        { $group: { _id: '$source', count: { $sum: 1 } } }
      ]),
      LeadModel.countDocuments()
    ]);

    const statusCounts = { New: 0, Contacted: 0, Qualified: 0, Lost: 0 };
    statusStats.forEach(item => {
      if (item._id in statusCounts) {
        statusCounts[item._id as keyof typeof statusCounts] = item.count;
      }
    });

    const sourceCounts = { Website: 0, Instagram: 0, Referral: 0 };
    sourceStats.forEach(item => {
      if (item._id in sourceCounts) {
        sourceCounts[item._id as keyof typeof sourceCounts] = item.count;
      }
    });

    return {
      statusCounts,
      sourceCounts,
      totalLeads
    };
  }
}
