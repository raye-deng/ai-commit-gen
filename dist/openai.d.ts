export interface GenerateCommitMessageOptions {
    diff: string;
    format?: 'conventional' | 'simple';
    model?: 'gpt-3.5-turbo' | 'gpt-4';
}
export declare function generateCommitMessage({ diff, format, model, }: GenerateCommitMessageOptions): Promise<string>;
//# sourceMappingURL=openai.d.ts.map