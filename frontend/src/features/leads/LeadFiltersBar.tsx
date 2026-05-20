import React from 'react';
import { ILeadFilters, LeadStatus, LeadSource } from '../../types';
import { Search, Filter, RefreshCw, Plus, FileSpreadsheet } from 'lucide-react';

interface LeadFiltersBarProps {
  filters: ILeadFilters;
  onChange: (filters: ILeadFilters) => void;
  onAddLead: () => void;
  onExportCSV: () => void;
  exporting: boolean;
}

export const LeadFiltersBar: React.FC<LeadFiltersBarProps> = ({
  filters,
  onChange,
  onAddLead,
  onExportCSV,
  exporting,
}) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...filters, search: e.target.value, page: 1 });
  };

  const handleStatusChange = (status: LeadStatus | '') => {
    onChange({ ...filters, status, page: 1 });
  };

  const handleSourceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...filters, source: e.target.value as LeadSource | '', page: 1 });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...filters, sortBy: e.target.value as 'latest' | 'oldest', page: 1 });
  };

  const resetFilters = () => {
    onChange({
      search: '',
      status: '',
      source: '',
      sortBy: 'latest',
      page: 1,
      limit: 10,
    });
  };

  const statuses: { label: string; value: LeadStatus | '' }[] = [
    { label: 'All Statuses', value: '' },
    { label: '🆕 New', value: 'New' },
    { label: '📞 Contacted', value: 'Contacted' },
    { label: '💎 Qualified', value: 'Qualified' },
    { label: '❌ Lost', value: 'Lost' },
  ];

  return (
    <div className="glass-card p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 shadow-md space-y-4">
      {/* Upper control: search and primary buttons */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            value={filters.search}
            onChange={handleSearchChange}
            placeholder="Search leads by name or email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
          />
        </div>

        {/* Action triggers */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          <button
            onClick={resetFilters}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition"
            title="Reset Filters"
          >
            <RefreshCw className="h-4.5 w-4.5" />
          </button>

          <button
            onClick={onExportCSV}
            disabled={exporting}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm flex items-center gap-2 transition disabled:opacity-60"
          >
            <FileSpreadsheet className="h-4 w-4 text-emerald-500" />
            {exporting ? 'Exporting...' : 'Export CSV'}
          </button>

          <button
            onClick={onAddLead}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Lead
          </button>
        </div>
      </div>

      {/* Bottom control: filters and sorting options */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-4 items-center border-t border-slate-100 dark:border-slate-800 pt-4">
        
        {/* Status filters pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1 shrink-0">
            <Filter className="h-3 w-3" /> Status:
          </span>
          {statuses.map((stat) => (
            <button
              key={stat.value}
              onClick={() => handleStatusChange(stat.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition shrink-0 ${
                filters.status === stat.value
                  ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400'
                  : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {stat.label}
            </button>
          ))}
        </div>

        {/* Dropdowns */}
        <div className="flex items-center gap-3 w-full sm:w-auto sm:ml-auto">
          {/* Source Filter */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:inline">Source:</span>
            <select
              value={filters.source}
              onChange={handleSourceChange}
              className="w-full sm:w-auto px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-medium text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="">All Sources</option>
              <option value="Website">🌐 Website</option>
              <option value="Instagram">📸 Instagram</option>
              <option value="Referral">🤝 Referral</option>
            </select>
          </div>

          {/* Sorting */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:inline">Sort:</span>
            <select
              value={filters.sortBy}
              onChange={handleSortChange}
              className="w-full sm:w-auto px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-medium text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="latest">📅 Latest Created</option>
              <option value="oldest">📅 Oldest Created</option>
            </select>
          </div>
        </div>

      </div>
    </div>
  );
};
export default LeadFiltersBar;
