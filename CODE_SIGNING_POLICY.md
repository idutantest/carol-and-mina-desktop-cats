# Code signing policy

Free code signing provided by [SignPath.io](https://about.signpath.io/),
certificate by [SignPath Foundation](https://signpath.org/).

This policy applies to the Windows binaries of Carol and Mina published on the
[Releases page](https://github.com/ionutmariusdutan/carol-and-mina-desktop-cats/releases).

## Team roles

- **Authors / committers:** Ionut-Marius Dutan ([@ionutmariusdutan](https://github.com/ionutmariusdutan))
- **Reviewers:** Ionut-Marius Dutan — every contribution from non-committers is
  reviewed before merging.
- **Approvers:** Ionut-Marius Dutan — every release is manually approved before
  signing and publishing.

## Build and signing process

- Windows binaries are built from this repository's source code by the
  [Build Windows](.github/workflows/build-windows.yml) GitHub Actions workflow
  on GitHub-hosted runners, and uploaded as workflow artifacts.
- Only artifacts built by that workflow from this repository are submitted for
  signing. No third-party binaries are signed as part of this project.
- Each signing request is manually approved by an approver before the signed
  binary is published on the Releases page.

## Privacy

Carol and Mina runs entirely locally: no accounts, no telemetry, no analytics.
Settings and care stats are stored only on the user's computer. The only
network request the app makes is an optional check for new releases against
the GitHub API (and only the version number is compared locally).

## Reporting

If you believe a signed binary from this project is malicious or was signed in
error, please open an issue in this repository.
