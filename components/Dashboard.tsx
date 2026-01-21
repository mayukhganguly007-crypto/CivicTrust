
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { Business, BusinessSector, ComplianceStatus } from '../types';

interface DashboardProps {
  businesses: Business[];
}

const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#6366f1'];

const Dashboard: React.FC<DashboardProps> = ({ businesses }) => {
  const totalRevenue = businesses.reduce((sum, b) => sum + b.totalTaxContributed, 0);
  const avgCompliance = businesses.reduce((sum, b) => sum + b.complianceScore, 0) / businesses.length;
  
  const sectorData = Object.values(BusinessSector).map(sector => ({
    name: sector,
    value: businesses.filter(b => b.sector === sector).reduce((sum, b) => sum + b.totalTaxContributed, 0)
  }));

  const statusData = [
    { name: 'Compliant', value: businesses.filter(b => b.status === ComplianceStatus.COMPLIANT).length },
    { name: 'Warning', value: businesses.filter(b => b.status === ComplianceStatus.WARNING).length },
    { name: 'Non-Compliant', value: businesses.filter(b => b.status === ComplianceStatus.NON_COMPLIANT).length },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500 uppercase">Total Tax Revenue</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">${totalRevenue.toLocaleString()}</p>
          <div className="mt-2 text-xs text-emerald-600 font-semibold">+12.5% from last month</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500 uppercase">Avg. Compliance Score</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">{avgCompliance.toFixed(1)}%</p>
          <div className="mt-2 flex items-center gap-1">
             <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${avgCompliance}%` }}></div>
             </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500 uppercase">Registered Businesses</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">{businesses.length}</p>
          <div className="mt-2 text-xs text-slate-500">8 new registrations this week</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Revenue by Sector</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Compliance Distribution</h3>
          <div className="h-64 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2 pr-10">
              {statusData.map((s, i) => (
                <div key={s.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                  <span className="text-sm text-slate-600 font-medium">{s.name} ({s.value})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
