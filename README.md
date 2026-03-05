# 🤖 AI Commit Message Generator

[![npm version](https://img.shields.io/npm/v/ai-commit-gen.svg)](https://www.npmjs.com/package/ai-commit-gen)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Sponsor](https://img.shields.io/badge/Sponsor-ai--commit--gen-green.svg)](https://github.com/sponsors/raye-deng)

**Generate conventional commit messages using AI (OpenAI GPT-4/GPT-3.5).**

Never write "update code" or "fix bug" again. Let AI write meaningful commit messages for you.

## ✨ Features

- 🤖 AI-powered commit message generation
- 📝 Conventional commit format support
- ⚡ Fast and lightweight
- 🎯 Supports staged and working directory changes
- 🚀 Multiple AI models (GPT-4, GPT-3.5)
- 💡 Smart diff parsing

## 🚀 Quick Start

### Install

```bash
npm install -g ai-commit-gen
```

### Set OpenAI API Key

```bash
export OPENAI_API_KEY=your-key-here
```

### Usage

```bash
# Generate commit message for working directory changes
ai-commit-gen

# Generate for staged changes
ai-commit-gen --staged

# Dry run (show message without committing)
ai-commit-gen --dry-run

# Use GPT-4
ai-commit-gen --model gpt-4

# Simple format (not conventional commits)
ai-commit-gen --format simple
```

## 📖 Examples

### Before

```bash
git add .
git commit -m "update code"  # 😕
```

### After

```bash
git add .
ai-commit-gen
# ✅ feat(auth): add OAuth2 authentication flow
```

## 💰 Pricing

### Free Tier
- Unlimited commits
- OpenAI GPT-3.5
- Conventional commit format

### Pro Tier - $5/month
- All free features
- OpenAI GPT-4
- Custom formats
- Priority support

### Enterprise Tier - $20/month
- All pro features
- On-premise deployment
- Custom AI models
- SLA guarantee

## 🤝 Sponsors

Thank you to our sponsors for supporting development!

<!-- SPONSORS: Add new sponsors here -->

[💫 Become a sponsor](https://github.com/sponsors/raye-deng)

## 📄 License

MIT © [Raye Deng](https://github.com/raye-deng)
