/**
 * Dataset Support Import Utility for NavaSetu
 * This module can parse CSV datasets (government_schemes.csv, scholarships.csv, loan_schemes.csv)
 * and load them into the application's persistent database.
 */

import fs from 'fs';
import path from 'path';

export interface CSVParseResult<T> {
  success: boolean;
  importedCount: number;
  data: T[];
  error?: string;
}

export function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"' || char === "'") {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

export function importDatasetFromCSV<T>(filePath: string, transformer: (row: Record<string, string>) => T): CSVParseResult<T> {
  try {
    if (!fs.existsSync(filePath)) {
      return { success: false, importedCount: 0, data: [], error: `File not found: ${filePath}` };
    }

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const lines = fileContent.split(/\r?\n/).filter(line => line.trim().length > 0);

    if (lines.length < 2) {
      return { success: false, importedCount: 0, data: [], error: 'CSV file must contain a header row and at least one data row.' };
    }

    const headers = parseCSVLine(lines[0]).map(h => h.toLowerCase().replace(/[^a-z0-9_]/g, '_'));
    const records: T[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = parseCSVLine(lines[i]);
      const rowObject: Record<string, string> = {};

      headers.forEach((header, index) => {
        rowObject[header] = values[index] ? values[index].replace(/^["']|["']$/g, '') : '';
      });

      try {
        const transformed = transformer(rowObject);
        records.push(transformed);
      } catch (e) {
        console.warn(`Row ${i} transformation failed:`, e);
      }
    }

    return {
      success: true,
      importedCount: records.length,
      data: records
    };
  } catch (error: any) {
    return {
      success: false,
      importedCount: 0,
      data: [],
      error: error.message || 'Error processing CSV dataset'
    };
  }
}
