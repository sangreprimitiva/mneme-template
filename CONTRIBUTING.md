# Contributing

This repository contains a portable vault, its configuration, and pinned plugin installation files. Make behavior changes in the [Mneme](https://github.com/sangreprimitiva/obsidian-mneme) or [GitHub App Sync](https://github.com/sangreprimitiva/obsidian-github-app-sync) TypeScript repository first.

## Update the included plugins

Use Node.js 22 or later. Keep the plugin source repositories beside this repository, with the folder names `obsidian-mneme` and `obsidian-github-app-sync`.

1. Install dependencies, run the checks, and build both plugins in their source repositories.
2. Run `npm run refresh-plugins` in this repository to copy the three installation files for each plugin and update `plugins.lock.json`.
3. Run `npm run check` to verify checksums, configuration, and the absence of personal files or device state.
4. Open a fresh copy as an Obsidian vault. Check note creation, reading and editing, saving, search, the calendar, and access to the standard workspace. Test synchronization only with a dedicated private test repository.
5. Review the diff before opening a pull request. Include the installation files and lockfile together, and describe the change and validation performed.

Interactive tests must create their own notes and clean up only those files. Preserve documents that existed before the test. Never include personal notes, `data.json`, workspace files, credentials, trash, or local backups in a contribution.

## Other changes

For documentation or configuration changes, explain their visible effect and run `npm run check`. Keep the template usable without Node.js or a build step for people opening it as a vault.
