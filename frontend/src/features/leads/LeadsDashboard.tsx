import React, { useState, useEffect } from 'react';
import { useAuth } from '../auth/AuthContext';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useDebounce } from '../../hooks/useDebounce';
import { api } from '../../services/api';
import { ILead, ILeadFilters, IPagination } from '../../types';
import { LeadStats } from './LeadStats';
import { LeadFiltersBar } from './LeadFiltersBar';
import { LeadTable } from './LeadTable';
import { LeadModal } from './LeadModal';
import { LogOut, Sun, Moon, Sparkles, Shield } from 'lucide-react';

export const LeadsDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  // Filters State
  const [filters, setFilters] = useState<ILeadFilters>({
    search: '',
    status: '',
    source: '',
    sortBy: 'latest',
    page: 1,
    limit: 10,
  });

  // Debounce the search input to delay API calls
  const debouncedSearch = useDebounce(filters.search, 350);

  // Leads lists, stats, and paging states
  const [leads, setLeads] = useState<ILead[]>([]);
  const [pagination, setPagination] = useState<IPagination | null>(null);
  const [stats, setStats] = useState<any>(null);
  
  // Loader states
  const [leadsLoading, setLeadsLoading] = useState<boolean>(true);
  const [statsLoading, setStatsLoading] = useState<boolean>(true);
  const [csvExporting, setCsvExporting] = useState<boolean>(false);

  // Modal control states
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedLead, setSelectedLead] = useState<ILead | null>(null);

  // Fetch leads when debounced search or filters update
  useEffect(() => {
    const fetchLeads = async () => {
      setLeadsLoading(true);
      try {
        const response = await api.get('/leads', {
          params: {
            ...filters,
            search: debouncedSearch, // Use debounced search text instead of immediate
          },
        });
        if (response.data && response.data.success) {
          setLeads(response.data.data);
          setPagination(response.data.pagination);
        }
      } catch (error) {
        console.error('Failed to retrieve leads list:', error);
      } finally {
        setLeadsLoading(false);
      }
    };

    fetchLeads();
  }, [debouncedSearch, filters.status, filters.source, filters.sortBy, filters.page, filters.limit]);

  // Fetch metrics statistics
  const fetchStats = async () => {
    setStatsLoading(true);
    try {
      const response = await api.get('/leads/stats');
      if (response.data && response.data.success) {
        setStats(response.data.data);
      }
    } catch (error) {
      console.error('Failed to load dashboard metrics stats:', error);
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleFiltersChange = (newFilters: ILeadFilters) => {
    setFilters(newFilters);
  };

  const handlePageChange = (page: number) => {
    setFilters({ ...filters, page });
  };

  const handleAddLead = () => {
    setSelectedLead(null);
    setIsModalOpen(true);
  };

  const handleEditLead = (lead: ILead) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
  };

  const handleDeleteLead = async (leadId: string) => {
    const confirmed = window.confirm('Are you sure you want to delete this lead? This action is irreversible.');
    if (!confirmed) return;

    try {
      await api.delete(`/leads/${leadId}`);
      // Refresh list & metrics counters
      fetchStats();
      setFilters({ ...filters, page: 1 });
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to delete the lead profile');
    }
  };

  const handleSaveLead = () => {
    fetchStats();
    // Soft reload leads table by triggering filter refresh
    setFilters({ ...filters, page: 1 });
  };

  // CSV Exporter using secure manual file blob building
  const handleExportCSV = async () => {
    setCsvExporting(true);
    try {
      const response = await api.get('/leads/export', {
        params: {
          search: debouncedSearch,
          status: filters.status,
          source: filters.source,
          sortBy: filters.sortBy,
        },
        responseType: 'blob', // Expect text stream blob download
      });

      // Create browser link to simulate downloading standard CSV document
      const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `leads_export_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('CSV download error:', error);
      alert('Failed to generate and download leads export CSV');
    } finally {
      setCsvExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-200">
      
      {/* Top Premium Navbar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo brand */}
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-600 flex items-center justify-center shadow-md">
              <Shield className="h-4.5 w-4.5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
              SmartLeads
              <span className="text-[10px] font-semibold bg-primary-100 dark:bg-primary-950/40 text-primary-600 dark:text-primary-300 px-2 py-0.5 rounded-full border border-primary-200/30">v1.0</span>
            </span>
          </div>

          {/* User profile actions */}
          <div className="flex items-center gap-4">
            
            {/* Dark Mode Switcher button */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            {/* Profile widget */}
            {user && (
              <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200 dark:border-slate-800">
                <div className="flex flex-col text-right hidden sm:flex">
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{user.name}</span>
                  <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-0.5 justify-end">
                    Role: {user.role === 'Admin' ? '🛡️ Admin' : '💼 Sales'}
                  </span>
                </div>
                
                <div className="h-9 w-9 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm border border-indigo-200/30">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
            )}

            {/* Log Out button */}
            <button
              onClick={logout}
              className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 border border-transparent hover:border-rose-100 dark:hover:border-rose-900/30 transition"
              title="Sign Out"
            >
              <LogOut className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Welcome Dashboard Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 dark:text-primary-400 bg-primary-500/10 px-2.5 py-1 rounded-full border border-primary-200/30">
              <Sparkles className="h-3 w-3 animate-bounce" /> Sales funnels & metric aggregation
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Leads Control Center
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Monitor customer acquisitions, filter sources, and assign rep ownership out of the box.
            </p>
          </div>
        </div>

        {/* 1. Dashboard counters */}
        <LeadStats stats={stats} loading={statsLoading} />

        {/* 2. Dynamic query filters */}
        <LeadFiltersBar
          filters={filters}
          onChange={handleFiltersChange}
          onAddLead={handleAddLead}
          onExportCSV={handleExportCSV}
          exporting={csvExporting}
          userRole={user?.role}
        />

        {/* 3. Paginated Data grid */}
        <LeadTable
          leads={leads}
          pagination={pagination}
          loading={leadsLoading}
          onEdit={handleEditLead}
          onDelete={handleDeleteLead}
          onPageChange={handlePageChange}
          userRole={user?.role}
        />
      </main>

      {/* 4. CRUD Slide/Dialog Modal */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveLead}
        lead={selectedLead}
      />
    </div>
  );
};
export default LeadsDashboard;
