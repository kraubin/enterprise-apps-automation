import * as fs from 'fs';
import * as path from 'path';

export class JsonReader {

    public static readJson<T>(filePath: string): T {

        const fullPath = path.resolve(filePath);

        const fileContent = fs.readFileSync(
            fullPath,
            'utf-8'
        );

        return JSON.parse(fileContent) as T;
    }

}