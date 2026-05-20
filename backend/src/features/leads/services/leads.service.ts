import { LeadRepository } from '../repositories/lead.repository';
import { ILeadDocument, ILead, ILeadFilter, IPaginatedLeadsResponse } from '../types/leads.types';
import { NotFoundError } from '../../../utils/errors';
import { convertToCSV } from '../../../utils/csv';

export class LeadsService {
  private leadRepository: LeadRepository;

  constructor() {
    this.leadRepository = new LeadRepository();
  }

  async createLead(leadData: Partial<ILead> & { createdBy: string }): Promise<ILeadDocument> {
    return this.leadRepository.create(leadData);
  }

  async getLeadById(id: string): Promise<ILeadDocument> {
    const lead = await this.leadRepository.findById(id);
    if (!lead) {
      throw new NotFoundError('Lead not found');
    }
    return lead;
  }

  async updateLead(id: string, leadData: Partial<ILead>): Promise<ILeadDocument> {
    // Assert lead exists
    await this.getLeadById(id);
    
    const updatedLead = await this.leadRepository.update(id, leadData);
    if (!updatedLead) {
      throw new NotFoundError('Lead not found for update');
    }
    return updatedLead;
  }

  async deleteLead(id: string): Promise<void> {
    // Assert lead exists
    await this.getLeadById(id);
    
    await this.leadRepository.delete(id);
  }

  async listLeads(filters: ILeadFilter): Promise<IPaginatedLeadsResponse> {
    return this.leadRepository.findPaginated(filters);
  }

  async exportLeadsCSV(filters: Omit<ILeadFilter, 'page' | 'limit'>): Promise<string> {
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

    return convertToCSV(leads, fields, headers);
  }

  async getDashboardStats(): Promise<{ statusCounts: any; sourceCounts: any; totalLeads: number }> {
    return this.leadRepository.getLeadStats();
  }
}
export default LeadsService;
