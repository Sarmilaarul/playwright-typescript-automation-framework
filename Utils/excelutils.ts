
import * as XLSX from "xlsx";
import path from "path";

export function readExcel(fileName: string, sheetName: string) {

    const filePath = path.resolve(
        process.cwd(),
    "tests",
    "test-data",
    fileName
    );

    // Read workbook
    const workbook = XLSX.readFile(filePath);

    // Access worksheet
    const worksheet = workbook.Sheets[sheetName];

    if (!worksheet) {
        throw new Error(`Sheet not found: ${sheetName}`);
    }

    // Convert worksheet into JSON array
    const data = XLSX.utils.sheet_to_json(worksheet);

    return data;

}
