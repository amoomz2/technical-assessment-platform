// QUESTION BANK, part 2 (same format as questions1.js)

export const security = [
  {
    id: "cs01", category: "security", type: "mcq", difficulty: "Beginner",
    question: "Which of the following is the strongest password?",
    options: ["password123", "Ahmed1990", "Blue!Camel_Rain-47river", "qwerty"],
    answer: 2,
    explanation: "Long passwords or passphrases that mix words, numbers and symbols are much harder to guess or crack. Names, birth years, keyboard patterns and common words are easy targets.",
    wrong: { 1: "Names and birth years are easy to guess from social media or personal knowledge." }
  },
  {
    id: "cs02", category: "security", type: "mcq", difficulty: "Beginner",
    question: "What is phishing?",
    options: ["A method of speeding up network traffic", "A fraudulent message that tricks people into revealing information or clicking malicious links", "A type of backup", "A tool for cleaning the hard disk"],
    answer: 1,
    explanation: "Phishing uses emails, texts or calls that pretend to come from a trusted source (a bank, IT department, manager) to steal passwords, money or install malware."
  },
  {
    id: "cs03", category: "security", type: "mcq", difficulty: "Intermediate",
    question: "Which is a common warning sign of a phishing email?",
    options: ["It comes from a colleague you meet daily, about a meeting you arranged", "It creates urgency, such as 'Your account will be closed in 1 hour, verify now'", "It has the organisation's normal email signature and no links", "It was expected and sent through the official ticketing system"],
    answer: 1,
    explanation: "Phishing messages often create pressure or fear so you act without thinking. Other signs: mismatched sender address, links whose real address differs from the text, unexpected attachments, and requests for passwords."
  },
  {
    id: "cs04", category: "security", type: "mcq", difficulty: "Intermediate",
    question: "What does multi-factor authentication (MFA) add to a login?",
    options: ["A longer username", "A second proof of identity, such as a code from an app, in addition to the password", "Automatic password sharing with IT", "Faster login without a password"],
    answer: 1,
    explanation: "MFA combines something you know (password) with something you have (phone, token) or something you are (fingerprint). Even if a password is stolen, the attacker usually cannot log in without the second factor."
  },
  {
    id: "cs05", category: "security", type: "mcq", difficulty: "Intermediate",
    question: "Which type of malware encrypts a victim's files and demands payment to unlock them?",
    options: ["Adware", "Ransomware", "Spyware", "A cookie"],
    answer: 1,
    explanation: "Ransomware locks data and demands a ransom. The best defences are reliable offline or protected backups, patching, email filtering and user awareness. Paying does not guarantee recovery.",
    wrong: { 0: "Adware shows unwanted advertisements.", 2: "Spyware secretly collects information.", 3: "A cookie is a small, normally harmless, file websites use to remember settings." }
  },
  {
    id: "cs06", category: "security", type: "mcq", difficulty: "Beginner",
    question: "What is the main job of a firewall?",
    options: ["To cool down the computer", "To control incoming and outgoing network traffic based on security rules", "To back up files", "To speed up the internet"],
    answer: 1,
    explanation: "A firewall allows or blocks traffic based on rules (ports, addresses, applications). It reduces exposure to attacks but does not replace antivirus software or safe user behaviour."
  },
  {
    id: "cs07", category: "security", type: "tf", difficulty: "Beginner",
    question: "It is acceptable to share your password with an IT support technician over the phone if they ask for it.",
    options: ["True", "False"],
    answer: 1,
    explanation: "Legitimate IT staff never need your password; they can reset it or use admin tools. Requests for passwords are a common social engineering trick, so users should refuse and report them."
  },
  {
    id: "cs08", category: "security", type: "mcq", difficulty: "Intermediate",
    question: "Why should staff lock their computer (Windows + L) when leaving their desk?",
    options: ["To save electricity", "To prevent unauthorised people from using their account or seeing data", "To install updates", "To clear the browser history"],
    answer: 1,
    explanation: "An unlocked computer lets anyone access the user's email, files and systems under their identity. Locking takes a second and is a basic information security habit."
  },
  {
    id: "cs09", category: "security", type: "mcq", difficulty: "Intermediate",
    question: "What does 'HTTPS' and the padlock icon in a browser indicate?",
    options: ["The website is guaranteed to be safe and honest", "The connection between the browser and the website is encrypted", "The website has no advertisements", "The website is a government site"],
    answer: 1,
    explanation: "HTTPS encrypts data in transit so it cannot easily be read or altered. However, phishing sites can also use HTTPS, so users should still check the domain name carefully.",
    wrong: { 0: "Many phishing sites have valid HTTPS certificates. The padlock is about encryption, not trustworthiness." }
  },
  {
    id: "cs10", category: "security", type: "mcq", difficulty: "Advanced",
    question: "What does the '3-2-1' backup rule recommend?",
    options: ["Back up 3 times a day, keep 2 hours, delete after 1 week", "Keep 3 copies of data, on 2 different types of media, with 1 copy off-site", "Use 3 passwords, 2 usernames and 1 PIN", "Restart 3 times, wait 2 minutes, call IT once"],
    answer: 1,
    explanation: "Multiple copies on different media and locations protect against hardware failure, disasters and ransomware. Backups should also be tested regularly to make sure they can be restored."
  },
  {
    id: "cs11", category: "security", type: "mcq", difficulty: "Advanced",
    question: "An attacker phones an employee pretending to be from IT and persuades them to install a 'support tool'. What is this technique called?",
    options: ["Social engineering (vishing)", "Load balancing", "Defragmentation", "Port forwarding"],
    answer: 0,
    explanation: "Social engineering manipulates people rather than technology. Phone-based phishing is called vishing. Users should verify the caller through an official channel, such as calling the helpdesk number themselves."
  },
  {
    id: "cs12", category: "security", type: "tf", difficulty: "Intermediate",
    question: "Plugging an unknown USB flash drive found in the car park into a work computer is a security risk.",
    options: ["True", "False"],
    answer: 0,
    explanation: "Attackers sometimes leave infected USB drives for curious people to find. The drive can carry malware that runs when connected. Unknown devices should be handed to IT."
  },
  {
    id: "cs13", category: "security", type: "mcq", difficulty: "Intermediate",
    question: "What is the 'principle of least privilege'?",
    options: ["Giving every user administrator rights", "Giving users only the access they need to do their job, and no more", "Letting managers use all systems", "Removing all passwords"],
    answer: 1,
    explanation: "Limiting access reduces damage from mistakes, insider misuse and compromised accounts. Access should also be reviewed and removed when staff change roles or leave."
  },
  {
    id: "cs14", category: "security", type: "mcq", difficulty: "Advanced",
    question: "Which action best protects sensitive data stored on a laptop if the laptop is stolen?",
    options: ["Using a bright laptop sticker", "Full-disk encryption such as BitLocker", "Turning down the screen brightness", "Deleting the browser history"],
    answer: 1,
    explanation: "Full-disk encryption makes the data unreadable without the correct key or credentials, even if the drive is removed and connected to another computer."
  }
];

export const office = [
  {
    id: "of01", category: "office", type: "mcq", difficulty: "Beginner",
    question: "In Microsoft Excel, which formula correctly adds the values in cells A1 to A10?",
    options: ["=ADD(A1:A10)", "=SUM(A1:A10)", "=TOTAL(A1-A10)", "SUM A1 to A10"],
    answer: 1,
    explanation: "Formulas start with '=', and SUM adds a range written with a colon (A1:A10). Excel has no ADD function, and without '=' Excel treats the entry as text."
  },
  {
    id: "of02", category: "office", type: "mcq", difficulty: "Intermediate",
    question: "In Excel, what does the dollar sign do in the reference $B$2?",
    options: ["Formats the cell as currency", "Makes the reference absolute so it does not change when the formula is copied", "Hides the cell", "Sorts the column"],
    answer: 1,
    explanation: "$B$2 is an absolute reference: copying the formula keeps pointing to B2. Without $, references are relative and shift. You can press F4 to toggle between reference types."
  },
  {
    id: "of03", category: "office", type: "mcq", difficulty: "Intermediate",
    question: "An Excel cell shows '#####'. What does this usually mean?",
    options: ["The formula has an error", "The column is too narrow to display the value", "The file is corrupted", "The cell is password protected"],
    answer: 1,
    explanation: "'#####' usually means a number or date is too wide for the column. Widening the column (double-click the column border) shows the value. A negative date or time can also cause it."
  },
  {
    id: "of04", category: "office", type: "mcq", difficulty: "Beginner",
    question: "In Microsoft Word, which feature automatically creates a table of contents?",
    options: ["Using Heading styles, then References > Table of Contents", "Typing page numbers manually", "Inserting a text box", "Using the Format Painter"],
    answer: 0,
    explanation: "Word builds a table of contents from text formatted with Heading 1, Heading 2, etc. When headings change, right-click the table and choose 'Update Field'."
  },
  {
    id: "of05", category: "office", type: "mcq", difficulty: "Intermediate",
    question: "In Microsoft Outlook, what is the difference between CC and BCC?",
    options: ["There is no difference", "CC recipients are visible to everyone; BCC recipients are hidden from other recipients", "BCC sends the email faster", "CC is only for external emails"],
    answer: 1,
    explanation: "Use BCC when emailing many people who should not see each other's addresses, which protects privacy. CC is for people who should be informed openly."
  },
  {
    id: "of06", category: "office", type: "mcq", difficulty: "Intermediate",
    question: "A user's Outlook shows 'Mailbox full' and they cannot send emails. What is the best advice?",
    options: ["Create a new user account", "Delete or archive old emails, empty Deleted Items, and remove large attachments", "Reinstall Windows", "Turn off the computer for a day"],
    answer: 1,
    explanation: "The mailbox has reached its storage quota. Clearing Deleted Items, archiving older mail and removing large attachments frees space. Sorting by size helps find the largest items quickly."
  },
  {
    id: "of07", category: "office", type: "mcq", difficulty: "Beginner",
    question: "Which Microsoft application is mainly used for chat, online meetings and team collaboration?",
    options: ["Microsoft Teams", "Microsoft Paint", "Notepad", "Microsoft Access"],
    answer: 0,
    explanation: "Teams provides chat, video meetings, channels, file sharing and integration with other Microsoft 365 apps."
  },
  {
    id: "of08", category: "office", type: "troubleshooting", difficulty: "Intermediate",
    question: "In a Teams meeting, others cannot hear a user, although the user can hear them. What should be checked first?",
    options: ["Whether the user is muted and the correct microphone is selected in Teams device settings", "The printer queue", "The Excel version", "The Windows wallpaper"],
    answer: 0,
    explanation: "Check the mute button, then the microphone selected in Teams (Settings > Devices). Also confirm Windows privacy settings allow apps to access the microphone and that a headset is properly connected."
  },
  {
    id: "of09", category: "office", type: "mcq", difficulty: "Intermediate",
    question: "Which Excel function looks up a value in the first column of a table and returns a value from another column in the same row?",
    options: ["VLOOKUP (or the newer XLOOKUP)", "COUNT", "CONCAT", "TODAY"],
    answer: 0,
    explanation: "VLOOKUP searches the first column of a range and returns a matching value from a column you specify. XLOOKUP is a more flexible modern version available in Microsoft 365."
  },
  {
    id: "of10", category: "office", type: "tf", difficulty: "Beginner",
    question: "Pressing Ctrl + Z in most Office applications undoes the last action.",
    options: ["True", "False"],
    answer: 0,
    explanation: "Ctrl + Z is Undo and Ctrl + Y is Redo. Other common shortcuts: Ctrl + S (save), Ctrl + C (copy), Ctrl + V (paste)."
  },
  {
    id: "of11", category: "office", type: "mcq", difficulty: "Advanced",
    question: "A user needs to share a large report with colleagues so they can all edit the same version. What is the best approach in Microsoft 365?",
    options: ["Email the file as an attachment to everyone", "Save it in OneDrive or SharePoint/Teams and share a link with edit permission", "Print copies for everyone", "Copy it to several USB drives"],
    answer: 1,
    explanation: "Sharing a link to a single cloud file allows co-authoring, keeps one up-to-date version, preserves version history, and avoids confusing multiple copies."
  },
  {
    id: "of12", category: "office", type: "mcq", difficulty: "Intermediate",
    question: "Word closed unexpectedly before a user saved their document. Where might they recover their work?",
    options: ["Document Recovery pane or File > Info > Manage Document > Recover Unsaved Documents", "The Recycle Bin always", "Control Panel > Fonts", "Task Manager > Performance"],
    answer: 0,
    explanation: "Word's AutoRecover saves temporary copies periodically. On restart, the Document Recovery pane usually appears; otherwise, 'Recover Unsaved Documents' may find the file. AutoSave with OneDrive avoids the problem altogether."
  },
  {
    id: "of13", category: "office", type: "mcq", difficulty: "Beginner",
    question: "Which file format is best for sending a document that should look the same on every device and not be easily edited?",
    options: [".pdf", ".txt", ".xlsx", ".tmp"],
    answer: 0,
    explanation: "PDF preserves layout, fonts and images across devices and is the standard format for final documents such as forms, letters and reports."
  },
  {
    id: "of14", category: "office", type: "mcq", difficulty: "Advanced",
    question: "In Outlook, a user wants all emails from a specific supplier to go automatically into a folder. Which feature should they use?",
    options: ["Rules", "Signatures", "Out of Office", "Categories only"],
    answer: 0,
    explanation: "Outlook Rules perform actions automatically on incoming messages based on conditions such as the sender, subject or keywords, for example moving them to a folder."
  }
];

export const scenarios = [
  {
    id: "sc01", category: "scenarios", type: "scenario", difficulty: "Beginner",
    question: "An employee calls: 'My computer suddenly froze. The mouse doesn't move and nothing responds.' What should you guide them to do first?",
    options: ["Unplug the computer immediately", "Wait a short time, then try Ctrl + Shift + Esc to open Task Manager and end the unresponsive program", "Reinstall Windows", "Replace the mouse"],
    answer: 1,
    explanation: "A short wait sometimes lets the system recover. If not, Task Manager can close the frozen program without losing everything. A forced shutdown (holding the power button) is a last resort because unsaved work will be lost.",
    wrong: { 0: "Cutting power risks data loss and file corruption; use it only as a last resort." }
  },
  {
    id: "sc02", category: "scenarios", type: "scenario", difficulty: "Intermediate",
    question: "A user on a wired desktop cannot access the internet. Other users nearby are fine. What is the most logical first check?",
    options: ["Restart the main office router", "Check the network cable and port lights, then run ipconfig to check the IP address", "Call the internet provider", "Change the user's email password"],
    answer: 1,
    explanation: "Because only one user is affected, the problem is likely local to their PC: cable, port, adapter or IP settings. Restarting the main router would disrupt everyone and is unlikely to help.",
    wrong: { 0: "Restarting shared equipment affects all users and is not justified for a single-user problem." }
  },
  {
    id: "sc03", category: "scenarios", type: "scenario", difficulty: "Intermediate",
    question: "A user says: 'I sent my document to the printer but nothing printed.' The printer shows no error. What should you check?",
    options: ["Whether the job went to the correct printer and whether it is stuck in the print queue", "The user's Excel formulas", "The Wi-Fi password", "The monitor resolution"],
    answer: 0,
    explanation: "Users often print to the wrong (default) printer. Open the print queue: a stuck job can block the rest. Clearing the queue or restarting the Print Spooler service often solves it."
  },
  {
    id: "sc04", category: "scenarios", type: "scenario", difficulty: "Beginner",
    question: "A user forgot their Windows domain password and is locked out. What is the correct procedure?",
    options: ["Give them another user's password", "Verify their identity according to policy, then reset the password and require a change at next sign-in", "Tell them to write a new password on a sticky note", "Disable the password requirement on their account"],
    answer: 1,
    explanation: "Identity verification prevents attackers from getting accounts reset through social engineering. A temporary password with 'must change at next logon' ensures only the user knows the final password. Self-service password reset may also be available."
  },
  {
    id: "sc05", category: "scenarios", type: "scenario", difficulty: "Intermediate",
    question: "A user says they are not receiving emails from an external company, but internal emails arrive normally. What should you check first?",
    options: ["The Junk Email folder and any Outlook rules, then quarantine/spam filters", "The keyboard layout", "The computer's RAM", "Whether the monitor is turned on"],
    answer: 0,
    explanation: "Since internal mail works, the mailbox itself is fine. External messages are often caught by junk filters, rules or the organisation's spam quarantine. If not found there, the message trace on the mail system can show what happened."
  },
  {
    id: "sc06", category: "scenarios", type: "scenario", difficulty: "Intermediate",
    question: "A user complains their computer has become very slow over the past few weeks. Which first steps make the most sense?",
    options: ["Check Task Manager for high CPU, memory or disk use, review startup programs and free disk space", "Buy a new computer immediately", "Turn off antivirus permanently", "Delete the Windows folder"],
    answer: 0,
    explanation: "Task Manager quickly shows what is consuming resources. Common causes are too many startup apps, low disk space, pending updates, malware, or insufficient RAM. Fix the cause before considering new hardware.",
    wrong: { 2: "Disabling antivirus exposes the computer to threats; it should never be a fix." }
  },
  {
    id: "sc07", category: "scenarios", type: "scenario", difficulty: "Beginner",
    question: "An employee forwards you an email that claims to be from the bank, asking them to 'verify account details' through a link. They have not clicked it. What should you advise?",
    options: ["Click the link to check if it is real", "Do not click or reply; report it as phishing using the official process, then delete it", "Forward it to all staff as a warning with the link included", "Reply asking the sender to prove they are the bank"],
    answer: 1,
    explanation: "Reporting lets the security team block the sender and warn others safely. Clicking, replying or forwarding the live link spreads the risk.",
    wrong: { 2: "Forwarding the live link to everyone increases the chance someone clicks it." }
  },
  {
    id: "sc08", category: "scenarios", type: "scenario", difficulty: "Advanced",
    question: "Within ten minutes, several employees on the same floor report they cannot access network drives or the internet. What should you do?",
    options: ["Treat each call as a separate ticket and troubleshoot each PC individually", "Recognise a likely shared cause (e.g., a switch or uplink on that floor), create one major incident, link the reports, and escalate to the network team", "Ask everyone to restart their computers and close the tickets", "Wait to see if more people call"],
    answer: 1,
    explanation: "Multiple users with the same symptom in one area point to shared infrastructure. Grouping the tickets into one incident avoids duplicate effort, escalates faster, and allows a single status update to all affected users."
  },
  {
    id: "sc09", category: "scenarios", type: "scenario", difficulty: "Advanced",
    question: "A user clicked a link in a suspicious email and entered their password on the page that opened. What is the most urgent action?",
    options: ["Do nothing because nothing seems wrong", "Reset the user's password immediately, check for MFA and suspicious sign-ins or mailbox rules, and report to the security team", "Delete the email and close the ticket", "Tell the user not to use email for a week"],
    answer: 1,
    explanation: "The credentials must be treated as stolen. Changing the password quickly limits damage. Attackers often add forwarding rules or sign in from abroad, so these should be checked, and security must be informed to protect other users."
  },
  {
    id: "sc10", category: "scenarios", type: "scenario", difficulty: "Intermediate",
    question: "A laptop connects to Wi-Fi but shows 'No internet, secured'. Other devices on the same Wi-Fi work. What is a good next step?",
    options: ["Forget the network and reconnect, then run 'ipconfig /release' and 'ipconfig /renew' or the network troubleshooter", "Replace the access point", "Reinstall Microsoft Office", "Change the screen resolution"],
    answer: 0,
    explanation: "Since other devices work, the issue is on the laptop: an invalid IP lease, cached settings or the adapter. Reconnecting and renewing the IP address often fixes it. If not, check the adapter driver and proxy/VPN settings."
  },
  {
    id: "sc11", category: "scenarios", type: "troubleshooting", difficulty: "Intermediate",
    question: "A network printer stopped working for everyone in a department. The printer display shows it is online. What is a sensible check?",
    options: ["Ping the printer's IP address and check whether its IP has changed or the print server queue is stuck", "Reinstall Windows on every PC", "Replace the paper", "Change everyone's passwords"],
    answer: 0,
    explanation: "When all users are affected, check the shared parts: the printer's network connection and IP address, and the print server or queue. A printer that received a new IP from DHCP is a common cause, which is why printers usually get reserved or static addresses."
  },
  {
    id: "sc12", category: "scenarios", type: "scenario", difficulty: "Advanced",
    question: "While working on a user's PC, you notice pop-ups, a new unknown browser toolbar and the home page changed. What should you do?",
    options: ["Ignore it, it is only advertising", "Disconnect from the network if malicious activity is suspected, run a full antivirus scan, remove unknown programs and extensions, and report per security policy", "Give the user admin rights so they can remove it", "Just change the desktop wallpaper"],
    answer: 1,
    explanation: "These are typical signs of adware or a browser hijacker, which can also lead to more serious infections. Isolate if needed, clean the system, and follow the incident reporting procedure."
  },
  {
    id: "sc13", category: "scenarios", type: "scenario", difficulty: "Intermediate",
    question: "A new employee starts tomorrow. Their manager asks IT to make sure they can work on day one. What is the best response?",
    options: ["Wait until the employee arrives and then start", "Follow the onboarding procedure: create the account with the right group access, prepare and test the PC, email, and required applications in advance", "Give them the previous employee's account and password", "Give the new employee administrator rights to install what they need"],
    answer: 1,
    explanation: "Preparing accounts and equipment in advance gives a smooth start. Sharing accounts breaks accountability and security, and admin rights violate least privilege."
  },
  {
    id: "sc14", category: "scenarios", type: "troubleshooting", difficulty: "Advanced",
    question: "A user's monitor shows 'No signal', but the computer is on. What should you check?",
    options: ["The video cable at both ends, the monitor's input source setting, and try another cable or monitor", "The Outlook rules", "The DNS server", "The user's mailbox size"],
    answer: 0,
    explanation: "'No signal' means the monitor is not receiving video. Loose cables, the wrong input (HDMI vs DisplayPort) or a faulty cable are the usual causes. Testing with known-good parts isolates the fault."
  }
];

export const service = [
  {
    id: "cu01", category: "service", type: "mcq", difficulty: "Beginner",
    question: "A non-technical user describes their problem in vague terms. What is the best approach?",
    options: ["Use technical terms so they learn", "Ask simple, open questions and listen carefully, then confirm your understanding", "Tell them to submit a ticket and hang up", "Guess the problem quickly to save time"],
    answer: 1,
    explanation: "Open questions ('What happens when you…?') and active listening help you gather accurate details. Repeating back what you understood avoids misunderstandings."
  },
  {
    id: "cu02", category: "service", type: "mcq", difficulty: "Intermediate",
    question: "A user is angry because their computer has failed during an important deadline. How should you respond?",
    options: ["Tell them to calm down or you will end the call", "Stay calm, acknowledge their frustration, focus on the solution and explain what you will do next", "Argue that it is not IT's fault", "Transfer them without explanation"],
    answer: 1,
    explanation: "Empathy calms the situation ('I understand this is urgent; let's get you working again'). A professional, solution-focused tone builds trust even when the user is upset."
  },
  {
    id: "cu03", category: "service", type: "mcq", difficulty: "Beginner",
    question: "Which explanation is most suitable for a non-technical user?",
    options: ["'Your DHCP lease expired so you got an APIPA address.'", "'Your computer couldn't get its network settings automatically. I've reconnected it and it's working now.'", "'Layer 3 failed.'", "'It's a PEBKAC issue.'"],
    answer: 1,
    explanation: "Plain language that describes the effect and the fix is easier to understand. Jargon can confuse or make users feel uncomfortable, and mocking terms are unprofessional."
  },
  {
    id: "cu04", category: "service", type: "tf", difficulty: "Beginner",
    question: "If you cannot solve an issue right away, it is better to give the user an honest update and an expected time than to promise an immediate fix.",
    options: ["True", "False"],
    answer: 0,
    explanation: "Setting realistic expectations and keeping the user updated builds trust. Promises that cannot be kept lead to frustration and complaints."
  },
  {
    id: "cu05", category: "service", type: "scenario", difficulty: "Intermediate",
    question: "You are helping one user when a senior manager arrives and demands immediate help with a minor issue. Meanwhile, a department-wide system is down. How should you prioritise?",
    options: ["Help the manager first because of their position", "Prioritise according to impact and urgency, so the department-wide outage comes first, and politely explain the expected time for the manager's request", "Ignore all three", "Help whoever is loudest"],
    answer: 1,
    explanation: "Priority should follow impact and urgency as defined in IT procedures. Explaining this politely and giving a timeframe keeps the manager informed while the most critical issue is handled. Some organisations define VIP procedures, which should also be followed."
  },
  {
    id: "cu06", category: "service", type: "mcq", difficulty: "Intermediate",
    question: "While fixing a user's computer, you see confidential personal documents open on the screen. What is the professional thing to do?",
    options: ["Read them out of curiosity", "Respect confidentiality: do not read, copy or discuss them; ask the user to close them if needed", "Take a photo for the ticket", "Tell colleagues what you saw"],
    answer: 1,
    explanation: "IT staff often have privileged access. Professional ethics and data protection rules require respecting privacy and only accessing what is needed for the task."
  },
  {
    id: "cu07", category: "service", type: "mcq", difficulty: "Beginner",
    question: "What is 'active listening' in customer service?",
    options: ["Typing while the user speaks", "Giving full attention, not interrupting, and confirming understanding by summarising", "Talking more than the user", "Listening to music while working"],
    answer: 1,
    explanation: "Active listening means focusing on the speaker, asking clarifying questions and summarising their issue. It reduces mistakes and makes users feel heard."
  },
  {
    id: "cu08", category: "service", type: "scenario", difficulty: "Intermediate",
    question: "You realise you made a mistake that caused a user to lose an hour of work. What should you do?",
    options: ["Hide it and hope no one notices", "Take responsibility, inform the user and your supervisor, fix what you can, and learn from it", "Blame the software vendor", "Blame the user"],
    answer: 1,
    explanation: "Honesty and accountability build trust. Reporting mistakes also allows the team to improve procedures so it does not happen again."
  },
  {
    id: "cu09", category: "service", type: "mcq", difficulty: "Intermediate",
    question: "A colleague on your team is overwhelmed with tickets while you have finished yours. What demonstrates good teamwork?",
    options: ["Leave early since your work is done", "Offer to help with some tickets, coordinating so work is not duplicated", "Criticise their speed to the manager", "Take their tickets without telling them"],
    answer: 1,
    explanation: "Helping colleagues keeps the whole team's service level high. Coordinating (for example, reassigning tickets in the system) avoids confusion and duplicate work."
  },
  {
    id: "cu10", category: "service", type: "mcq", difficulty: "Advanced",
    question: "A user keeps calling with the same problem that is fixed temporarily each time. What is the best long-term approach?",
    options: ["Keep applying the same temporary fix", "Investigate the root cause, document the pattern, and escalate as a problem if it cannot be solved at your level", "Ask the user to stop calling", "Close the tickets as duplicates without action"],
    answer: 1,
    explanation: "Recurring incidents indicate an underlying problem. Finding the root cause saves time for both the user and the helpdesk, and improves service quality."
  },
  {
    id: "cu11", category: "service", type: "tf", difficulty: "Intermediate",
    question: "When closing a ticket, using a clear summary such as 'Cause: full print queue. Fix: cleared queue and restarted spooler' is more useful than writing 'Fixed'.",
    options: ["True", "False"],
    answer: 0,
    explanation: "Specific resolution notes help colleagues solve similar problems faster and support reporting on common issues. 'Fixed' gives no useful information."
  },
  {
    id: "cu12", category: "service", type: "scenario", difficulty: "Advanced",
    question: "A user asks you to install unapproved software they found online because 'it will make work easier'. What should you do?",
    options: ["Install it immediately to keep the user happy", "Politely explain the software approval policy, offer an approved alternative, or help them submit a formal request", "Tell them to install it at home and bring it on USB", "Give them admin rights to install it themselves"],
    answer: 1,
    explanation: "Unapproved software can bring malware, licensing violations and compatibility issues. A helpful, policy-based response protects the organisation while still supporting the user's need."
  },
  {
    id: "cu13", category: "service", type: "mcq", difficulty: "Beginner",
    question: "Which is the most professional way to answer a helpdesk phone call?",
    options: ["'Yes?'", "'IT Helpdesk, this is [name]. How can I help you?'", "'What's broken now?'", "Stay silent until the user speaks"],
    answer: 1,
    explanation: "A clear greeting with the department and your name is polite, sets a professional tone and reassures the user they have reached the right place."
  },
  {
    id: "cu14", category: "service", type: "mcq", difficulty: "Advanced",
    question: "You need to schedule maintenance that will interrupt a shared system for one hour. What is the best practice?",
    options: ["Do it without notice during busy hours", "Plan it outside peak hours, obtain approval, and notify affected users in advance with the time and expected impact", "Tell only your manager after it is done", "Do it on Friday afternoon without testing"],
    answer: 1,
    explanation: "Change management requires approval and communication. Advance notice lets users plan, and scheduling outside peak hours reduces disruption. A rollback plan should also be ready."
  }
];
