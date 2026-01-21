
export enum ComplianceStatus {
  COMPLIANT = 'Compliant',
  WARNING = 'Warning',
  NON_COMPLIANT = 'Non-Compliant',
  EXEMPT = 'Exempt'
}

export enum BusinessSector {
  RETAIL = 'Retail',
  TECH = 'Technology',
  MANUFACTURING = 'Manufacturing',
  SERVICE = 'Service',
  HEALTHCARE = 'Healthcare',
  FINANCE = 'Finance'
}

export interface TaxPayment {
  id: string;
  businessId: string;
  amount: number;
  date: string;
  type: 'Corporate' | 'VAT' | 'Payroll' | 'Import';
  status: 'Verified' | 'Pending' | 'Flagged';
}

export interface Business {
  id: string;
  name: string;
  tin: string; // Tax Identification Number
  sector: BusinessSector;
  foundedDate: string;
  complianceScore: number; // 0-100
  status: ComplianceStatus;
  totalTaxContributed: number;
  lastPaymentDate: string;
  employeeCount: number;
}

export type AppView = 'dashboard' | 'businesses' | 'insights' | 'reports';
