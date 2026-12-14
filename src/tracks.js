// LEARNING PATH: seven tracks that follow an IT support career roadmap.
// Each track has short lessons, a set of practice questions (by id) and hands-on exercises.
// Track 7 is a portfolio track: each task comes with a Markdown template the learner can copy or download.
//
// Fields:
//   key, num, title, summary
//   lessons:    [{ title, points: [..] }]
//   practice:   question ids used by "Practise this track"
//   exercises:  [{ title, steps: [..] }]
//   portfolio:  (track 7 only) [{ key, title, why, steps: [..], file, template, figure? }]

const ids = (prefix, from, to) => Array.from({ length: to - from + 1 }, (_, i) => prefix + String(from + i).padStart(2, "0"));

export const TRACKS = [
  {
    key: "fundamentals", num: 1, title: "Learn IT fundamentals",
    summary: "Operating systems, hardware, software installation, networking basics and troubleshooting.",
    lessons: [
      {
        title: "Hardware: what each part does",
        points: [
          "CPU runs instructions; RAM holds what is open now and is cleared at power-off; storage (SSD/HDD) keeps files permanently.",
          "The motherboard connects everything; the PSU supplies power; the GPU drives the display.",
          "Symptoms point to parts: no power at all → cable, socket, PSU; beeps and no picture → POST error (often RAM or GPU); slowness with 90%+ memory → more RAM.",
          "Firmware (BIOS/UEFI) starts the computer. UEFI with Secure Boot is required by Windows 11."
        ]
      },
      {
        title: "Operating systems and Windows tools",
        points: [
          "The operating system manages hardware and runs applications. Drivers let it talk to each device.",
          "Know where things are: Settings, Task Manager (Ctrl + Shift + Esc), Device Manager, Event Viewer, Control Panel > Programs, Windows Update.",
          "Standard users cannot install software or change system settings; administrators can. Give people the least access they need.",
          "Repair tools: Roll Back Driver, Safe Mode, sfc /scannow, DISM /RestoreHealth, System Restore."
        ]
      },
      {
        title: "Installing and removing software",
        points: [
          "Install only approved software from trusted sources, and check licences and system requirements first.",
          "In organisations, software is usually deployed centrally (Intune, SCCM/Configuration Manager, Company Portal) rather than installed by hand.",
          "Uninstall from Settings > Apps > Installed apps. Restart if the installer asks.",
          "If an app fails after an update, check the vendor's known issues before reinstalling."
        ]
      },
      {
        title: "A troubleshooting method that always works",
        points: [
          "1. Identify the problem: ask what happens, when it started, what changed, who else is affected.",
          "2. Form a theory of the cause, starting with the simple and obvious.",
          "3. Test the theory. If it is wrong, form a new one or escalate.",
          "4. Plan and apply the fix. 5. Verify it works for the user. 6. Document it in the ticket."
        ]
      }
    ],
    practice: [...ids("cf", 1, 14), ...ids("os", 1, 14), "or01", "dx01", "dx02", "gf01", "gf06", "gf09"],
    exercises: [
      { title: "Inventory your own computer", steps: ["Open Settings > System > About and note the CPU, installed RAM, Windows edition and version.", "Open Task Manager > Performance and note disk type (SSD/HDD), memory in use and GPU.", "Write down which part you would upgrade first for a user who runs many browser tabs, and why."] },
      { title: "Explore Device Manager safely", steps: ["Open Device Manager (right-click Start).", "Find your network adapter and open Properties > Driver. Note the driver version and date.", "Find where 'Roll Back Driver' and 'Update driver' are. Do not change anything."] },
      { title: "Read the event logs", steps: ["Open Event Viewer > Windows Logs > System.", "Filter for Error and Critical events from the last 7 days.", "Pick one error, search its Event ID and source, and write one sentence on what it means."] },
      { title: "Check startup impact", steps: ["Open Task Manager > Startup apps.", "List the apps with 'High' impact.", "Decide which ones a typical office user could safely disable, and why."] }
    ]
  },
  {
    key: "cloud", num: 2, title: "Master Microsoft 365 / Google Workspace",
    summary: "Email, documents, spreadsheets, calendars, file sharing, permissions and collaboration.",
    lessons: [
      {
        title: "The two suites side by side",
        points: [
          "Mail: Outlook ↔ Gmail. Documents: Word ↔ Docs. Spreadsheets: Excel ↔ Sheets. Slides: PowerPoint ↔ Slides.",
          "Storage: OneDrive (personal) and SharePoint/Teams (team) ↔ My Drive (personal) and Shared drives (team).",
          "Meetings and chat: Teams ↔ Google Meet and Google Chat. Calendars: Outlook Calendar ↔ Google Calendar.",
          "Administration: Microsoft 365 admin center ↔ Google Admin console (users, licences, groups, password resets)."
        ]
      },
      {
        title: "Sharing and permissions",
        points: [
          "Google roles: Viewer, Commenter, Editor. Microsoft: Can view, Can edit (and Can review in some apps).",
          "Link types: Specific people (safest), People in your organisation, Anyone (avoid for internal or confidential files).",
          "Team files belong in Shared drives or SharePoint/Teams, not in one person's personal drive, so they survive staff changes.",
          "Share a link to one file instead of emailing attachments: everyone edits the same version and history is kept."
        ]
      },
      {
        title: "Common user problems and fixes",
        points: [
          "Mailbox full → archive, empty Deleted Items, remove large attachments (sort by size).",
          "Overwritten or deleted content → Version history or the Recycle Bin / Trash (OneDrive, SharePoint and Drive keep both).",
          "No mailbox or apps for a new user → check the licence in the admin center.",
          "Emails from outside missing → Junk folder, rules, then quarantine and message trace.",
          "Calendar privacy → share free/busy only unless more is needed; use delegates for assistants."
        ]
      },
      {
        title: "Useful spreadsheet skills",
        points: [
          "Formulas start with '='. SUM, AVERAGE, COUNTIF, IF, VLOOKUP/XLOOKUP cover most office needs.",
          "$A$1 is an absolute reference; press F4 to toggle. '#####' means the column is too narrow.",
          "Filters, sorting and conditional formatting help users find problems in data quickly.",
          "Protect sheets or ranges when others should not change formulas."
        ]
      }
    ],
    practice: [...ids("of", 1, 14), ...ids("gw", 1, 7), "sc05"],
    exercises: [
      { title: "Share a file the right way", steps: ["Create a test document in OneDrive or Google Drive.", "Share it with one person as 'can view' (or Commenter) using a Specific people link.", "Change it to 'can edit', then remove access. Note where each setting is."] },
      { title: "Recover an earlier version", steps: ["Type three lines in a cloud document and wait a minute.", "Replace the text and save.", "Open Version history and restore the first version."] },
      { title: "Set up a mail rule and a shared calendar", steps: ["Create a rule that moves messages from a chosen sender into a folder.", "Share your calendar with a colleague as free/busy only.", "Write two sentences explaining both settings to a user."] },
      { title: "Build a small ticket report", steps: ["In Excel or Sheets, enter 15 sample tickets with columns: ID, Date, Category, Priority, Status, Minutes to resolve.", "Use COUNTIF to count tickets per category and AVERAGE for resolution time.", "Add a filter and highlight Priority 1 tickets with conditional formatting."] }
    ]
  },
  {
    key: "network", num: 3, title: "Understand basic networking",
    summary: "IP addresses, Wi-Fi, DNS, VPNs, routers and basic connectivity troubleshooting.",
    lessons: [
      {
        title: "Addresses and the settings every PC needs",
        points: [
          "Each device needs an IP address, subnet mask, default gateway (the router) and DNS server. DHCP gives these automatically.",
          "Private ranges: 10.x.x.x, 172.16–31.x.x, 192.168.x.x. With mask 255.255.255.0 (/24) the first three numbers are the network.",
          "169.254.x.x (APIPA) means no reply from DHCP: check the cable or Wi-Fi, then the DHCP server.",
          "ipconfig /all shows all settings; ipconfig /release and /renew request a new address."
        ]
      },
      {
        title: "Devices: switch, router, access point, firewall",
        points: [
          "Switch: connects devices in one network (MAC addresses). Router: connects different networks (IP addresses).",
          "Access point: joins Wi-Fi devices to the wired network. Firewall: allows or blocks traffic by rules.",
          "Wi-Fi problems in one area → signal, distance, interference, channel. Use WPA2/WPA3, never WEP.",
          "Many home 'routers' combine modem, router, switch, access point and firewall in one box."
        ]
      },
      {
        title: "DNS and VPN",
        points: [
          "DNS turns names into IP addresses. Ping by IP works but names fail → DNS problem. Test with nslookup; clear cache with ipconfig /flushdns.",
          "A VPN creates an encrypted tunnel from a remote device to the organisation's network.",
          "VPN won't connect but the internet works → check the account, MFA, the client, then the home router or network (try a phone hotspot).",
          "VPN connected but internal names fail → the PC is not using internal DNS over the VPN."
        ]
      },
      {
        title: "Connectivity troubleshooting, inside out",
        points: [
          "Link light and cable → ipconfig → ping 127.0.0.1 → ping own IP → ping gateway → ping 8.8.8.8 → nslookup a name.",
          "The first step that fails shows where the problem is.",
          "tracert shows the hops to a destination and where traffic stops.",
          "Scope first: one user (their PC or cable) or many users (shared switch, DHCP, internet link)."
        ]
      }
    ],
    practice: [...ids("nw", 1, 15), ...ids("cm", 1, 6), ...ids("vp", 1, 3), "or02", "ma02", "dx05", "ls01", "ls08", "ls10"],
    exercises: [
      { title: "Read your own network settings", steps: ["Run ipconfig /all.", "Write down your IP address, subnet mask, default gateway, DNS servers, DHCP server and MAC address.", "Decide whether your address came from DHCP and explain how you know."] },
      { title: "Run the inside-out test", steps: ["Run, in order: ping 127.0.0.1, ping <your IP>, ping <your gateway>, ping 8.8.8.8, nslookup example.com.", "Note which steps succeed.", "Write what you would suspect if each step had failed."] },
      { title: "Trace a route", steps: ["Run tracert to a well-known website.", "Count the hops and find the first hop outside your network.", "Explain what it would mean if the trace stopped at hop 2."] },
      { title: "Check Wi-Fi details", steps: ["Run netsh wlan show interfaces.", "Note the signal %, band (2.4 or 5 GHz), channel and authentication (WPA2/WPA3).", "Walk to another room and compare the signal."] }
    ]
  },
  {
    key: "ticketing", num: 4, title: "Learn ticketing systems",
    summary: "How tools such as ServiceNow, Jira Service Management or similar help desks track IT issues.",
    lessons: [
      {
        title: "Why tickets matter",
        points: [
          "Every request is recorded, prioritised, assigned and tracked to the end, so nothing is lost.",
          "Tickets give history for repeat issues, data for reports, and proof that SLAs were met.",
          "Common tools: ServiceNow, Jira Service Management, Freshservice, Zendesk, ManageEngine ServiceDesk Plus. The concepts are the same in all of them."
        ]
      },
      {
        title: "Ticket types and priority",
        points: [
          "Incident: something is broken or degraded. Service request: a planned, routine request (new account, software, access).",
          "Problem: the root cause behind repeated incidents. Change: a planned modification that needs approval.",
          "Priority = impact × urgency. Organisation-wide email outage → P1. One user's wallpaper → P4.",
          "SLA targets set response and resolution times for each priority."
        ]
      },
      {
        title: "Life cycle and statuses",
        points: [
          "New → Assigned → In progress → Pending (waiting for user or vendor) → Resolved → Closed.",
          "Use Pending when you are waiting on someone else; it often pauses the SLA clock. Always add a note saying what you are waiting for.",
          "Resolve only after applying the fix; close after the user confirms (or automatically after the agreed time).",
          "Escalate with full notes: symptoms, scope, what was tried, results."
        ]
      },
      {
        title: "Writing a good ticket",
        points: [
          "Short summary: '[Item] – [symptom] – [scope]', e.g. 'HR-Printer-2F – jobs stuck in queue – 6 users'.",
          "Description: what happens, when it started, error text or screenshot, what changed, who is affected.",
          "Work notes: each step and its result. Resolution: cause + fix, never just 'Fixed'.",
          "Link to a knowledge base article, or write one when the fix will be needed again."
        ]
      }
    ],
    practice: ["su01", "su03", "su05", "su08", "su10", "su11", "su12", ...ids("tk", 1, 5), "cu10", "cu11", "sc08", "or07"],
    exercises: [
      { title: "Try a free service desk", steps: ["Create a free Jira Service Management site, or use a free trial or developer instance of another help-desk tool.", "Create a request type 'Printer problem' and submit one test ticket as a customer.", "Move it through the statuses: Assigned, In progress, Pending, Resolved."] },
      { title: "Prioritise ten tickets", steps: ["Write ten short issues (from 'email down for everyone' to 'new mouse request').", "Give each an impact and urgency (High/Medium/Low) and the resulting priority.", "Explain the order in which you would handle them."] },
      { title: "Rewrite weak tickets", steps: ["Take three vague tickets: 'Internet broken', 'PC slow', 'Can't print'.", "Rewrite each with item, symptom, scope, time, error and actions tried.", "Add a proper resolution note for each, assuming a likely fix."] }
    ]
  },
  {
    key: "communication", num: 5, title: "Build communication skills",
    summary: "Communicate clearly with users across different countries, languages and time zones.",
    lessons: [
      {
        title: "Listening and questioning",
        points: [
          "Let the user explain without interrupting, then summarise: 'So since this morning Outlook says disconnected, and only on your laptop?'",
          "Open questions to explore ('What happens when you…?'), closed questions to confirm ('Is the light green?').",
          "Ask for the exact error message or a screenshot (Win + Shift + S)."
        ]
      },
      {
        title: "Plain language",
        points: [
          "Describe the effect and the fix, not the jargon: 'Your computer couldn't get its network settings, I reconnected it.'",
          "One instruction at a time, in full sentences, and wait for the result.",
          "Avoid slang and abbreviations, especially with people using a second language.",
          "Be calm and positive with upset users: acknowledge, then focus on the next step."
        ]
      },
      {
        title: "Working across time zones",
        points: [
          "Muscat is UTC+4 all year. London is UTC+0 in winter and UTC+1 in summer, so the difference changes.",
          "Always write the time zone in messages and invitations: '13:00 GST (09:00 GMT)'.",
          "Use the calendar's scheduling assistant or world clock instead of mental arithmetic.",
          "Prefer asynchronous updates (clear written status) when working hours barely overlap."
        ]
      },
      {
        title: "Written updates that work",
        points: [
          "Structure: what happened → what we did → current status → what the user needs to do → when the next update comes.",
          "After a call, send a short summary and add it to the ticket.",
          "For outages: send updates at regular intervals even when there is no news.",
          "Be honest about delays and give a realistic time rather than a promise."
        ]
      }
    ],
    practice: [...ids("cu", 1, 14), ...ids("rc", 1, 3), "dx02", "dx03", "gf11"],
    exercises: [
      { title: "Explain without jargon", steps: ["Pick three technical fixes (DNS cache flush, driver rollback, DHCP renew).", "Write a one-sentence explanation of each for a non-technical user.", "Ask a friend outside IT whether they understood."] },
      { title: "Write an outage update", steps: ["Imagine Wi-Fi is down on one floor.", "Write the first message, a 30-minute update and the resolution message.", "Each must say: what is affected, what is being done, and when the next update comes."] },
      { title: "Schedule across time zones", steps: ["Find three cities (for example Muscat, London, Kuala Lumpur).", "Find a 30-minute slot inside 08:00–16:00 for all three, if one exists.", "Write the invitation text with all three local times."] }
    ]
  },
  {
    key: "remote", num: 6, title: "Learn remote-support tools",
    summary: "Remote desktop, screen sharing, troubleshooting at a distance and documentation.",
    lessons: [
      {
        title: "The main tools",
        points: [
          "Remote assistance (Quick Assist, TeamViewer, AnyDesk, BeyondTrust, ServiceNow/Intune remote help): share the user's screen and take control with permission.",
          "Remote Desktop (RDP, port 3389): signs in to a machine in its own session, mainly for servers and admin work.",
          "Screen sharing in Teams, Zoom or Google Meet: quick for 'show me the problem', with control on request.",
          "Command-line and management tools (PowerShell remoting, Intune, admin centers) fix many issues without touching the user's screen."
        ]
      },
      {
        title: "Security and consent",
        points: [
          "Verify the user's identity before connecting and only connect to people who contacted the official helpdesk.",
          "Explain what you will do and get consent. Ask the user to close confidential documents.",
          "Never ask for the user's password. Use admin tools or a temporary elevation instead.",
          "End the session properly and make sure the tool is disconnected. Scammers use the same tools, so teach users to refuse unexpected support calls."
        ]
      },
      {
        title: "Troubleshooting at a distance",
        points: [
          "Collect evidence first: screenshot, exact error, ipconfig output, recent changes.",
          "If the remote tool itself cannot connect, guide the user by phone through basic checks (network, restart).",
          "For home users: test another network (phone hotspot) to separate home-network problems from device problems.",
          "Confirm the fix with the user while still connected, then document everything in the ticket."
        ]
      }
    ],
    practice: ["su06", "su14", ...ids("rs", 1, 4), "ls10", "sc10", "cs07", "cs11", "cu06"],
    exercises: [
      { title: "Run a Quick Assist session", steps: ["With a friend or a second PC, open Quick Assist on both.", "Give help: share the code, let the other side allow screen sharing, then request control.", "Note every prompt the user sees, then end the session."] },
      { title: "Write a remote-session script", steps: ["Write the exact words you would use to: introduce yourself, verify identity, ask consent, explain the steps, confirm the fix and end.", "Keep it under 150 words.", "Practise it aloud."] },
      { title: "Document a session", steps: ["Using the ticket template in track 7, record a practice remote session.", "Include the start and end time, consent, actions, result and follow-up."] }
    ]
  },
  {
    key: "portfolio", num: 7, title: "Create a small portfolio",
    summary: "Show practical examples: troubleshooting guides, help-desk tickets, network diagrams, Microsoft 365 administration exercises and IT documentation.",
    lessons: [
      {
        title: "What a good support portfolio shows",
        points: [
          "That you can solve problems step by step, write clearly, and document your work so others can repeat it.",
          "Five to eight short, tidy pieces are better than many unfinished ones.",
          "Use invented names and data only. Never include real company data, passwords, IP plans or screenshots with personal information.",
          "Publish as a PDF, a shared folder, a simple website or a public GitHub repository, and link it in your CV."
        ]
      }
    ],
    practice: [],
    exercises: [],
    portfolio: [
      {
        key: "guide", title: "IT troubleshooting guide",
        why: "Shows you can turn a common problem into clear, repeatable steps.",
        steps: ["Pick a common issue (no internet on one PC, printer queue stuck, Outlook not syncing).", "Fill in the template: symptoms, quick checks, step-by-step diagnosis, fixes, when to escalate.", "Add one or two screenshots from your own test machine."],
        file: "troubleshooting-guide.md",
        template: `# Troubleshooting guide: [Issue name, e.g. "PC has no internet access"]

**Applies to:** [Windows 11 desktops and laptops]
**Audience:** [Level 1 service desk]
**Last updated:** [date]  |  **Author:** [your name]

## 1. Symptoms
- [What the user sees, e.g. "No internet" icon, websites do not load]
- [Error messages, exact text]

## 2. Questions to ask first
- Is anyone else affected? (one user = local cause, many users = shared cause)
- When did it start, and did anything change (move, update, new device)?
- Wired or Wi-Fi? Office or home?

## 3. Quick checks (2 minutes)
1. [Cable connected / Wi-Fi on / airplane mode off]
2. [Link light on the network port]
3. [Restart the device if not done today]

## 4. Step-by-step diagnosis
| Step | Action | Result means |
|------|--------|--------------|
| 1 | ipconfig /all | 169.254.x.x → DHCP or connection problem |
| 2 | ping [gateway] | Fails → local network or cable |
| 3 | ping 8.8.8.8 | Fails → internet link or firewall |
| 4 | nslookup example.com | Fails → DNS |

## 5. Fixes
- [Problem A] → [fix]
- [Problem B] → [fix]

## 6. When to escalate
- [e.g. Several users affected, switch or DHCP server suspected → Network team, Priority 2]
- Include: scope, results of each step above, ticket number.

## 7. Verify and document
- Confirm with the user that [service] works.
- Resolution note: Cause + Fix + Prevention.
`
      },
      {
        key: "tickets", title: "Help-desk ticket examples",
        why: "Shows you can record, prioritise and resolve requests professionally.",
        steps: ["Write three tickets: one incident, one service request and one escalated incident.", "Use realistic but invented details. Fill every field, including work notes and resolution.", "Add a one-line lesson learned to each."],
        file: "ticket-examples.md",
        template: `# Help-desk ticket examples

## Ticket INC-0001 (Incident)
| Field | Value |
|-------|-------|
| Summary | [Item] – [symptom] – [scope], e.g. "HR-Printer-2F – jobs stuck in queue – 6 users" |
| Caller | [Name, department, contact] |
| Category | [Hardware / Software / Network / Access / Email] |
| Impact / Urgency / Priority | [Medium / High / P2] |
| Opened / Resolved | [date time] / [date time] |
| Status | Closed |

**Description:** [What happens, since when, error text, what changed, who is affected]

**Work notes:**
- [time] [Action] → [result]
- [time] [Action] → [result]

**Resolution:** Cause: [root cause]. Fix: [what was done]. Verified with user at [time].
**Lesson learned / KB:** [link or one line]

---

## Ticket REQ-0002 (Service request)
| Field | Value |
|-------|-------|
| Summary | [e.g. "New starter – account, laptop and M365 licence – starts 1 March"] |
| Requested by / Approved by | [manager] / [approver] |
| Status | Closed |

**Tasks:** [Create account in AD/Entra ID] · [Assign licence] · [Add to groups] · [Prepare laptop] · [Send welcome email]
**Completion note:** [what was delivered and when]

---

## Ticket INC-0003 (Escalated)
**Summary:** [e.g. "2nd floor – no network – 8 users"]
**Escalated to:** [Network team] at [time] with Priority [P1/P2]
**Escalation note:** Scope: [...]. Checked: [...]. Results: [...]. Suspected cause: [...].
**User updates sent:** [times]
**Resolution / root cause:** [...]
`
      },
      {
        key: "diagram", title: "Network diagram",
        why: "Shows you understand how an office network fits together and can document it.",
        steps: ["Draw a small office network: internet/modem, router/firewall, switch, access point, PCs, printer, server.", "Use draw.io (diagrams.net), Visio or PowerPoint shapes. Label every device with its name and IP address.", "Add an IP plan table and a short legend. The sample below shows the idea."],
        file: "network-diagram-notes.md",
        figure: "lan-basic",
        template: `# Network diagram: [Office name] (sample / invented data)

**Drawn with:** [draw.io / Visio]  |  **Date:** [date]  |  **Author:** [your name]

## Diagram
[Insert image: office-network.png]

## Devices
| Device | Name | Model / role | Location |
|--------|------|--------------|----------|
| Modem / ONT | ISP-ONT-01 | ISP fibre terminal | Comms room |
| Router / firewall | FW-01 | Internet gateway, NAT, firewall | Comms room |
| Switch | SW-01 | 24-port PoE switch | Comms room rack |
| Access point | AP-01 | Ceiling Wi-Fi AP (PoE) | Open office |
| File server | SRV-01 | Files and print server | Comms room rack |
| Printer | PRN-01 | Network printer | Corridor |

## IP plan (192.168.10.0/24)
| Range / address | Use |
|-----------------|-----|
| 192.168.10.1 | Default gateway (FW-01) |
| 192.168.10.2 – .19 | Network devices and servers (static) |
| 192.168.10.20 – .29 | Printers (DHCP reservations) |
| 192.168.10.50 – .200 | DHCP pool for PCs and laptops |
| DNS | 192.168.10.5 (SRV-01) |

## Notes
- Wi-Fi: SSID "[name]", WPA3/WPA2-Enterprise. Guests on a separate VLAN.
- Backups: [where and how often]
`
      },
      {
        key: "m365", title: "Microsoft 365 administration exercises",
        why: "Shows hands-on admin skills that service desks use every day.",
        steps: ["Get a free test tenant (for example through the Microsoft 365 Developer Program, if you qualify) or use a trial.", "Complete the tasks in the template and record each with a screenshot (hide any real data).", "Write what you did, where in the admin center, and how you checked it worked."],
        file: "m365-admin-exercises.md",
        template: `# Microsoft 365 administration exercises (test tenant)

| # | Task | Where | Done | How I verified |
|---|------|-------|------|----------------|
| 1 | Create a user "Test User" with a temporary password and require change at sign-in | Admin center > Users > Active users | [ ] | Signed in as the user |
| 2 | Assign a licence that includes Exchange and Teams | User > Licenses and apps | [ ] | Mailbox appeared in Outlook on the web |
| 3 | Reset a password and unblock sign-in | User > Reset password / Block sign-in | [ ] | |
| 4 | Create a Microsoft 365 group or security group and add two users | Teams & groups | [ ] | |
| 5 | Create a shared mailbox "helpdesk@" and give two users Full Access | Teams & groups > Shared mailboxes | [ ] | Opened it in Outlook |
| 6 | Share a SharePoint/OneDrive folder with "Specific people" only | OneDrive / SharePoint | [ ] | |
| 7 | Restore an earlier file version from Version history | OneDrive | [ ] | |
| 8 | Run a message trace for a missing email | Exchange admin center > Mail flow | [ ] | |
| 9 | Enable MFA for a test user (or check Security defaults) | Entra admin center | [ ] | |
| 10 | Offboard a user: block sign-in, convert mailbox to shared, remove licence | Users | [ ] | |

## Notes and screenshots
- [Task #] – [what I learned, any problem and how I solved it]

*Equivalent in Google Workspace: Admin console > Directory > Users, Groups, Apps > Gmail, and Drive sharing settings.*
`
      },
      {
        key: "docs", title: "IT documentation",
        why: "Shows you can write procedures and knowledge base articles that others can follow.",
        steps: ["Write one knowledge base article for users (for example 'Connect to the meeting-room projector').", "Write one procedure for technicians (for example 'New starter setup checklist').", "Keep sentences short, number the steps, and add a 'Last reviewed' date."],
        file: "it-documentation.md",
        template: `# Knowledge base article: [Title, e.g. "Connect your laptop to the meeting-room projector"]

**Audience:** All staff  |  **Applies to:** [Windows 11 laptops]  |  **Last reviewed:** [date]

## Before you start
- [You need: HDMI cable in the room, laptop charged]

## Steps
1. [Connect the HDMI cable to your laptop.]
2. [Turn on the projector and select input HDMI 1.]
3. [Press Windows + P and choose Duplicate.]

## If it does not work
- "No signal" → [check the input; press Windows + P again]
- Still not working → contact the IT Helpdesk on [extension] and quote the room number.

---

# Procedure: [Title, e.g. "New starter setup"]

**Owner:** IT Service Desk  |  **Version:** 1.0  |  **Last reviewed:** [date]

## Purpose
[Make sure new employees can work from their first day.]

## Steps
| # | Task | Responsible | Done |
|---|------|-------------|------|
| 1 | Receive approved request from HR/manager | Service desk | [ ] |
| 2 | Create account and add to the role's security groups | Service desk | [ ] |
| 3 | Assign Microsoft 365 licence | Service desk | [ ] |
| 4 | Prepare and update laptop, install approved apps | Technician | [ ] |
| 5 | Test sign-in, email, Teams, printers and shared folders | Technician | [ ] |
| 6 | Hand over equipment and explain how to contact IT | Technician | [ ] |
| 7 | Close the request with notes | Service desk | [ ] |

## Related
- [Leaver procedure] · [Password policy]
`
      }
    ]
  }
];
