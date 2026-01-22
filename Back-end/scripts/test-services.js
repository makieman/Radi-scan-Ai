"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/// <reference types="node" />
const auth_service_1 = require("./src/services/auth.service");
const scan_service_1 = require("./src/services/scan.service");
const report_service_1 = require("./src/services/report.service");
const ai_service_1 = require("./src/services/ai.service");
async function test() {
    try {
        console.log('Testing Service Instantiation...');
        const auth = new auth_service_1.AuthService();
        const scan = new scan_service_1.ScanService();
        const report = new report_service_1.ReportService();
        const ai = new ai_service_1.AIService();
        console.log('Services instantiated successfully.');
        // rigorous check? nah, just instantiation is enough for scaffolding
    }
    catch (error) {
        console.error('Error instantiating services:', error);
        process.exit(1);
    }
}
test();
