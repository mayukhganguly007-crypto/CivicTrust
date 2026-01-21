
import React, { useState, useEffect } from 'react';
import { analyzeComplianceData } from '../services/geminiService';
import { Business, TaxPayment } from '../types';

interface AIInsightsProps {
  businesses: Business[];
  payments: TaxPayment[];
}

const AIInsights: React.FC<AIInsightsProps> = ({ businesses, payments }) => {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<{
    economicHealth: string;
    riskSectors: string;
    recommendations: string[];
  } | null>(null);

  const fetchInsights = async () => {
    setLoading(true);
    const result = await analyzeComplianceData(businesses, payments);
    setInsights(result);
    setLoading(false);
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-2xl shadow-lg text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Intelligent Compliance Audit</h2>
            <p className="text-indigo-100 mt-1">AI-powered analysis of national tax patterns and business contributions.</p>
          </div>
          <button 
            onClick={fetchInsights}
            disabled={loading}
            className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold shadow-sm hover:bg-indigo-50 transition-colors flex items-center gap-2 disabled:opacity-70"
          >
            {loading ? (
              <span className="animate-spin rounded-full h-4 w-4 border-2 border-indigo-600 border-t-transparent"></span>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            )}
            Refresh Analysis
          </button>
        </div>
      </div>

      {insights && !loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800">Economic Health Summary</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">{insights.economicHealth}</p>
            
            <div className="mt-8 flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-100 rounded-lg">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800">Risk Assessment</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">{insights.riskSectors}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Strategic Policy Recommendations
            </h3>
            <div className="space-y-4">
              {insights.recommendations.map((rec, idx) => (
                <div key={idx} className="flex gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  <p className="text-slate-700 text-sm font-medium">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="h-96 flex flex-col items-center justify-center text-slate-400 bg-white rounded-xl border border-dashed border-slate-300">
           <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent mb-4"></div>
           <p className="font-medium">AI is synthesizing compliance data...</p>
        </div>
      )}
    </div>
  );
};

export default AIInsights;
