
import { Business, BusinessSector, ComplianceStatus, TaxPayment } from './types';

export const MOCK_BUSINESSES: Business[] = [
  {
    id: '1',
    name: 'Nexus Tech Solutions',
    tin: 'TAX-8821-001',
    sector: BusinessSector.TECH,
    foundedDate: '2018-05-12',
    complianceScore: 98,
    status: ComplianceStatus.COMPLIANT,
    totalTaxContributed: 450000,
    lastPaymentDate: '2024-04-15',
    employeeCount: 120
  },
  {
    id: '2',
    name: 'Green Horizon Manufacturing',
    tin: 'TAX-1142-052',
    sector: BusinessSector.MANUFACTURING,
    foundedDate: '2015-11-20',
    complianceScore: 72,
    status: ComplianceStatus.WARNING,
    totalTaxContributed: 1200000,
    lastPaymentDate: '2024-03-10',
    employeeCount: 450
  },
  {
    id: '3',
    name: 'Starlight Retail Group',
    tin: 'TAX-9900-112',
    sector: BusinessSector.RETAIL,
    foundedDate: '2020-01-05',
    complianceScore: 45,
    status: ComplianceStatus.NON_COMPLIANT,
    totalTaxContributed: 85000,
    lastPaymentDate: '2023-11-20',
    employeeCount: 55
  },
  {
    id: '4',
    name: 'Prime Healthcare Services',
    tin: 'TAX-3341-998',
    sector: BusinessSector.HEALTHCARE,
    foundedDate: '2012-08-15',
    complianceScore: 99,
    status: ComplianceStatus.COMPLIANT,
    totalTaxContributed: 2300000,
    lastPaymentDate: '2024-05-01',
    employeeCount: 800
  },
  {
    id: '5',
    name: 'Oceanic Logistics',
    tin: 'TAX-2211-007',
    sector: BusinessSector.SERVICE,
    foundedDate: '2019-03-30',
    complianceScore: 88,
    status: ComplianceStatus.COMPLIANT,
    totalTaxContributed: 340000,
    lastPaymentDate: '2024-04-28',
    employeeCount: 210
  }
];

export const MOCK_PAYMENTS: TaxPayment[] = [
  { id: 'p1', businessId: '1', amount: 45000, date: '2024-04-15', type: 'Corporate', status: 'Verified' },
  { id: 'p2', businessId: '2', amount: 150000, date: '2024-03-10', type: 'VAT', status: 'Verified' },
  { id: 'p3', businessId: '4', amount: 200000, date: '2024-05-01', type: 'Payroll', status: 'Verified' },
  { id: 'p4', businessId: '5', amount: 35000, date: '2024-04-28', type: 'Corporate', status: 'Verified' },
  { id: 'p5', businessId: '1', amount: 12000, date: '2024-03-15', type: 'VAT', status: 'Verified' }
];
