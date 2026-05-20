import React from 'react';
import { Users, AlertCircle, PhoneCall, Award, XCircle, TrendingUp } from 'lucide-react';

interface LeadStatsProps {
  stats: {
    statusCounts: {
      New: number;
      Contacted: number;
      Qualified: number;
      Lost: number;
    };
    sourceCounts: {
      Website: number;
      Instagram: number;
      Referral: number;
    };
    totalLeads: number;
  } | null;
  loading: boolean;
}

export const LeadStats: React.FC<LeadStatsProps> = ({ stats, loading }) => {
  
  const getMockStats = () => {
    return {
      statusCounts: { New: 0, Contacted: 0, Qualified: 0, Lost: 0 },
      totalLeads: 0
    };
  };

  const activeStats = stats || getMockStats();

  const cardData = [
    {
      title: 'Total Active Leads',
      value: activeStats.totalLeads,
      icon: Users,
      color: 'from-blue-500 to-indigo-500',
      bg: 'bg-blue-500/10',
      text: 'text-blue-500',
      description: 'Unified sales pipeline',
    },
    {
      title: 'New Leads',
      value: activeStats.statusCounts.New,
      icon: AlertCircle,
      color: 'from-amber-500 to-orange-500',
      bg: 'bg-amber-500/10',
      text: 'text-amber-500',
      description: 'Awaiting first outreach',
    },
    {
      title: 'Contacted Leads',
      value: activeStats.statusCounts.Contacted,
      icon: PhoneCall,
      color: 'from-purple-500 to-indigo-500',
      bg: 'bg-purple-500/10',
      text: 'text-purple-500',
      description: 'Negotiation in progress',
    },
    {
      title: 'Qualified Leads',
      value: activeStats.statusCounts.Qualified,
      icon: Award,
      color: 'from-emerald-500 to-teal-500',
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-500',
      description: 'Highly engaged targets',
    },
    {
      title: 'Lost Leads',
      value: activeStats.statusCounts.Lost,
      icon: XCircle,
      color: 'from-rose-500 to-pink-500',
      bg: 'bg-rose-500/10',
      text: 'text-rose-500',
      description: 'Lost or archival state',
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div 
            key={idx} 
            className="glass-card p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 animate-pulse space-y-4"
          >
            <div className="flex justify-between items-center">
              <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="h-8 w-8 rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
            <div className="h-8 w-12 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-3 w-32 bg-slate-200 dark:bg-slate-800 rounded" />
          </div>
        ))}
      </div>
    );
  }

  const conversionRate = activeStats.totalLeads > 0 
    ? Math.round((activeStats.statusCounts.Qualified / activeStats.totalLeads) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Visual Analytics grid banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {cardData.map((card, i) => (
          <div
            key={i}
            className="glass-card p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group"
          >
            {/* Ambient card bg hover effect */}
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-5 rounded-bl-full transition-opacity duration-300`} />

            <div className="flex justify-between items-start">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {card.title}
              </span>
              <div className={`p-2.5 rounded-xl ${card.bg} ${card.text} shadow-sm transition`}>
                <card.icon className="h-5 w-5" />
              </div>
            </div>
            
            <div className="mt-4">
              <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {card.value}
              </span>
            </div>

            <p className="mt-2 text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
              {card.description}
            </p>
          </div>
        ))}
      </div>

      {/* Mini Performance Insights bar */}
      <div className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
              Pipeline Health Indicators
            </h4>
            <p className="text-xs text-slate-400">
              Current system conversion efficiency ratio calculated by qualified leads vs. total pipeline volume.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Conversion Ratio</div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-slate-800 dark:text-white">{conversionRate}%</span>
              <div className="w-24 bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${conversionRate}%` }} 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default LeadStats;
