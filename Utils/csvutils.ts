
import fs from "node:fs";
import path from "node:path";
import { parse } from "csv-parse/sync";

export interface LoginTestData {
    TestCase: string;
    Username: string;
    Password: string;
    Expected: string;
}

export function readCSV(fileName: string): LoginTestData[] {

    const filePath = path.resolve(
        process.cwd(),
        "tests",
        "test-data",
        fileName
    );

    const fileContent = fs.readFileSync(filePath, "utf8");

    const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true
    }) as LoginTestData[];

    return records;

}
