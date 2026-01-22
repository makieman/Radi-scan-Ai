/// <reference types="node" />
import { AuthService } from './src/services/auth.service';
import { ScanService } from './src/services/scan.service';
import { ReportService } from './src/services/report.service';
import { AIService } from './src/services/ai.service';

async function test() {
    try {
        console.log('Testing Service Instantiation...');
        const auth = new AuthService();
        const scan = new ScanService();
        const report = new ReportService();
        const ai = new AIService();

        console.log('Services instantiated successfully.');

        // rigorous check? nah, just instantiation is enough for scaffolding
    } catch (error) {
        console.error('Error instantiating services:', error);
        process.exit(1);
    }
}

test();
