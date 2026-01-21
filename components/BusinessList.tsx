
import React, { useState } from 'react';
import { Business, ComplianceStatus } from '../types';

interface BusinessListProps {
  businesses: Business[];
}

const BusinessList: React.FC<BusinessListProps> = ({ businesses }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBusinesses = businesses.filter(b => 
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.tin.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusStyle = (status: ComplianceStatus) => {
    switch (status) {
      case ComplianceStatus.COMPLIANT: return 'bg-emerald-100 text-emerald-700';
      case ComplianceStatus.WARNING: return 'bg-amber-100 text-amber-700';
      case ComplianceStatus.NON_COMPLIANT: return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-slate-800">Business Registry</h2>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search by name or TIN..."
            className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full md:w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Business Name</th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">TIN</th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Sector</th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Compliance</th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Total Contributed</th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredBusinesses.map((b) => (
              <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-semibold text-slate-900">{b.name}</div>
                  <div className="text-xs text-slate-500">{b.employeeCount} employees</div>
                </td>
                <td className="px-6 py-4 text-sm font-mono text-slate-600">{b.tin}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{b.sector}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className={`h-full ${b.complianceScore > 90 ? 'bg-emerald-500' : b.complianceScore > 70 ? 'bg-amber-500' : 'bg-red-500'}`} 
                        style={{ width: `${b.complianceScore}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{b.complianceScore}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">${b.totalTaxContributed.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusStyle(b.status)}`}>
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BusinessList;
