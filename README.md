<p align="center">
  <img src="docs/assets/mneme.svg" width="88" height="77" alt="Mneme logo">
</p>

<h1 align="center">Mneme Vault Template</h1>

<p align="center">An Obsidian vault for individual thoughts, ideas, and observations.</p>

Start with a complete Mneme workspace: a chronological note archive, a calendar, text and tag search, and the native Obsidian editor. Each thought remains an independent Markdown file in your own vault.

[Get started](#get-started) · [Features](#features) · [Workspace controls](#workspace-controls) · [Synchronization](#optional-synchronization)

![Mneme archive and note view](docs/assets/mneme-overview.png)

## Get started

Requires **Obsidian 1.13.0 or later**.

1. Select **Use this template → Create a new repository** on GitHub, or download this repository as a ZIP and extract it into a new folder. Choose a private repository if you plan to store personal notes there.
2. Open that folder as a vault in Obsidian. The repository root is the vault root; keep the included `.obsidian` folder when copying or extracting files.
3. Enable the included **Mneme** and **GitHub App Sync** plugins under **Settings → Community plugins** when prompted.
4. Create your first thought with the **+** button or **Ctrl/Cmd + N**.

The plugins are already compiled and included. You do not need Node.js, Git, or a build step to use the vault. The template contains no notes, account settings, authorization tokens, or device-specific workspace state.

## Features

- **One thought per file.** New notes use `Pensamientos/YYYY/MM/YYYY-MM-DD-hh-mm-ss.md`, with the filename recording the local date and time of creation.
- **Chronological previews.** Browse titles, dates, opening text, tags, and image thumbnails from newest to oldest.
- **Start with the latest thought.** Opening a vault with notes shows the most recent one in reading mode and keeps the mobile thought list collapsed. Use the sidebar button to browse other notes.
- **A calendar at three scales.** Navigate by day, month, or year. Markers identify periods containing notes.
- **Text and tag search.** Find words, quoted phrases, and tags such as `#ideas` or `#ideas/design`.
- **Reading and editing.** Existing notes open in reading mode. New notes open with a heading ready for the title.
- **Save and return to reading.** Select Save or press **Ctrl/Cmd + Enter** in the editor. Obsidian's normal automatic saving remains active.
- **Confirmed deletion.** Two confirmations identify the note before deletion. Mneme follows the file deletion preference selected in Obsidian.

Mneme creates `Pensamientos`, year folders, and two-digit month folders when the first note for that period is written. The template contains no pre-created years, months, or sample thoughts. All notes remain available together in the archive, calendar, and text or tag search. Their filenames determine their dates; moving a note does not change its date.

```text
Pensamientos/
  2026/
    11/
      2026-11-08-09-15-30.md
    12/
      2026-12-05-18-42-09.md
```

This is an example of the structure created during use, not sample files included in the template. The `Pensamientos` folder name is independent of the interface language. Attachments are stored in `Adjuntos/`; other files remain accessible through the standard Obsidian workspace.

The included Mneme plugin also supports upgrades from older vaults: timestamp notes in the vault root are organized automatically. Existing destination files are never overwritten; a root note that cannot be moved remains visible in the archive and search. Timestamp notes anywhere within `Pensamientos` keep working even if their folder names do not match the date encoded in the filename.

## Workspace controls

Four icons at the bottom of the thought list provide the main controls:

| Control | Action |
| --- | --- |
| Search | Open text and tag search. Closing this panel clears its search text. |
| Calendar | Open day, month, or year navigation. A selected date filter stays visible above the list until you select **Show all**. |
| Settings | Open the integrated settings panel. |
| + | Create a new thought with a title heading ready to edit. |

Search, Calendar, and Settings appear in the sidebar when selected. Only one panel is open at a time; select its icon again to close it.

Settings contains **GitHub synchronization** and **Language**, followed by **Switch vault** and **Obsidian settings**. Use **Switch vault** to open Obsidian's native vault picker, including on mobile. Use **Obsidian settings** to open the application's general settings.

![Mneme settings panel](docs/assets/mneme-settings.png)

## Language

Mneme supports **English** and **Español**. By default it follows the system's primary language: Spanish and English are detected automatically, and other system languages use English.

Select **Settings → Language** in Mneme's sidebar to choose the system default, English, or Español manually. The same option is available under **Obsidian settings → Mneme**. Changes apply immediately without reopening your notes.

## Keyboard shortcuts

| Action | Shortcut |
| --- | --- |
| Create a thought | Ctrl/Cmd + N |
| Search the archive | Ctrl/Cmd + Shift + F |
| Save and return to reading | Ctrl/Cmd + Enter inside the editor |
| Toggle the standard Obsidian workspace | Ctrl/Cmd + Shift + M |

The workspace toggle is configured by this template. You can change these assignments in **Settings → Hotkeys**.

## Use the standard Obsidian workspace

Press **Ctrl/Cmd + Shift + M** to toggle Obsidian's standard interface, or run **Mneme: Show or hide the standard Obsidian interface** from the command palette. From there, you can access other files and use Obsidian's usual controls. Switching vaults and opening Obsidian settings are also available directly in Mneme's settings panel.

Disabling Mneme also restores the standard interface. Your notes remain ordinary Markdown files in their original locations.

## Optional synchronization

Mneme works locally without a GitHub account. The included [GitHub App Sync](https://github.com/sangreprimitiva/obsidian-github-app-sync) plugin can synchronize your vault with a private GitHub repository.

1. Use your own private repository for the vault. It must have an initial commit and a `main` branch.
2. Register a GitHub App with **Contents: Read and write**, **Device Flow** enabled, and webhooks disabled.
3. Install the App only on the repository you want to synchronize.
4. In **Settings → GitHub App Sync**, enter the repository URL and the App's public Client ID, then authorize the device.

No client secret or private key is needed. Each device authorizes separately, and its tokens are stored in Obsidian SecretStorage. See the [complete setup guide](https://github.com/sangreprimitiva/obsidian-github-app-sync#connect-github) for configuration, conflicts, exclusions, and recovery.

Synchronization can propagate deletions. Local recovery copies are kept in `.github-app-sync-backups/`, deletion follows your Obsidian file deletion preference, and GitHub retains commit history. Account settings, workspaces, credentials, local backups, and trash are excluded from synchronization. This template uses local trash by default.

## What's included

```text
.obsidian/
  app.json
  appearance.json
  community-plugins.json
  core-plugins.json
  hotkeys.json
  plugins/
    mneme/           # Mneme installation files
    github-app-sync/      # GitHub App Sync installation files
Adjuntos/
  mneme.svg
plugins.lock.json    # Installed versions and SHA-256 checksums
```

The template includes the configuration, shortcuts, logo, and installable plugin files. Plugin source code lives in the separate TypeScript repositories below. The included versions and checksums are recorded in [plugins.lock.json](plugins.lock.json).

## Related projects

| Project | Purpose |
| --- | --- |
| [Mneme](https://github.com/sangreprimitiva/obsidian-mneme) | The Obsidian plugin that provides the thought archive and workspace. |
| [GitHub App Sync](https://github.com/sangreprimitiva/obsidian-github-app-sync) | GitHub synchronization, device authorization, and conflict recovery. |

The plugins can also be installed independently in an existing vault. This template provides a configured starting point with both plugins included.

## Maintain the template

Use **Node.js 22 or later** to validate or update the template. No package installation is required for these tools.

```sh
npm run check
```

Validation checks plugin checksums, portable configuration, and the absence of notes, credentials, or device-specific state. This check is intended for maintaining the reusable template; a personal vault will naturally contain additional files.

To update the included plugins, place their source repositories beside this repository, install their dependencies, and run each production build. Then run:

```sh
npm run refresh-plugins
npm run check
```

Commit the updated installation files together with `plugins.lock.json`. The template includes compiled artifacts so it can be used immediately; the plugin repositories distribute those artifacts through releases.

See [Contributing](CONTRIBUTING.md) for the update process and [Security](SECURITY.md) for handling sensitive files.

## License

[0BSD](LICENSE). Each plugin includes its own license and provenance documentation.
