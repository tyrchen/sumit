# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Sumit is a Chrome/Firefox browser extension built with WXT framework that reads web pages and generates AI-powered content using OpenAI's API. Users can extract content from any webpage and apply customizable AI actions like summarization, idea generation, or blog post creation.

## Tech Stack

- **Framework**: WXT (Web Extension Toolkit) v0.20.6
- **Frontend**: React 19, TypeScript 5.9
- **Styling**: Tailwind CSS 4.1 with PostCSS
- **AI Integration**: OpenAI API (gpt-5-mini model)
- **Build Tools**: WXT bundler with sharp for image processing

## Development Commands

```bash
npm run dev          # Start development server (Chrome)
npm run dev:firefox  # Start development server (Firefox)
npm run build        # Build for production (Chrome)
npm run build:firefox # Build for production (Firefox)
npm run compile      # Type check without emitting files
npm run zip          # Create distributable zip (Chrome)
npm run zip:firefox  # Create distributable zip (Firefox)
```

## Project Architecture

### Core Components

1. **Popup** (`entrypoints/popup/`): Main UI that displays available actions and triggers content generation
2. **Content Script** (`entrypoints/content.ts`): Extracts page content and displays results in a side panel
3. **Background Script** (`entrypoints/background.ts`): Handles browser extension lifecycle and messaging
4. **Options Page** (`entrypoints/options/`): Settings interface for API key and custom actions

### Key Utilities

- `utils/storage.ts`: Browser storage management for API keys and user-defined actions
- `utils/openai.ts`: OpenAI API integration for content generation
- `types/index.ts`: TypeScript interfaces for PageContent, Action, and Settings

### Message Flow

1. User clicks action in popup → sends `extractContent` message to content script
2. Content script extracts page data → returns PageContent object
3. Popup calls OpenAI API with extracted content and selected action
4. Generated content sent to content script via `showResult` message
5. Content script displays result in animated side panel

## Extension Permissions

- `activeTab`: Access current tab content
- `storage`: Save user settings and API keys
- `scripting`: Inject content scripts
- `host_permissions`: Access all URLs for content extraction

## Path Aliases

- `@/` → project root
- `@/components/*` → UI components
- `@/utils/*` → Utility functions
- `@/types/*` → TypeScript types

## Build Output

- Development builds: `.wxt/` directory
- Production builds: `.output/` directory
- Distribution packages: Created via `npm run zip`