"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCommitMessage = generateCommitMessage;
const openai_1 = __importDefault(require("openai"));
const openai = new openai_1.default({
    apiKey: process.env.OPENAI_API_KEY,
});
async function generateCommitMessage({ diff, format = 'conventional', model = 'gpt-3.5-turbo', }) {
    const formatInstruction = format === 'conventional'
        ? 'Use conventional commit format: type(scope): description. Types: feat, fix, docs, style, refactor, test, chore.'
        : 'Keep it short and descriptive.';
    const systemPrompt = `You are an expert at writing git commit messages.
${formatInstruction}
Focus on the WHAT and WHY, not the HOW.
Be concise (max 72 characters for first line).`;
    const userPrompt = `Generate a commit message for these changes:

\`\`\`diff
${diff}
\`\`\`

Return ONLY the commit message, no explanation.`;
    try {
        const completion = await openai.chat.completions.create({
            model,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt },
            ],
            temperature: 0.3,
            max_tokens: 100,
        });
        const message = completion.choices[0]?.message?.content?.trim() || 'chore: update code';
        return message;
    }
    catch (error) {
        console.error('Error generating commit message:', error);
        throw new Error('Failed to generate commit message');
    }
}
//# sourceMappingURL=openai.js.map