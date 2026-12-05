# Privacy and security

The template includes no accounts, credentials, personal notes, or device state. Mneme works locally. When configured and authorized, GitHub App Sync sends included vault files to your selected private GitHub repository. Its [documentation](https://github.com/sangreprimitiva/obsidian-github-app-sync#privacy-and-troubleshooting) describes network requests, authorization, synchronization scope, and exclusions.

## Protect your vault

Keep personal notes in your own private repository. Do not contribute device settings, credentials, workspace files, trash, or recovery backups to this template. Each device needs its own GitHub authorization; do not copy authentication state between devices.

Synchronization can propagate edits and deletions. Keep an independent backup, and preserve local recovery copies when investigating a conflict or missing content.

## Report a security issue

Use GitHub's **Report a vulnerability** option in the affected repository when available. Include the affected version, a reproducible description, and the impact. Do not place credentials, authorization codes, `data.json`, or personal notes in public issues, screenshots, or sample vaults.

For ordinary bugs, open an issue in the relevant plugin repository using synthetic notes and redacted configuration.
