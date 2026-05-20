import React from 'react';
import { ILead, IPagination, UserRole } from '../../types';
import { Edit2, Trash2, Calendar, User, Eye, UserMinus, ShieldAlert } from 'lucide-react';

interface LeadTableProps {
  leads: ILead[];
  pagination: IPagination | null;
  loading: boolean;
  onEdit: (lead: ILead) => void;
  onDelete: (leadId: string) => void;
  onPageChange: (page: number) => void;
  userRole?: UserRole;
}

export const LeadTable: React.FC<LeadTableProps> = ({
  leads,
  pagination,
  loading,
  onEdit,
  onDelete,
  onPageChange,
  userRole,
}) => {
  
  // Custom badges styling based on LeadStatus
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'New':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200/40">
            🆕 New
          </span>
        );
      case 'Contacted':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 dark:bg-purple-950/40 dark:text-purple-300 border border-purple-200/40">
            📞 Contacted
          </span>
        );
      case 'Qualified':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200/40">
            💎 Qualified
          </span>
        );
      case 'Lost':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 dark:bg-slate-900/60 dark:text-slate-400 border border-slate-200/20">
            ❌ Lost
          </span>
        );
      default:
        return null;
    }
  };

  // Custom badges styling based on LeadSource
  const getSourceBadge = (source: string) => {
    switch (source) {
      case 'Website':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-300 border border-blue-100/30">
            🌐 Website
          </span>
        );
      case 'Instagram':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-pink-50 text-pink-700 dark:bg-pink-950/20 dark:text-pink-300 border border-pink-100/30">
            📸 Instagram
          </span>
        );
      case 'Referral':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-teal-50 text-teal-700 dark:bg-teal-950/20 dark:text-teal-300 border border-teal-100/30">
            🤝 Referral
          </span>
        );
      default:
        return null;
    }
  };

  const formatDate = (isoStr: string) => {
    const d = new Date(isoStr);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="glass-card rounded-3xl border border-slate-200/50 dark:border-slate-800/80 shadow-md overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <div className="h-6 w-32 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-900/30 border-b border-slate-100 dark:border-slate-800">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <th key={idx} className="p-4"><div className="h-4 w-20 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" /></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 5 }).map((_, rIdx) => (
                <tr key={rIdx} className="border-b border-slate-100 dark:border-slate-800">
                  {Array.from({ length: 6 }).map((_, cIdx) => (
                    <td key={cIdx} className="p-4"><div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  const hasLeads = leads.length > 0;

  return (
    <div className="space-y-4">
      <div className="glass-card rounded-3xl border border-slate-200/50 dark:border-slate-800/80 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/50 dark:bg-slate-900/40 border-b border-slate-200/40 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <th className="p-4 pl-6">Lead details</th>
                <th className="p-4">Status</th>
                <th className="p-4">Source</th>
                <th className="p-4">Assigned Representative</th>
                <th className="p-4">Created Date</th>
                <th className="p-4 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {hasLeads ? (
                leads.map((lead) => (
                  <tr 
                    key={lead._id}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10 transition duration-150 group"
                  >
                    {/* Name / Email */}
                    <td className="p-4 pl-6">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition">
                          {lead.name}
                        </span>
                        <span className="text-xs text-slate-400">
                          {lead.email}
                        </span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="p-4">
                      {getStatusBadge(lead.status)}
                    </td>

                    {/* Source Badge */}
                    <td className="p-4">
                      {getSourceBadge(lead.source)}
                    </td>

                    {/* Assigned user */}
                    <td className="p-4 text-slate-600 dark:text-slate-300">
                      {lead.assignedTo ? (
                        <div className="flex items-center gap-1.5">
                          <div className="h-5 w-5 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 flex items-center justify-center text-[10px] font-bold">
                            {lead.assignedTo.name.charAt(0).toUpperCase()}
                          </div>
                          <span>{lead.assignedTo.name}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 italic flex items-center gap-1">
                          <UserMinus className="h-3.5 w-3.5" /> Unassigned
                        </span>
                      )}
                    </td>

                    {/* Created Date */}
                    <td className="p-4 text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1.5 text-xs">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{formatDate(lead.createdAt)}</span>
                      </div>
                    </td>

                    {/* Action buttons */}
                    <td className="p-4 text-right pr-6">
                      <div className="flex items-center justify-end gap-2">
                        {/* Edit Action - Open to Sales/Admin */}
                        <button
                          onClick={() => onEdit(lead)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                          title="Edit Lead"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>

                        {/* Delete Action - Locked by RBAC to Admin */}
                        {userRole === 'Admin' ? (
                          <button
                            onClick={() => onDelete(lead._id)}
                            className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-900/30 text-rose-500 hover:text-white hover:bg-rose-500 dark:hover:bg-rose-500/80 transition"
                            title="Delete Lead"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        ) : (
                          <button
                            disabled
                            className="p-1.5 rounded-lg border border-slate-100 dark:border-slate-900 text-slate-300 dark:text-slate-700 cursor-not-allowed group/btn relative"
                            title="Only administrators can delete leads"
                          >
                            <Trash2 className="h-4 w-4" />
                            {/* Role lock tooltip */}
                            <span className="pointer-events-none absolute bottom-full right-0 mb-2 w-48 scale-0 rounded-lg bg-slate-900 p-2 text-center text-xs text-white shadow-xl transition-all group-hover/btn:scale-100 z-20 font-medium">
                              🔒 Admin Permission Required to Delete
                            </span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                /* Empty state */
                <tr>
                  <td colSpan={6} className="p-12 text-center">
                    <div className="max-w-sm mx-auto space-y-4">
                      <div className="h-12 w-12 rounded-2xl bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600 flex items-center justify-center mx-auto shadow-inner">
                        <Eye className="h-6 w-6" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 text-base">
                          No Leads Found
                        </h4>
                        <p className="text-xs text-slate-400">
                          Try modifying your keywords or clearing the active filters from the controls bar.
                        </p>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination control block */}
      {hasLeads && pagination && (
        <div className="flex items-center justify-between px-4 py-2">
          <div className="text-xs text-slate-400">
            Showing page <span className="font-bold text-slate-700 dark:text-slate-200">{pagination.currentPage}</span> of{' '}
            <span className="font-bold text-slate-700 dark:text-slate-200">{pagination.totalPages}</span>{' '}
            ({pagination.totalRecords} total lead profiles found)
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPageChange(pagination.currentPage - 1)}
              disabled={!pagination.hasPrev}
              className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              Previous
            </button>
            <button
              onClick={() => onPageChange(pagination.currentPage + 1)}
              disabled={!pagination.hasNext}
              className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default LeadTable;
