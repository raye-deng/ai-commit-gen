"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGitDiff = getGitDiff;
exports.hasGitRepository = hasGitRepository;
exports.checkOpenAIKey = checkOpenAIKey;
const child_process_1 = require("child_process");
function getGitDiff(options = {}) {
    try {
        const { staged = false, files = [] } = options;
        let command = 'git diff';
        if (staged) {
            command = 'git diff --staged';
        }
        if (files.length > 0) {
            command += ` ${files.join(' ')}`;
        }
        const diff = (0, child_process_1.execSync)(command, { encoding: 'utf-8' });
        return diff.trim();
    }
    catch (error) {
        console.error('Error getting git diff:', error);
        throw new Error('Failed to get git diff');
    }
}
function hasGitRepository() {
    try {
        (0, child_process_1.execSync)('git rev-parse --git-dir', { encoding: 'utf-8' });
        return true;
    }
    catch {
        return false;
    }
}
function checkOpenAIKey() {
    const apiKey = process.env.OPENAI_API_KEY;
    return apiKey !== undefined && apiKey.length > 0;
}
//# sourceMappingURL=git.js.map