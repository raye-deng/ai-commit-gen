#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { generateCommitMessage } from './openai.js';
import { getGitDiff, hasGitRepository, checkOpenAIKey } from './git.js';

const program = new Command();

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
  console.log(chalk.blue('🤖 AI Commit Message Generator'));

  // Check if in git repository
  if (!hasGitRepository()) {
    console.error(chalk.red('❌ Not a git repository'));
    process.exit(1);
  }

  // Check OpenAI API key
  if (!checkOpenAIKey()) {
    console.error(chalk.red('❌ OPENAI_API_KEY not set'));
    console.log(chalk.yellow('Set it with: export OPENAI_API_KEY=your-key'));
    process.exit(1);
  }

  console.log(chalk.gray(`\n📝 Getting git diff (${options.staged ? 'staged' : 'working directory'})...`));

  // Get git diff
  const diff = getGitDiff({ staged: options.staged });

  if (diff.length === 0) {
    console.log(chalk.yellow('\n⚠️  No changes to commit'));
    process.exit(0);
  }

  console.log(chalk.gray(`\n🤖 Generating commit message (${options.model})...`));

  // Generate commit message
  try {
    const commitMessage = await generateCommitMessage({
      diff,
      format: options.format,
      model: options.model,
    });

    console.log(chalk.green(`\n✅ Commit message:\n`));
    console.log(chalk.bold(commitMessage));

    if (options.dryRun) {
      console.log(chalk.gray('\n(Dry run - not committing)'));
    } else {
      // Commit the changes
      const { execSync } = await import('child_process');
      execSync(`git commit -m "${commitMessage}"`, { encoding: 'utf-8' });
      console.log(chalk.green('\n✅ Changes committed!'));
    }
  } catch (error) {
    console.error(chalk.red('\n❌ Error generating commit message:'), error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

main().catch(console.error);
