import { Request, Response, NextFunction } from 'express';
import { LeadsService } from '../services/leads.service';

export class LeadsController {
  private leadsService: LeadsService;

  constructor() {
    this.leadsService = new LeadsService();
  }

  createLead = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const createdBy = (req as any).user.userId;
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
    } catch (error) {
      next(error);
    }
  };

  getLeadById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const lead = await this.leadsService.getLeadById(id);

      res.status(200).json({
        success: true,
        data: lead,
      });
    } catch (error) {
      next(error);
    }
  };

  updateLead = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { name, email, status, source, assignedTo } = req.body;
      
      // Allow clearing assignment by passing null
      const updateData: any = {};
      if (name !== undefined) updateData.name = name;
      if (email !== undefined) updateData.email = email;
      if (status !== undefined) updateData.status = status;
      if (source !== undefined) updateData.source = source;
      if (assignedTo !== undefined) updateData.assignedTo = assignedTo;

      const lead = await this.leadsService.updateLead(id, updateData);

      res.status(200).json({
        success: true,
        message: 'Lead updated successfully',
        data: lead,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteLead = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      await this.leadsService.deleteLead(id);

      res.status(200).json({
        success: true,
        message: 'Lead deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  };

  listLeads = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // Inputs already parsed/validated/coerced by validate(queryLeadsSchema)
      const { search, status, source, sortBy, page, limit } = req.query as any;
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
    } catch (error) {
      next(error);
    }
  };

  exportLeads = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { search, status, source, sortBy } = req.query as any;
      const csvString = await this.leadsService.exportLeadsCSV({
        search,
        status,
        source,
        sortBy,
      });

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=leads_export.csv');
      res.status(200).send(csvString);
    } catch (error) {
      next(error);
    }
  };

  getDashboardStats = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const stats = await this.leadsService.getDashboardStats();
      res.status(200).json({
        success: true,
        data: stats,
      });
    } catch (error) {
      next(error);
    }
  };
}
export default LeadsController;
