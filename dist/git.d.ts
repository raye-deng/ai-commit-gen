export interface GitDiffOptions {
    staged?: boolean;
    files?: string[];
}
export declare function getGitDiff(options?: GitDiffOptions): string;
export declare function hasGitRepository(): boolean;
export declare function checkOpenAIKey(): boolean;
//# sourceMappingURL=git.d.ts.map