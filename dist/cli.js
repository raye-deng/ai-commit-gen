#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const openai_js_1 = require("./openai.js");
const git_js_1 = require("./git.js");
const program = new commander_1.Command();
program
    .name('ai-commit-gen')
    .description('Generate conventional commit messages using AI')
    .version('0.1.0')
    .option('-s, --staged', 'Use staged changes instead of working directory')
    .option('-f, --format <type>', 'Commit format (conventional, simple)', 'conventional')
    .option('-m, --model <model>', 'AI model (gpt-3.5-turbo, gpt-4)', 'gpt-3.5-turbo')
    .option('-d, --dry-run', 'Show message without committing', false)
    .parse(process.argv);
const options = program.opts();
async function main() {
    console.log(chalk_1.default.blue('🤖 AI Commit Message Generator'));
    // Check if in git repository
    if (!(0, git_js_1.hasGitRepository)()) {
        console.error(chalk_1.default.red('❌ Not a git repository'));
        process.exit(1);
    }
    // Check OpenAI API key
    if (!(0, git_js_1.checkOpenAIKey)()) {
        console.error(chalk_1.default.red('❌ OPENAI_API_KEY not set'));
        console.log(chalk_1.default.yellow('Set it with: export OPENAI_API_KEY=your-key'));
        process.exit(1);
    }
    console.log(chalk_1.default.gray(`\n📝 Getting git diff (${options.staged ? 'staged' : 'working directory'})...`));
    // Get git diff
    const diff = (0, git_js_1.getGitDiff)({ staged: options.staged });
    if (diff.length === 0) {
        console.log(chalk_1.default.yellow('\n⚠️  No changes to commit'));
        process.exit(0);
    }
    console.log(chalk_1.default.gray(`\n🤖 Generating commit message (${options.model})...`));
    // Generate commit message
    try {
        const commitMessage = await (0, openai_js_1.generateCommitMessage)({
            diff,
            format: options.format,
            model: options.model,
        });
        console.log(chalk_1.default.green(`\n✅ Commit message:\n`));
        console.log(chalk_1.default.bold(commitMessage));
        if (options.dryRun) {
            console.log(chalk_1.default.gray('\n(Dry run - not committing)'));
        }
        else {
            // Commit the changes
            const { execSync } = await Promise.resolve().then(() => __importStar(require('child_process')));
            execSync(`git commit -m "${commitMessage}"`, { encoding: 'utf-8' });
            console.log(chalk_1.default.green('\n✅ Changes committed!'));
        }
    }
    catch (error) {
        console.error(chalk_1.default.red('\n❌ Error generating commit message:'), error instanceof Error ? error.message : String(error));
        process.exit(1);
    }
}
main().catch(console.error);
//# sourceMappingURL=cli.js.map