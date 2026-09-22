/**
 * Data Initialization Script for NavaSetu
 * Automatically imports CSV data into JSON files on server startup
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { importDatasetFromCSV, CSVParseResult } from './csv_importer';

// Define __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define data interfaces
interface Scheme {
  id: string;
  scheme_name: string;
  description: string;
  category: string;
  eligibility: string;
  income_limit: number;
  state: string;
  benefits: string;
  required_documents: string[];
  application_url: string;
  department: string;
  funding_type: string;
}

interface Scholarship {
  id: string;
  scholarship_name: string;
  description: string;
  eligibility: string;
  income_limit: number;
  education: string;
  state: string;
  benefits: string;
  required_documents: string[];
  application_url: string;
  deadline: string;
}

interface Loan {
  id: string;
  loan_name: string;
  description: string;
  eligibility: string;
  income_limit: number;
  occupation: string;
  state: string;
  benefits: string;
  required_documents: string[];
  application_url: string;
  interest_rate: string;
  max_amount: string;
}

// Transformer functions
function transformSchemeRow(row: Record<string, string>): Scheme {
  return {
    id: row.id,
    scheme_name: row.scheme_name,
    description: row.description,
    category: row.category,
    eligibility: row.eligibility,
    income_limit: parseInt(row.income_limit) || 0,
    state: row.state,
    benefits: row.benefits,
    required_documents: row.required_documents ? row.required_documents.split(',').map(d => d.trim()) : [],
    application_url: row.application_url,
    department: row.department,
    funding_type: row.funding_type
  };
}

function transformScholarshipRow(row: Record<string, string>): Scholarship {
  return {
    id: row.id,
    scholarship_name: row.scholarship_name,
    description: row.description,
    eligibility: row.eligibility,
    income_limit: parseInt(row.income_limit) || 0,
    education: row.education,
    state: row.state,
    benefits: row.benefits,
    required_documents: row.required_documents ? row.required_documents.split(',').map(d => d.trim()) : [],
    application_url: row.application_url,
    deadline: row.deadline
  };
}

function transformLoanRow(row: Record<string, string>): Loan {
  return {
    id: row.id,
    loan_name: row.loan_name,
    description: row.description,
    eligibility: row.eligibility,
    income_limit: parseInt(row.income_limit) || 0,
    occupation: row.occupation,
    state: row.state,
    benefits: row.benefits,
    required_documents: row.required_documents ? row.required_documents.split(',').map(d => d.trim()) : [],
    application_url: row.application_url,
    interest_rate: row.interest_rate,
    max_amount: row.max_amount
  };
}

// Save data to JSON file
function saveDataToJSON<T>(filePath: string, data: T[]): void {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    console.log(`✅ Data imported successfully: ${path.basename(filePath)} (${data.length} records)`);
  } catch (error: any) {
    console.error(`❌ Error saving data to ${filePath}:`, error.message);
  }
}

// Main initialization function
export async function initializeDataFromCSV(): Promise<void> {
  console.log('\n📊 Starting data import from CSV files...\n');

  const dataDir = path.join(__dirname);

  try {
    // Import Government Schemes
    const schemesCSV = path.join(dataDir, 'government_schemes.csv');
    const schemsResult: CSVParseResult<Scheme> = importDatasetFromCSV(schemesCSV, transformSchemeRow);
    if (schemsResult.success && schemsResult.data.length > 0) {
      const schemesJSON = path.join(dataDir, 'schemes.json');
      saveDataToJSON(schemesJSON, schemsResult.data);
    } else {
      console.warn(`⚠️  Schemes import skipped: ${schemsResult.error}`);
    }

    // Import Scholarships
    const scholarshipsCSV = path.join(dataDir, 'scholarships.csv');
    const scholarshipsResult: CSVParseResult<Scholarship> = importDatasetFromCSV(scholarshipsCSV, transformScholarshipRow);
    if (scholarshipsResult.success && scholarshipsResult.data.length > 0) {
      const scholarshipsJSON = path.join(dataDir, 'scholarships.json');
      saveDataToJSON(scholarshipsJSON, scholarshipsResult.data);
    } else {
      console.warn(`⚠️  Scholarships import skipped: ${scholarshipsResult.error}`);
    }

    // Import Loans
    const loansCSV = path.join(dataDir, 'loans.csv');
    const loansResult: CSVParseResult<Loan> = importDatasetFromCSV(loansCSV, transformLoanRow);
    if (loansResult.success && loansResult.data.length > 0) {
      const loansJSON = path.join(dataDir, 'loans.json');
      saveDataToJSON(loansJSON, loansResult.data);
    } else {
      console.warn(`⚠️  Loans import skipped: ${loansResult.error}`);
    }

    console.log('\n✅ Data initialization complete!\n');
  } catch (error: any) {
    console.error('❌ Unexpected error during data initialization:', error.message);
  }
}
