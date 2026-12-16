# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/) (MAJOR.MINOR.PATCH).

## Versioning policy

- **MAJOR**: changes that break compatibility, for example changing the question data format so existing question files no longer load, or changing the saved-progress format so existing browser progress is lost.
- **MINOR**: new features or content that keep compatibility, for example new questions, new question formats, new diagrams or interface changes that keep saved progress.
- **PATCH**: bug fixes, corrected answers or explanations, and performance improvements only.

The version is set in `package.json` and shown in the page footer after `npm run build`.

## [1.8.0] - 2026-12-16

### Added
- Two fundamentals courses at the top of the Learning Path: **Networking Fundamentals** (8 units: networks, devices, cables, IP addressing, DHCP and DNS, layers and ports, Wi-Fi and VPN, connectivity troubleshooting) and **Technical Support Fundamentals** (9 units: the support role, troubleshooting method, hardware, Windows tools, printers and peripherals, accounts and permissions, email and Office, security basics, tickets and customer service).
- Each unit has a goal, explanations, a diagram where useful, key terms, an "In practice" tip, an Arabic summary, and a Quick check that practises related questions. Units can be marked complete, with next/previous navigation; progress is saved with the Learning Path progress.
- Course content lives in `src/courses.js`.

Compatible with 1.7.0: question files and saved progress are unchanged.

## [1.7.0] - 2026-12-14

### Added
- Learning Path page (new menu item and home-page card) with seven tracks: IT fundamentals, Microsoft 365 / Google Workspace, basic networking, ticketing systems, communication skills, remote-support tools, and portfolio building.
- Each track has short lessons, a "Practise this track" set of related questions (with retry of incorrect answers), and hands-on exercises. Lessons and exercises can be marked as done; progress is saved in the browser (`tsa-learning-v1`).
- Portfolio track with five pieces, each with a ready Markdown template to copy or download: troubleshooting guide, help-desk ticket examples, network diagram (with a sample layout), Microsoft 365 administration exercises, and IT documentation.
- 22 questions (222 total) on Google Workspace and Microsoft 365 sharing and administration, VPN, ticketing tools and statuses, remote-support tools, and communicating with remote users across time zones, all with Arabic help.

Compatible with 1.6.0: question files and saved progress are unchanged.

## [1.6.0] - 2026-12-13

### Added
- "Show in Arabic / عرض بالعربية" button under every explanation (practice feedback, results review and question bank). It shows an Arabic version of the question and a simplified Arabic explanation for all 200 questions, with technical terms kept in English.
- Arabic text lives in `src/ar1.js` to `src/ar3.js`, keyed by question id and merged in `src/ar.js`.

Compatible with 1.5.0: question files and saved progress are unchanged. The interface stays in English; Arabic appears only when requested.

## [1.5.0] - 2026-12-13

### Changed
- Restored the navy, white and gold interface from 1.1.0, replacing the LMS-style design from 1.2.0.
- Kept all content and features added since: 200 questions, the core review preset, the Recommended preparation section and the version number in the footer.

Compatible with 1.4.0: question files and saved progress are unchanged.

## [1.4.0] - 2026-12-13

### Added
- 16 questions (200 total) on Active Directory, user accounts and permissions (domain controllers, lockout vs disabled accounts, security groups, share vs NTFS permissions, leaver process, domain trust errors) and on diagnosing the cause before fixing (questioning the user, scope, logical diagnosis order, change-related incidents).
- "Select core review topics" option in Practice mode, and a Recommended preparation section on the home page.

Compatible with 1.3.0: question files and saved progress are unchanged.

## [1.3.0] - 2026-12-13

### Added
- 11 questions on screen freezes and safe recovery (184 total): restarting the graphics driver with Win + Ctrl + Shift + B, why a hard reboot is a last resort, telling a GPU freeze from a full system hang, recurring "display driver stopped responding" events (TDR), restarting Windows Explorer, projector display mode (Win + P), a matching question on useful shortcuts, an ordering question on recovery steps, and explaining the fix to a user.

Compatible with 1.2.0: question files and saved progress are unchanged.

## [1.2.0] - 2026-12-13

### Changed
- Redesigned the interface in a plain academic exam-portal style: white and light grey layout, thin borders, plain rectangular buttons and the system font.
- Question page now has a question info box, radio-button answer rows and a Check button in Practice mode.
- Assessment has a quiz navigation panel, a text timer, a Summary of attempt page and an Attempt review table.
- Feedback is shown as plain text sections: Correct answer, Explanation and Step-by-step procedure.
- Dashboard, results and topic summaries use tables; diagram markers are grey.

### Added
- Version number in the page footer and this changelog.

Compatible with 1.1.0: question files and saved progress are unchanged.

## [1.1.0] - 2026-12-13

### Added
- 60 new questions (173 total), including 12 long workplace scenarios.
- 26 SVG technical diagrams: topologies, LAN layouts, cable cross-sections, connectors, T568A/B wiring, cable tester, switch and modem LEDs, rack patching, structured cabling, fiber polarity, PoE and command output.
- New question formats: diagram/visual, matching and ordering.
- Step-by-step troubleshooting procedures in explanations.
- New topic: Network Cabling & Infrastructure.
- Practice filter by format and Beginner-to-Advanced ordering.

## [1.0.0] - 2026-12-13

### Added
- Initial release: welcome page, Practice mode, timed Assessment mode, dashboard and question bank.
- 113 questions across 8 topics with explanations, difficulty levels and categories.
- Progress, bookmarks and session history stored in Local Storage.

[1.5.0]: https://github.com/amoomz2/technical-assessment-platform/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/amoomz2/technical-assessment-platform/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/amoomz2/technical-assessment-platform/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/amoomz2/technical-assessment-platform/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/amoomz2/technical-assessment-platform/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/amoomz2/technical-assessment-platform/releases/tag/v1.0.0
