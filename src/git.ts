import { execSync } from 'child_process';

export interface GitDiffOptions {
  staged?: boolean;
  files?: string[];
}

export function getGitDiff(options: GitDiffOptions = {}): string {
  try {
    const { staged = false, files = [] } = options;

    let command = 'git diff';

    if (staged) {
      command = 'git diff --staged';
    }

    if (files.length > 0) {
      command += ` ${files.join(' ')}`;
    }

    const diff = execSync(command, { encoding: 'utf-8' });

    return diff.trim();
  } catch (error) {
    console.error('Error getting git diff:', error);
    throw new Error('Failed to get git diff');
  }
}

export function hasGitRepository(): boolean {
  try {
    execSync('git rev-parse --git-dir', { encoding: 'utf-8' });
    return true;
  } catch {
    return false;
  }
}

export function checkOpenAIKey(): boolean {
  const apiKey = process.env.OPENAI_API_KEY;
  return apiKey !== undefined && apiKey.length > 0;
}
