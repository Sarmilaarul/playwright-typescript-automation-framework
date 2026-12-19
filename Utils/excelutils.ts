
import * as XLSX from "xlsx";
import path from "path";

export function readExcel(fileName: string, sheetName: string) {

    const filePath = path.resolve(
        process.cwd(),
        "test-data",
         fileName
    );

    const workbook = XLSX.readFile(filePath);
    const worksheet = workbook.Sheets[sheetName];

    if (!worksheet) {
        throw new Error(`Sheet not found: ${sheetName}`);
    }

    const data = XLSX.utils.sheet_to_json(worksheet);

    return data;

}
