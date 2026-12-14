// QUESTION BANK, part 6: learning-path topics
// Google Workspace and Microsoft 365 collaboration, VPN, ticketing tools,
// remote-support tools and communication with remote users.

export const cloudWork = [
  {
    id: "gw01", category: "office", type: "mcq", difficulty: "Beginner",
    question: "A manager wants a colleague to add comments to a Google Docs file but not change the text. Which sharing role should be given?",
    options: ["Viewer", "Commenter", "Editor", "Owner"],
    answer: 1,
    explanation: "Google Drive has three main sharing roles: Viewer (read only), Commenter (read and add comments or suggestions) and Editor (change the content and share it). Commenter gives exactly what is needed, which follows least privilege.",
    wrong: { 0: "Viewers can read the file but cannot add comments.", 2: "Editors can change the text, which is more access than needed.", 3: "Ownership transfers full control of the file and is never needed for commenting." }
  },
  {
    id: "gw02", category: "office", type: "scenario", difficulty: "Intermediate",
    question: "A team keeps all its project files in one employee's personal 'My Drive' (Google Workspace) or personal OneDrive (Microsoft 365). The employee is leaving next month. What is the best long-term fix?",
    options: ["Ask the employee to email all files to the team before leaving", "Move the files to a Shared drive (Google) or a SharePoint/Teams site (Microsoft 365) that belongs to the team", "Keep the employee's account active forever so the files stay available", "Copy the files to a USB drive and store it in the office"],
    answer: 1,
    explanation: "Files in a personal drive belong to that user, and they can become inaccessible when the account is disabled. Shared drives and SharePoint/Teams sites are owned by the team or organisation, so files stay available when members change, and permissions are managed in one place.",
    wrong: { 0: "Emailing files creates scattered copies with no single up-to-date version.", 2: "Leaving former employees' accounts active is a security risk and usually breaks licensing rules.", 3: "A USB copy is unmanaged, easy to lose and not shared with the team." }
  },
  {
    id: "gw03", category: "office", type: "mcq", difficulty: "Beginner",
    question: "In OneDrive or SharePoint, a user wants to share a confidential file with two named colleagues only. Which link type should they choose?",
    options: ["Anyone with the link", "People in your organisation", "Specific people", "Copy the file into a public folder"],
    answer: 2,
    explanation: "'Specific people' links work only for the people named, who must sign in. 'People in your organisation' lets any colleague who gets the link open it, and 'Anyone' links work for anyone, even outside the organisation, so they should not be used for confidential files.",
    wrong: { 0: "'Anyone' links can be forwarded and opened by people outside the organisation.", 1: "Any employee who receives the link could open the file." }
  },
  {
    id: "gw04", category: "office", type: "match", difficulty: "Beginner",
    question: "Match each Microsoft 365 app with the Google Workspace app that does the same job.",
    pairs: [
      ["Outlook (mail)", "Gmail"],
      ["Word", "Google Docs"],
      ["Excel", "Google Sheets"],
      ["OneDrive", "Google Drive"],
      ["Teams meetings", "Google Meet"]
    ],
    explanation: "Many organisations use one of the two suites, and support staff are often asked to help with both. The tasks are the same (mail, documents, spreadsheets, cloud storage, meetings), so skills transfer easily once you know the matching app names."
  },
  {
    id: "gw05", category: "office", type: "scenario", difficulty: "Intermediate",
    question: "A user accidentally overwrote important content in a shared Excel file stored in OneDrive about an hour ago and saved it. What is the quickest way to get the earlier content back?",
    options: ["Restore an earlier version from Version history", "Ask the server team to restore last night's backup of the whole server", "Tell the user the content is lost and must be typed again", "Empty the Recycle Bin"],
    answer: 0,
    explanation: "OneDrive, SharePoint and Google Drive keep version history automatically. Opening File > Info > Version History (or right-click > Version history) lets the user view and restore the earlier version in seconds, without affecting other files.",
    wrong: { 1: "A full backup restore is slow, would lose other people's recent changes and is not needed.", 3: "The Recycle Bin holds deleted files, not earlier versions of a saved file." }
  },
  {
    id: "gw06", category: "office", type: "mcq", difficulty: "Intermediate",
    question: "A new employee can sign in to Microsoft 365 but has no Outlook mailbox and cannot open Teams. In the Microsoft 365 admin center, what is the most likely missing step?",
    options: ["The user has not been assigned a licence that includes Exchange and Teams", "The user's PC needs more RAM", "The user must be added as a Global Administrator", "The user's password is too short"],
    answer: 0,
    explanation: "In Microsoft 365, creating a user account gives an identity, but services such as Exchange Online (mailbox) and Teams come with a licence. Assigning the right licence under Users > Active users > Licenses and apps creates the mailbox and enables the apps, usually within minutes.",
    wrong: { 2: "Admin roles are never needed to use mail and Teams, and giving them breaks least privilege.", 3: "A password problem would stop sign-in completely." }
  },
  {
    id: "gw07", category: "office", type: "tf", difficulty: "Beginner",
    question: "Sharing your calendar as 'free/busy only' lets colleagues see when you are available without seeing the subject or details of your meetings.",
    options: ["True", "False"],
    answer: 0,
    explanation: "Both Outlook and Google Calendar let you choose how much to share: free/busy only, limited details (titles), or full details. Free/busy is enough for scheduling and protects private meeting details."
  },
  {
    id: "vp01", category: "networking", type: "mcq", difficulty: "Beginner",
    question: "What does a VPN (Virtual Private Network) do for an employee working from home?",
    options: ["It makes the home internet connection faster", "It creates an encrypted tunnel to the organisation's network so internal systems can be used securely", "It replaces the need for a password", "It removes viruses from the laptop"],
    answer: 1,
    explanation: "A VPN encrypts traffic between the device and the organisation's VPN gateway, so the remote device can reach internal systems (file shares, intranet, internal apps) as if it were in the office, and the data is protected on untrusted networks such as home or hotel Wi-Fi.",
    wrong: { 0: "A VPN often adds a little delay; it does not speed up the connection.", 2: "VPNs usually require sign-in, often with MFA.", 3: "Malware protection is the job of endpoint security software." }
  },
  {
    id: "vp02", category: "networking", type: "troubleshooting", difficulty: "Intermediate",
    question: "A remote user's VPN shows 'Connected'. They can open internal sites by IP address (for example http://10.20.1.15) but not by name (http://intranet). What is the most likely cause?",
    options: ["The VPN is not encrypting traffic", "Internal names are not being resolved: the PC is not using the organisation's DNS servers over the VPN", "The user's password has expired", "The laptop's Wi-Fi card is faulty"],
    answer: 1,
    explanation: "Reaching internal systems by IP proves the tunnel and routing work. Failing names point to DNS: internal names can be resolved only by internal DNS servers, which the VPN client should assign. Check with ipconfig /all and nslookup intranet, then reconnect the VPN or check its DNS settings.",
    wrong: { 0: "Traffic is reaching internal servers, so the tunnel is working.", 2: "An expired password would stop the VPN from connecting at all.", 3: "Internet and VPN traffic work, so the Wi-Fi card is fine." }
  },
  {
    id: "vp03", category: "networking", type: "tf", difficulty: "Beginner",
    question: "Using the organisation's VPN on public Wi-Fi (for example, in a café or airport) helps protect work data from people on the same network.",
    options: ["True", "False"],
    answer: 0,
    explanation: "On public Wi-Fi, other users or a fake hotspot may try to capture traffic. The VPN encrypts everything between the laptop and the organisation, so intercepted traffic cannot be read. Users should still avoid unknown networks where possible."
  },
  {
    id: "tk01", category: "support", type: "mcq", difficulty: "Intermediate",
    question: "In ticketing tools such as ServiceNow or Jira Service Management, priority is usually calculated from which two factors?",
    options: ["The user's job title and department", "Impact (how many people or services are affected) and urgency (how quickly it hurts the business)", "The time of day and the technician's workload", "The number of emails the user has sent"],
    answer: 1,
    explanation: "Most service desks use an impact × urgency matrix: high impact and high urgency give Priority 1 (critical), while low impact and low urgency give Priority 4 or 5. This keeps prioritisation consistent and fair, whoever reports the issue.",
    wrong: { 0: "Priority is based on business effect, not on who reports it (unless a defined VIP process applies).", 2: "Workload affects scheduling, not the priority of the incident." }
  },
  {
    id: "tk02", category: "support", type: "order", difficulty: "Beginner",
    question: "Arrange the typical life cycle of an incident ticket in a service-desk tool.",
    steps: [
      "New: the ticket is logged with the user's details and description",
      "Assigned: the ticket is categorised, prioritised and given to a technician or group",
      "In progress: the technician investigates and works on it",
      "Pending: waiting for the user or a third party (for example, the user is testing)",
      "Resolved: the fix is applied and the user is asked to confirm",
      "Closed: confirmed or closed automatically after the agreed period"
    ],
    explanation: "Each status tells everyone where the ticket stands. 'Pending' is used when you are waiting for someone else, and in many tools it pauses the SLA clock. 'Resolved' and 'Closed' are separate so the user can confirm the fix before the ticket is finally closed."
  },
  {
    id: "tk03", category: "support", type: "mcq", difficulty: "Beginner",
    question: "Which ticket description is the most useful for another technician?",
    options: ["'Printer broken.'", "'User angry, please call ASAP.'", "'HR-Printer-2F: jobs stuck in queue since 09:10, printer shows Ready and replies to ping, affects 6 HR users. Cancelled first job with no effect. Next: restart spooler on print server.'", "'Same problem as last week.'"],
    answer: 2,
    explanation: "A good ticket names the affected item, the exact symptom, the time it started, the scope, what has already been tried and the next step. Anyone can pick it up without calling the user again, and it becomes useful history for similar issues.",
    wrong: { 0: "It gives no detail about the symptom, scope or actions.", 3: "Other technicians cannot know what 'last week' refers to." }
  },
  {
    id: "tk04", category: "support", type: "tf", difficulty: "Beginner",
    question: "Writing a knowledge base article for a common fix (for example, 'How to connect to the meeting-room projector') can reduce the number of repeat tickets.",
    options: ["True", "False"],
    answer: 0,
    explanation: "Knowledge base articles let users solve simple issues themselves and help technicians fix them faster and the same way every time. Most ticketing tools (ServiceNow, Jira Service Management, Freshservice) link articles to tickets and suggest them to users."
  },
  {
    id: "tk05", category: "support", type: "scenario", difficulty: "Intermediate",
    question: "You have asked a user to restart their laptop and test the fix, but they are in meetings until tomorrow. What should you do with the ticket?",
    options: ["Close it as resolved now", "Leave it 'In progress' without a note", "Set it to 'Pending (awaiting user)' with a note of what the user must test and when you will follow up", "Delete the ticket and ask the user to open a new one later"],
    answer: 2,
    explanation: "'Pending' shows the ticket is waiting on the user, often pauses the SLA timer, and the note tells anyone what happens next. Closing before the user confirms risks reopening, and leaving no note makes the ticket look neglected.",
    wrong: { 0: "The fix has not been confirmed yet.", 3: "Deleting tickets loses the history and the SLA record." }
  },
  {
    id: "rs01", category: "support", type: "mcq", difficulty: "Beginner",
    question: "You want to help a user with Windows Quick Assist. How does the connection start?",
    options: ["You ask the user for their Windows password", "You sign in to Quick Assist, give the user a short security code, the user enters it and allows screen sharing", "The user emails you a file from their desktop", "You connect without telling the user"],
    answer: 1,
    explanation: "In Quick Assist the helper generates a code that is valid for a short time. The user enters it, sees who is connecting and chooses to allow viewing or control. The user can stop the session at any time. Only give codes to users who called the official helpdesk, because scammers misuse remote tools.",
    wrong: { 0: "Technicians never need a user's password for remote support.", 3: "Remote sessions always require the user's knowledge and consent." }
  },
  {
    id: "rs02", category: "support", type: "mcq", difficulty: "Intermediate",
    question: "What is the main difference between Remote Desktop (RDP) and a remote assistance tool such as Quick Assist or TeamViewer?",
    options: ["There is no difference", "RDP signs in to the computer as a user in its own session (the local user is signed out or locked), while remote assistance shares the user's current screen so both see the same thing", "RDP works only on Mac computers", "Remote assistance tools cannot transfer control of the mouse"],
    answer: 1,
    explanation: "RDP is ideal for administrators working on servers or a PC nobody is using. Remote assistance is used for helping a user live: you see what they see, they can show you the problem, and you can take control with permission.",
    wrong: { 2: "RDP is built into Windows; Macs use a client to connect to it.", 3: "Most remote assistance tools allow control when the user permits it." }
  },
  {
    id: "rs03", category: "support", type: "order", difficulty: "Intermediate",
    question: "Arrange the steps of a professional remote-support session.",
    steps: [
      "Verify the user's identity and open or update the ticket",
      "Explain what you will do and get the user's consent to connect",
      "Start the session and ask the user to close confidential documents",
      "Diagnose and fix the issue, explaining the main steps",
      "Confirm with the user that the problem is solved",
      "End the session, make sure it is disconnected, and document the work in the ticket"
    ],
    explanation: "Identity and consent protect the user and the organisation. Keeping the user informed builds trust, confirming the fix avoids reopened tickets, and closing the session properly plus documenting finishes the job."
  },
  {
    id: "rs04", category: "support", type: "tf", difficulty: "Beginner",
    question: "If the user cannot describe an error clearly, asking them to send a screenshot (for example with Win + Shift + S) is a good way to see the exact message.",
    options: ["True", "False"],
    answer: 0,
    explanation: "A screenshot shows the exact error text, codes and context, which can be searched and attached to the ticket. Win + Shift + S opens the Snipping Tool overlay, and the image can be pasted into the chat or ticket."
  },
  {
    id: "rc01", category: "service", type: "scenario", difficulty: "Intermediate",
    question: "You work in Muscat (UTC+4). A user in London (UTC+0) needs a 30-minute remote session, and both of you work 8:00 to 16:00 local time. Which time in Muscat works for both?",
    options: ["08:30 Muscat time", "13:00 Muscat time", "17:30 Muscat time", "07:00 Muscat time"],
    answer: 1,
    explanation: "London is 4 hours behind Muscat (in winter). 13:00 in Muscat is 09:00 in London, inside both working days. Times before 12:00 in Muscat are before 08:00 in London. Always state the time zone in invitations (for example, '13:00 GST / 09:00 GMT') and remember that daylight saving time changes the difference in summer.",
    wrong: { 0: "08:30 in Muscat is 04:30 in London.", 2: "17:30 in Muscat is after your working day.", 3: "07:00 in Muscat is 03:00 in London." }
  },
  {
    id: "rc02", category: "service", type: "mcq", difficulty: "Beginner",
    question: "A remote user who speaks English as a second language reports a problem by chat. Which reply is the clearest?",
    options: ["'Pls do a hard reboot n lmk asap.'", "'Please save your work and restart your computer. When it starts again, open Outlook and tell me if the error message still appears.'", "'Your NIC's DHCP lease probably expired, renew it.'", "'Restart.'"],
    answer: 1,
    explanation: "Short, complete sentences, one step at a time, no slang or abbreviations, and a clear request for feedback work best in writing, especially across languages and cultures.",
    wrong: { 0: "Abbreviations and slang are hard to understand.", 2: "Technical jargon confuses non-technical users.", 3: "Too short: it does not say what to save or what to report back." }
  },
  {
    id: "rc03", category: "service", type: "tf", difficulty: "Beginner",
    question: "After solving an issue on a phone or video call with a remote user, sending a short written summary of what was done and any next steps is good practice.",
    options: ["True", "False"],
    answer: 0,
    explanation: "A written summary confirms what was agreed, helps users who may have missed something on the call, and gives them instructions to follow later. Adding the same summary to the ticket keeps the record complete."
  }
];
