// QUESTION BANK, part 3: practical, visual, matching and ordering questions.
// Extra fields used here:
//   figure     key of a diagram in figures.jsx, shown above the question
//   procedure  array of step-by-step troubleshooting steps, shown with the explanation
//   pairs      for type "match": [[item, correct match], ...]
//   steps      for type "order": the steps in the CORRECT order (the app shuffles them)

/* ===================== Long workplace scenarios ===================== */
export const longScenarios = [
  {
    id: "ls01", category: "scenarios", type: "scenario", difficulty: "Intermediate",
    question: "At 9:15 AM, Salim from the Finance department calls the helpdesk. His desktop PC shows a connected network icon, but no websites load in any browser, and Outlook says it is disconnected. His colleagues sitting next to him on the same floor are browsing normally and using email. Salim says nothing was changed on his computer, although he moved his desk slightly yesterday afternoon. You connect remotely through the internal remote-support tool, which works, and run ipconfig. The PC has an address of 192.168.20.57 with mask 255.255.255.0, but the DNS server is listed as 8.8.4.4 instead of the organisation's internal DNS server, 192.168.20.5, which all other PCs use. Pinging 192.168.20.5 succeeds. Which is the most likely cause and the best fix?",
    options: [
      "The PC's network adapter has failed and must be replaced",
      "The PC has a manually configured (static) DNS server that is wrong or blocked by the firewall; set the adapter back to obtain DNS automatically, then run ipconfig /flushdns",
      "The office internet connection is down and the ISP must be contacted",
      "The network cable was damaged when the desk was moved, so the cable must be replaced"
    ],
    answer: 1,
    explanation: "The remote session works and the internal DNS server answers ping, so the cable, adapter and local network are fine. Only Salim is affected, so the internet link is fine too. The difference from his working colleagues is the DNS setting: an external DNS server that is not permitted through the organisation's firewall (or cannot resolve internal names) means names cannot be resolved, so websites and Outlook fail even though the network is 'connected'.",
    wrong: { 0: "A failed adapter would also break the remote-support session.", 2: "Colleagues on the same network can browse, so the internet link is working.", 3: "A damaged cable would stop all connectivity, including the remote session and the ping to 192.168.20.5." },
    procedure: [
      "Confirm scope: only this user is affected, so focus on the PC.",
      "Run ipconfig /all and compare the settings with a working PC.",
      "Test step by step: ping the gateway, ping the internal DNS server, then nslookup a website.",
      "Open the adapter's IPv4 properties and select 'Obtain DNS server address automatically' (or set the approved DNS server).",
      "Run ipconfig /flushdns, then test browsing and Outlook.",
      "Ask the user whether software or settings were changed, and document the cause in the ticket."
    ]
  },
  {
    id: "ls02", category: "scenarios", type: "scenario", difficulty: "Advanced",
    question: "Within ten minutes, the helpdesk receives calls from eight employees on the second floor. None of them can open shared folders on the file server, the second-floor printers show as offline, and internal systems will not load. Employees on the first and third floors are unaffected. You go to the second-floor telecom room and find that the access switch for that floor has no lights at all, including the power LED. The UPS in the rack shows normal operation and other devices in the same rack are powered. What should you check first, and what is the right way to handle the incident?",
    options: [
      "Ask each user to restart their PC and log a separate ticket for each call",
      "Check the switch's power supply: the power cable at both ends, the UPS/PDU outlet it uses, and the switch's power switch or PSU. Log one major incident linked to all calls, update users, and escalate to the network team if the switch has failed",
      "Reset the file server because the shared folders are unavailable",
      "Replace all patch cords between the patch panel and the switch"
    ],
    answer: 1,
    explanation: "Many users in one location losing every network service points to shared equipment, and the floor switch is completely dark. The quickest likely fix is power: a loose or faulty power cable, a tripped PDU outlet, or a failed switch power supply. Treating the calls as one major incident avoids duplicate work, and keeping users informed manages expectations. If the switch itself is dead, escalate so it can be replaced and its configuration restored.",
    wrong: { 0: "Restarting PCs cannot fix a switch with no power, and separate tickets hide the shared cause.", 2: "Other floors can reach the file server, so the server is working.", 3: "Patch cords would not stop the switch's own power LED from lighting." },
    procedure: [
      "Notice the pattern: many users, one floor, all network services.",
      "Create one major incident and link the related calls.",
      "Inspect the floor switch: power LED, power cable, PDU/UPS outlet.",
      "Reseat the power cable or move it to a known-good outlet.",
      "If it powers on, confirm that port lights come up and users can reach services.",
      "If not, escalate to the network team for replacement, and send users a status update.",
      "Record the root cause and any follow-up actions (for example, a redundant power supply)."
    ]
  },
  {
    id: "ls03", category: "scenarios", type: "scenario", difficulty: "Intermediate",
    figure: "ip-conflict",
    question: "Two employees in the HR department, Maryam and Khalid, report that their network connection keeps dropping for a few seconds several times a day. Maryam's PC showed the message in the image. When you check, both PCs are configured with the same static IP address, 10.10.8.25. The department's other PCs get their addresses from the DHCP server, and the DHCP scope for the department is 10.10.8.20 to 10.10.8.200. Khalid's PC was set up with a static address last week by a contractor to run a scanning application. What is the best way to resolve this and prevent it from happening again?",
    options: [
      "Restart both computers every morning",
      "Give both PCs a different static address chosen at random",
      "Set Maryam's PC back to DHCP, and give Khalid's PC either a DHCP reservation or a static address outside the DHCP scope, documented in the IP register",
      "Disable the DHCP server for the HR department"
    ],
    answer: 2,
    explanation: "An IP conflict happens when two devices use the same address. Here a static address was assigned from inside the range the DHCP server hands out, so DHCP can give the same address to another PC. The permanent fix is to keep static and DHCP addresses separate: use a DHCP reservation, or a static address outside the scope (or exclude it from the scope), and record it.",
    wrong: { 1: "Random static addresses may still collide with DHCP-assigned addresses.", 3: "Disabling DHCP would break addressing for every PC in the department." },
    procedure: [
      "Find the devices using the address: check the error, the DHCP leases and the ARP table (arp -a).",
      "Set the PC that should be dynamic back to 'Obtain an IP address automatically' and run ipconfig /release and /renew.",
      "For a device that needs a fixed address, create a DHCP reservation, or pick an address outside the scope.",
      "Update the IP address register so the address is not reused.",
      "Confirm both PCs stay connected and the error does not return."
    ]
  },
  {
    id: "ls04", category: "scenarios", type: "scenario", difficulty: "Advanced",
    question: "Since Sunday morning, employees across the building have complained that the network is extremely slow, especially when opening files from shared folders. Internet browsing is also slow. On Saturday, a contractor reorganised cables in the main rack. You check the core switch and see that the CPU usage is very high and port activity lights on almost every port are flashing constantly and rapidly. The network monitoring tool shows a huge spike in broadcast traffic that started on Saturday afternoon. Which cause is the most likely, and what should be done first?",
    options: [
      "The file server's hard disks are full",
      "A switching loop was created during the cabling work (for example, a patch cord connecting two switch ports), causing a broadcast storm. Find and remove the looped cable, then confirm Spanning Tree / loop protection is enabled",
      "Too many users are logged in on Sunday",
      "The internet provider has reduced the bandwidth"
    ],
    answer: 1,
    explanation: "A sudden, building-wide slowdown with a broadcast spike, constantly flashing port LEDs and high switch CPU right after recabling is the classic sign of a switching loop. Frames circulate endlessly and multiply, consuming bandwidth on every link. Removing the loop restores service immediately; Spanning Tree Protocol (STP) or loop detection should be enabled to block such loops automatically in future.",
    wrong: { 0: "A full disk would cause write errors on that server, not a broadcast spike affecting the whole network.", 3: "Lower ISP bandwidth would slow internet traffic only, not internal file access." },
    procedure: [
      "Correlate the timing with recent changes (the Saturday recabling).",
      "Check switch statistics for broadcast/multicast storms and high CPU.",
      "Inspect the rack for cables that connect two switch ports, or two wall outlets connected together.",
      "Disconnect the suspected cable and watch whether traffic and CPU drop.",
      "Verify that STP, BPDU guard or loop protection is enabled on access ports.",
      "Document the change and update the rack's cabling records."
    ]
  },
  {
    id: "ls05", category: "scenarios", type: "troubleshooting", difficulty: "Intermediate",
    figure: "print-queue",
    question: "Staff in HR can see the network printer 'HR-Printer-2F' in their printer list and can send documents to it, but nothing prints. The queue is shown in the image. The printer's display says Ready, it has paper and toner, and it replies to ping. A first document has been stuck in an 'Error - Printing' state for over 15 minutes, and every document after it is waiting. What is the most appropriate solution?",
    options: [
      "Replace the toner cartridge",
      "Cancel the stuck first job; if it will not clear, stop the Print Spooler service on the print server, clear the stuck files from the spool folder, restart the spooler, then ask the user to resend the document",
      "Reinstall Windows on every HR computer",
      "Change the printer's IP address"
    ],
    answer: 1,
    explanation: "The printer is healthy and reachable, so the problem is the queue. A corrupted or stuck job at the front blocks every job behind it. Deleting that job usually releases the queue. If it cannot be deleted, restarting the Print Spooler service and clearing the spool folder (C:\\Windows\\System32\\spool\\PRINTERS) removes it. If the problem keeps happening with the same file type, check the printer driver.",
    wrong: { 0: "Toner is at 60% and the printer shows Ready.", 3: "The printer replies to ping, so its IP address works. Changing it would break every user's connection." },
    procedure: [
      "Confirm the printer is online, ready and reachable (ping).",
      "Open the queue and identify the job in Error state.",
      "Cancel that job and see whether the next job starts.",
      "If it is stuck: stop the Print Spooler service, delete the files in the spool\\PRINTERS folder, start the service.",
      "Ask the user to resend the document, then confirm the waiting jobs print.",
      "If it recurs, update or reinstall the printer driver."
    ]
  },
  {
    id: "ls06", category: "security", type: "scenario", difficulty: "Advanced",
    question: "Aisha, an employee in Procurement, calls the helpdesk worried. Twenty minutes ago she received an email that appeared to come from 'IT Support' saying her mailbox would be suspended unless she verified her account. She clicked the link, a page that looked like the organisation's Microsoft 365 sign-in page opened, and she entered her username and password. Nothing seemed to happen, so she closed the page. Since then, two colleagues have said they received a strange email from her with an invoice attachment. What are the most important immediate actions?",
    options: [
      "Tell Aisha to delete the email and continue working",
      "Reset Aisha's password and revoke her active sessions, make sure MFA is enabled, check her mailbox for new forwarding or inbox rules and sent items, warn the colleagues not to open the attachment, and report the incident to the security team",
      "Run a disk cleanup on Aisha's computer",
      "Wait until the end of the week to see if anything else happens"
    ],
    answer: 1,
    explanation: "Aisha's credentials have been stolen, and the attacker is already using her mailbox to send malicious emails internally. Speed is critical: changing the password and revoking sessions locks the attacker out, MFA prevents re-entry with the stolen password, and attackers often create hidden forwarding or delete rules, which must be removed. Colleagues must be warned, and the security team must investigate and block the phishing site and sender across the organisation.",
    wrong: { 0: "Deleting the email does nothing about the stolen password or the active attacker.", 3: "Delay gives the attacker time to steal data or phish more staff." },
    procedure: [
      "Reset the password immediately and sign the account out of all sessions.",
      "Confirm MFA is enabled and review the sign-in log for unknown locations.",
      "Check mailbox rules, forwarding, and sent items; remove anything malicious.",
      "Warn recipients of the malicious emails and have those emails removed.",
      "Report to the security team with the original email (as an attachment) and the timeline.",
      "Scan Aisha's PC for malware, and provide short phishing-awareness guidance."
    ]
  },
  {
    id: "ls07", category: "scenarios", type: "scenario", difficulty: "Advanced",
    question: "Hamed from Legal cannot open the shared folder \\\\fileserver01\\Legal, which he used every day until yesterday. He gets the message 'You do not have permission to access \\\\fileserver01\\Legal'. He can open other shares on the same server, such as \\\\fileserver01\\Public, and he can browse the internet. Two days ago, Hamed was moved from the Legal team to the Contracts team, and the HR system was updated. His colleagues in Legal can still access the share. What is the most likely cause, and what is the correct action?",
    options: [
      "The file server is offline",
      "Hamed's network cable is faulty",
      "His access was removed when his group membership changed with his role move; confirm with his manager whether he should still have access, and if approved, add him to the correct security group through the access request process. He then needs to sign out and back in",
      "Give Hamed 'Full control' permission on the folder directly so he can work"
    ],
    answer: 2,
    explanation: "Network connectivity is fine (other shares and the internet work) and authentication is fine (he is signed in and can open other shares). The error is specifically about permissions, and it started right after a role change. That is often intentional: access follows the job. The technician should not simply restore access; it must be approved by the data owner or manager. Group membership changes apply at the next sign-in.",
    wrong: { 0: "Other shares on the same server open, and colleagues can use the Legal share.", 1: "A faulty cable would block all network access, not one folder.", 3: "Granting individual Full control bypasses approval and least privilege, and makes permissions hard to manage." },
    procedure: [
      "Separate the layers: network (other shares work), authentication (he is signed in), authorisation (access denied).",
      "Check his group memberships against the folder's permissions.",
      "Find out what changed (the role move) and whether the removal was intended.",
      "Obtain approval from the manager or data owner before changing access.",
      "Add him to the correct group, ask him to sign out and in (or run klist purge), then test.",
      "Record the approval and change in the ticket."
    ]
  },
  {
    id: "ls08", category: "networking", type: "scenario", difficulty: "Advanced",
    question: "On Sunday morning, a growing number of employees in the main building report 'No internet' and their PCs show addresses starting with 169.254. Staff who arrived early are working normally. The building has 260 devices, including staff laptops, phones on Wi-Fi and IP phones. The DHCP scope for the building is 192.168.40.10 to 192.168.40.250 with an 8-day lease, and last week 60 new visitor and IoT devices were added to the same network. What is the most likely cause?",
    options: [
      "The DHCP scope is exhausted: there are more devices than available addresses, so late arrivals cannot get a lease. Short-term, remove stale leases or shorten the lease time; long-term, enlarge the scope or move guests/IoT devices to a separate VLAN",
      "All the affected PCs have faulty network cards",
      "The DNS server is down",
      "The internet provider has blocked the building"
    ],
    answer: 0,
    explanation: "A 169.254.x.x (APIPA) address means the PC did not receive an address from DHCP. Early arrivals work because they got leases; later devices fail. The scope 192.168.40.10 to .250 provides only 241 addresses, fewer than the 260 devices now on the network, and long 8-day leases keep addresses tied up by devices that have left. Separating guests and IoT devices also improves security.",
    wrong: { 1: "Many unrelated PCs failing at once is not caused by hardware faults.", 2: "A DNS failure would leave PCs with valid 192.168.40.x addresses.", 3: "PCs that already have addresses can reach the internet." },
    procedure: [
      "Notice the APIPA addresses: the problem is getting an address, not internet access.",
      "Check the DHCP server: scope statistics, addresses in use, free addresses.",
      "Compare the scope size with the number of devices.",
      "Immediate relief: remove expired or unknown leases, shorten lease time for guest devices.",
      "Permanent fix: enlarge the scope (a larger subnet) or create separate guest and IoT networks.",
      "Monitor the scope usage and document the change."
    ]
  },
  {
    id: "ls09", category: "os", type: "scenario", difficulty: "Intermediate",
    question: "Fatma reports that her Windows account keeps getting locked several times every morning, even though she is sure she types her password correctly. She changed her password on Thursday because of the password expiry policy. She uses a desktop PC, a work phone with Outlook, and occasionally signs in to a shared meeting-room PC. The lockouts happen even when she is not at her desk. What is the most likely cause?",
    options: [
      "Someone is trying to guess her password from another country",
      "A device or session is still using her old password, most likely the email app on her phone or a saved session on the meeting-room PC, and keeps retrying it until the account locks",
      "Her keyboard is faulty",
      "Windows Update has corrupted her profile"
    ],
    answer: 1,
    explanation: "Lockouts that start right after a password change and happen when the user is not typing are almost always caused by an old password saved somewhere: a phone mail app, a mapped drive with saved credentials, Credential Manager entries, or a still-signed-in session on another PC. Each retry counts as a failed attempt. Updating or removing the old credentials fixes it. If no such device is found, the security team should check the lockout source for suspicious activity.",
    wrong: { 0: "Possible, but much less likely given the timing; the lockout logs would show the source.", 2: "A faulty keyboard would not lock the account while she is away from her desk." },
    procedure: [
      "Unlock the account and ask about every device that uses her account.",
      "Update the password in the phone's mail app (or remove and re-add the account).",
      "Sign her out of the meeting-room PC and other shared sessions.",
      "Clear old entries in Windows Credential Manager and re-map network drives.",
      "If lockouts continue, check the domain controller logs for the lockout source."
    ]
  },
  {
    id: "ls10", category: "scenarios", type: "scenario", difficulty: "Advanced",
    question: "Ahmed works from home two days a week. Today he can browse the internet but cannot connect to the organisation's VPN. The VPN client shows 'Connection failed: unable to reach server'. His colleague, also working from home, connects without problems. Ahmed says he bought a new home router yesterday. He can reach the VPN login page from his phone using mobile data. Which next step is the most appropriate?",
    options: [
      "Re-create Ahmed's user account",
      "Test from a different network (for example, tethering his laptop to his phone's hotspot). If the VPN works there, the new home router is blocking the VPN traffic, so check its firewall/VPN passthrough settings or contact the router vendor",
      "Tell Ahmed to stop working from home",
      "Restart the organisation's VPN server"
    ],
    answer: 1,
    explanation: "The VPN server is working (a colleague connects and the page is reachable over mobile data), and Ahmed's account is not the issue because the client cannot even reach the server. The only change is the new router. Testing via a phone hotspot isolates the problem quickly: if it works, the home router or ISP is blocking the VPN protocol or ports, which can usually be fixed in the router's settings.",
    wrong: { 0: "The error says the server cannot be reached; account problems would give an authentication error.", 3: "Restarting the VPN server would disconnect all remote staff, and it is working for others." },
    procedure: [
      "Confirm the scope: other remote users connect fine.",
      "Identify the recent change: a new home router.",
      "Test on another network (phone hotspot) to isolate the home network.",
      "If it works, check the router's firewall, VPN passthrough (IPsec/SSL) or security filtering.",
      "Document the cause so the helpdesk can advise other users with the same router."
    ]
  },
  {
    id: "ls11", category: "scenarios", type: "scenario", difficulty: "Intermediate",
    question: "Khalfan's laptop has become extremely slow over the last two days. Fans run loudly even when no programs are open. Task Manager shows CPU usage at 95% caused by a process called 'svchosts.exe' (spelled with an extra 's') running from the user's AppData folder. The browser home page has changed to an unfamiliar search site, and a new browser extension he does not remember installing has appeared. He says he installed a free PDF converter from a website two days ago. What should the technician do?",
    options: [
      "End the process in Task Manager and close the ticket",
      "Treat it as a likely malware infection: disconnect the laptop from the network, run a full scan with the organisation's endpoint security, remove the PDF converter and the extension, reset the browser, report it to the security team, and reimage the laptop if the infection cannot be fully removed",
      "Install a second antivirus program from the internet",
      "Give Khalfan administrator rights so he can remove it himself"
    ],
    answer: 1,
    explanation: "Several signs point to malware: a process imitating the genuine Windows 'svchost.exe' but running from a user folder, high CPU, browser hijacking, and an unapproved download. Isolating the laptop stops spread or data theft. Endpoint tools and security team guidance ensure a thorough clean-up, and reimaging is the safest option if the system cannot be trusted.",
    wrong: { 0: "Ending the process does not remove the malware; it will start again.", 2: "Running two antivirus products causes conflicts, and random downloads can be malicious themselves.", 3: "Admin rights increase risk and do not fix the infection." },
    procedure: [
      "Recognise the warning signs (fake process name, unusual location, hijacked browser).",
      "Disconnect from the network (Wi-Fi off / cable unplugged).",
      "Run a full scan with the approved endpoint protection, in Safe Mode if needed.",
      "Uninstall the unapproved software and extension, and reset the browser.",
      "Report to the security team and change passwords if credential theft is possible.",
      "Reimage if needed, then remind the user about the software installation policy."
    ]
  },
  {
    id: "ls12", category: "networking", type: "scenario", difficulty: "Intermediate",
    question: "A new meeting room has been fitted with a wall network outlet. When the facilities team connects a laptop with a short patch cable, the laptop shows 'Network cable unplugged'. The same laptop and cable work in another office. In the telecom room, the patch panel port labelled MR-04 has no patch cord connected to the switch. What is the most likely cause and fix?",
    options: [
      "The laptop's Wi-Fi is turned off",
      "The wall outlet's cable run ends at the patch panel but has not been patched to the switch; connect a patch cord from patch panel port MR-04 to an available switch port configured for the correct VLAN, then test",
      "The DNS server is not configured for the meeting room",
      "The laptop needs a new operating system"
    ],
    answer: 1,
    explanation: "'Cable unplugged' means no electrical link. The laptop and cable are proven good elsewhere, so the problem is the path from the outlet to the switch. In structured cabling, the outlet is cabled to the patch panel, and a patch cord must connect that patch panel port to the switch. Without it, there is no link.",
    wrong: { 0: "The issue is with the wired connection, which does not depend on Wi-Fi.", 2: "DNS problems happen only after a link and IP address exist." },
    procedure: [
      "Prove the laptop and cable work elsewhere (done).",
      "Trace the outlet label (MR-04) to the patch panel.",
      "Patch it to a free switch port on the correct VLAN.",
      "Check the link LED on the switch port and the laptop's network status.",
      "If there is still no link, test the permanent link with a cable tester.",
      "Update the patching records."
    ]
  }
];

/* ===================== Visual / diagram questions ===================== */
export const visual = [
  {
    id: "vi01", category: "infrastructure", type: "visual", difficulty: "Beginner", figure: "topologies",
    question: "Look at the diagram. Which panel shows a star topology?",
    options: ["Panel A", "Panel B", "Panel C", "Panel D"], fixedOrder: true, answer: 1,
    explanation: "In a star topology every device connects to a central device (today, a switch), as in Panel B. It is the most common LAN design because one failed cable affects only one device, and it is easy to add devices. Its weakness is the central switch: if it fails, the whole segment goes down.",
    wrong: { 0: "Panel A is a ring: each device connects to two neighbours in a loop.", 2: "Panel C is a bus: all devices share one backbone cable with terminators at each end.", 3: "Panel D is a full mesh: every device connects to every other device." }
  },
  {
    id: "vi02", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "topologies",
    question: "Using the same diagram, which topology provides the highest redundancy, so traffic can still flow if several links fail?",
    options: ["Panel A", "Panel B", "Panel C", "Panel D"], fixedOrder: true, answer: 3,
    explanation: "A full mesh (Panel D) connects every node to every other node, so there are many alternative paths. The cost is a large number of links: n(n-1)/2, which is 10 links for 5 nodes. Mesh designs are common between core routers and between sites, rather than to desktops.",
    wrong: { 1: "In a star, each device has only one link to the switch.", 2: "In a bus, a single break in the backbone can bring down the segment." }
  },
  {
    id: "vi03", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "topologies",
    question: "In which topology shown would a single break in the main shared cable disrupt communication for the whole segment?",
    options: ["Panel A", "Panel B", "Panel C", "Panel D"], fixedOrder: true, answer: 2,
    explanation: "Panel C is a bus: all devices share one backbone cable that must be terminated at both ends. A break or missing terminator causes signal reflections and stops the whole segment. This is one reason bus networks (like old coaxial Ethernet) are no longer used for LANs."
  },
  {
    id: "vi04", category: "infrastructure", type: "match", difficulty: "Beginner", figure: "lan-basic",
    question: "Match each numbered device in the office network diagram with its name.",
    pairs: [["Device 1", "Modem"], ["Device 2", "Router"], ["Device 3", "Switch"], ["Device 4", "Wireless access point"]],
    explanation: "Device 1 connects to the ISP line and converts its signal (modem). Device 2 sits between the internet and the LAN, forwarding traffic between networks (router, often with firewall and NAT). Device 3 has many ports and connects all the wired devices in the LAN (switch). Device 4 is cabled to the switch and connects the laptops over Wi-Fi (wireless access point)."
  },
  {
    id: "vi05", category: "infrastructure", type: "visual", difficulty: "Beginner", figure: "lan-basic",
    question: "In the diagram, if device 3 fails, what will happen?",
    options: ["Only the laptops lose connection", "The wired PCs, printer and server lose their network connection, and the access point loses its uplink so Wi-Fi users also lose access to the network", "Nothing, because the router takes over", "Only internet access stops; local file sharing still works"],
    answer: 1,
    explanation: "Device 3 is the switch at the centre of the star. Every wired device and the access point connect through it, so its failure cuts off everyone on the LAN from each other and from the router. This is why critical switches are often given redundant power or a spare unit."
  },
  {
    id: "vi06", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "lan-router-ports",
    question: "After a new router was installed, no one in the office can reach the internet, although they can still reach the server. Which numbered connection is wrong?",
    options: ["Connection A", "Connection B", "Connection C", "Connection D"], fixedOrder: true, answer: 0,
    explanation: "The cable from the ISP modem must go into the router's WAN (internet) port. In the diagram, connection A is plugged into LAN 1. The router therefore treats the modem as just another local device and has no internet uplink. Moving cable A to the WAN port fixes it. LAN-side connections B, C and D are correct, which is why local access to the server still works.",
    procedure: ["Look at the router's rear panel labels.", "Move the modem cable from LAN 1 to the WAN port.", "Check that the router's WAN/Internet LED comes on and that it receives an address from the ISP.", "Test internet access from a PC."]
  },
  {
    id: "vi07", category: "networking", type: "visual", difficulty: "Advanced", figure: "subnet-diagram",
    question: "All four PCs use the subnet mask 255.255.255.0 and gateway 192.168.1.1. Which PC cannot communicate with the router and the other PCs, and why?",
    options: ["PC1, because its address ends in .10", "PC2, because it uses the same gateway as the others", "PC3, because its IP address 192.168.2.12 is in a different subnet from the router and the other PCs", "PC4, because .13 is a reserved address"],
    answer: 2,
    explanation: "With a /24 mask, the first three octets identify the network. The router and PCs 1, 2 and 4 are on 192.168.1.x. PC3 has 192.168.2.12, so it believes it is on a different network, and its gateway 192.168.1.1 is not even in its own subnet, so it cannot reach it. The fix is to give PC3 an address in 192.168.1.0/24 (or set it to DHCP).",
    procedure: ["Compare the network part of each address using the subnet mask.", "Identify the device that does not match.", "Correct the IP (or set it to obtain automatically).", "Test with ping to the gateway."]
  },
  {
    id: "vi08", category: "infrastructure", type: "visual", difficulty: "Beginner", figure: "cable-sections",
    question: "Which cross-section shows a coaxial cable?",
    options: ["A", "B", "C", "D"], fixedOrder: true, answer: 0,
    explanation: "A coaxial cable (A) has a single central copper conductor, a plastic dielectric insulator, a braided metal shield and an outer jacket, all sharing the same axis ('co-axial'). It is used today mainly for CCTV (analogue), cable TV and some cable-internet connections, not for office LANs.",
    wrong: { 1: "B is unshielded twisted pair (UTP).", 2: "C is shielded twisted pair (STP / S/FTP).", 3: "D is fiber optic." }
  },
  {
    id: "vi09", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "cable-sections",
    question: "A cable must run alongside heavy electrical equipment in a workshop, where electromagnetic interference (EMI) is high. Which copper cable shown is the best choice?",
    options: ["A", "B", "C", "D"], fixedOrder: true, answer: 2,
    explanation: "Cable C is shielded twisted pair: each pair is wrapped in foil and the whole bundle has a braided shield with a drain wire for grounding. Shielding protects the signal from EMI. Shielded cable must be correctly grounded at the patch panel to be effective. (Fiber, D, is also immune to EMI, but the question asks for a copper cable.)",
    wrong: { 1: "UTP (B) has no shield and relies only on twisting, so it is more vulnerable in high-EMI areas.", 0: "Coaxial cable is not used for Ethernet LAN connections today." }
  },
  {
    id: "vi10", category: "infrastructure", type: "visual", difficulty: "Beginner", figure: "cable-sections",
    question: "Which cross-section shows a cable that carries data as light and is immune to electrical interference?",
    options: ["A", "B", "C", "D"], fixedOrder: true, answer: 3,
    explanation: "D is a fiber optic cable: light travels through a glass core surrounded by cladding (which keeps the light inside), a protective buffer, strength fibers (aramid) and the jacket. Because it carries light rather than electricity, it is not affected by EMI and can span much longer distances than copper."
  },
  {
    id: "vi11", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "fiber-modes",
    question: "The diagram shows two optical fibers. Which statement is correct?",
    options: [
      "Fiber 1 is multimode and is used only for short distances",
      "Fiber 1 is single-mode: its very small core (about 9 µm) carries a single light path, so it is used for long distances such as between buildings or sites",
      "Fiber 2 is single-mode because it has more light paths",
      "Both fibers are copper cables"
    ],
    answer: 1,
    explanation: "Single-mode fiber has a tiny core (about 9 µm) that allows only one path of light, which avoids modal dispersion and supports distances of many kilometres, usually with laser light sources. Multimode fiber (Fiber 2) has a larger core (50 or 62.5 µm), so light takes several paths that arrive at slightly different times, which limits distance to hundreds of metres. Multimode is common inside buildings and data centres; single-mode jackets are usually yellow, while OM3/OM4 multimode is usually aqua."
  },
  {
    id: "vi12", category: "infrastructure", type: "visual", difficulty: "Beginner", figure: "connectors",
    question: "Which connector is used on the end of a standard Ethernet patch cable that plugs a PC into a wall outlet or switch?",
    options: ["A", "B", "C", "D"], fixedOrder: true, answer: 0,
    explanation: "A is an RJ45 (8P8C) connector: eight pins for the eight wires of a twisted-pair cable and a plastic clip that locks it into the port. It is the standard connector for Cat5e, Cat6 and Cat6a Ethernet.",
    wrong: { 1: "B is an LC fiber connector.", 2: "C is an SC fiber connector.", 3: "D is an F-type coaxial connector." }
  },
  {
    id: "vi13", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "connectors",
    question: "A network engineer needs to connect a fiber patch cord to an SFP module in a switch. SFP modules have small duplex ports. Which connector is normally used?",
    options: ["A", "B", "C", "D"], fixedOrder: true, answer: 1,
    explanation: "B is an LC (Lucent Connector) duplex connector: a small form-factor connector with a latch, usually paired for transmit and receive. Its small size suits high-density SFP ports and patch panels.",
    wrong: { 2: "SC (C) is a larger square push-pull connector, common on older equipment and some patch panels, but too large for most SFP modules.", 0: "RJ45 is for copper twisted-pair cable." }
  },
  {
    id: "vi14", category: "infrastructure", type: "match", difficulty: "Intermediate", figure: "connectors",
    question: "Match each connector in the image with its name.",
    pairs: [["Connector A", "RJ45 (8P8C)"], ["Connector B", "LC duplex (fiber)"], ["Connector C", "SC (fiber)"], ["Connector D", "F-type (coaxial)"]],
    explanation: "RJ45 terminates twisted-pair Ethernet. LC is a small, latching fiber connector, often in duplex pairs. SC is a square, push-pull fiber connector. F-type is a threaded coaxial connector with the cable's centre conductor acting as the pin, used for TV, satellite and cable modems."
  },
  {
    id: "vi15", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "cat-jackets",
    question: "A new server room needs copper links that support 10 Gbps (10GBASE-T) over runs of up to 90 metres. Which cable, identified by its jacket printing, should be installed?",
    options: ["Cable A (Cat5e)", "Cable B (Cat6)", "Cable C (Cat6A)", "Any of them, because all Ethernet cables are the same"],
    fixedOrder: true, answer: 2,
    explanation: "Cat6A is rated to 500 MHz and supports 10GBASE-T over the full 100 m channel. Cat6 supports 10 Gbps only over shorter distances (about 37 to 55 m depending on conditions), and Cat5e is designed for 1 Gbps at 100 m. You identify the category from the text printed on the jacket, not by colour.",
    wrong: { 0: "Cat5e supports 1 Gbps at 100 m, not 10 Gbps.", 1: "Cat6 can carry 10 Gbps only up to about 55 m, so 90 m runs are too long.", 3: "Categories differ in bandwidth, construction and supported speeds." }
  },
  {
    id: "vi16", category: "infrastructure", type: "visual", difficulty: "Advanced", figure: "cat-jackets",
    question: "Cable C is printed 'F/UTP'. What does this mean?",
    options: ["Fiber with unshielded twisted pairs", "An overall foil shield around the cable, with the individual pairs unshielded", "Each pair is individually foiled, with no overall shield", "The cable is for outdoor use only"],
    answer: 1,
    explanation: "In the ISO/IEC naming X/YTP, the letter before the slash describes the overall shield and the letters after it describe the pair shielding. F/UTP = overall Foil, Unshielded Twisted Pairs. U/UTP = no shielding at all; U/FTP = foil around each pair only; S/FTP = overall braided Screen plus foiled pairs."
  },
  {
    id: "vi17", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "wiring-straight",
    question: "Both ends of a patch cable are wired as shown. What type of cable is this, and what is it typically used for?",
    options: ["Crossover cable, for connecting two PCs directly", "Straight-through cable (T568B at both ends), for connecting a PC, printer or access point to a switch", "Rollover/console cable for router configuration", "Coaxial cable for CCTV"],
    answer: 1,
    explanation: "Both ends follow T568B (W/O, O, W/G, Bl, W/Bl, G, W/Br, Br), so each pin connects to the same pin at the other end: a straight-through cable. It is the standard cable for connecting end devices to switches and patch panels. A T568A-to-T568A cable is also straight-through; what matters is that both ends match."
  },
  {
    id: "vi18", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "wiring-cross",
    question: "A technician finds an old cable wired as shown, with End 1 using T568A and End 2 using T568B. What type of cable is it?",
    options: ["Straight-through cable", "Crossover cable: it swaps the transmit and receive pairs (pins 1-2 with 3-6)", "A faulty cable that will never work", "A telephone cable"],
    answer: 1,
    explanation: "Wiring one end T568A and the other T568B swaps the orange and green pairs, crossing transmit and receive. Crossover cables were used to connect similar devices directly (PC to PC, switch to switch). Most modern equipment supports Auto-MDI/MDI-X, which detects and corrects this automatically, so straight-through cables are now used almost everywhere."
  },
  {
    id: "vi19", category: "infrastructure", type: "visual", difficulty: "Advanced", figure: "wiring-split",
    question: "A newly made cable was crimped with this colour order at both ends. A basic continuity tester shows all eight lights in order 1 to 8, but the connection is unstable, slow and shows many errors. What is wrong?",
    options: [
      "Nothing; if the tester passes, the cable is correct",
      "It is a split pair: the wires were placed in simple colour order instead of T568B, so pins 3 and 6 (one data pair) are on wires from two different twisted pairs, causing crosstalk. Re-terminate both ends to T568B",
      "The cable is a crossover and needs Auto-MDI-X",
      "The cable is too short"
    ],
    answer: 1,
    explanation: "Ethernet sends each signal over a twisted pair: pins 1-2, 3-6, 4-5 and 7-8. In T568B, pin 3 is white/green and pin 6 is green, so they are the same pair. Here pin 3 is white/green but pin 6 is blue, so the signal on 3-6 travels on wires from two different pairs and loses the noise protection of twisting. Because both ends match, a simple continuity tester passes, but performance suffers. Only a qualification/certification tester detects split pairs.",
    procedure: ["Compare the order with T568B: W/O, O, W/G, Bl, W/Bl, G, W/Br, Br.", "Notice pins 4 and 6 are swapped compared with the standard.", "Cut off both connectors and re-terminate to T568B.", "Test with a cable tester that can detect split pairs."]
  },
  {
    id: "vi20", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "wiring-b-reference",
    question: "End 1 is wired to T568B. Compare End 2 with it. What fault will a cable tester report?",
    options: ["No fault, the cable is perfect", "Reversed pair on pins 7 and 8 (brown and white/brown are swapped)", "Open circuit on pin 1", "A short between pins 1 and 2"],
    answer: 1,
    explanation: "On End 2, pin 7 is brown and pin 8 is white/brown, the opposite of T568B. The two wires of one pair are swapped, which a tester reports as a 'reversed pair' (or a 7-8 miswire). The fix is to re-terminate End 2 correctly. Always check the colour order against the standard before crimping."
  },
  {
    id: "vi21", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "cable-tester",
    question: "A cable tester produces the result shown: the main unit lights 1 to 8 in sequence, but on the remote unit LED 4 never lights. What does this mean?",
    options: ["The cable is a crossover", "There is an open (broken or poorly terminated) wire on pin 4; re-terminate the connector or replace the cable", "The cable is perfect", "Pin 4 is shorted to every other pin"],
    answer: 1,
    explanation: "A continuity tester sends a signal down each wire in turn. If a remote LED does not light, that wire has no continuity: it is open, usually because the wire did not reach the end of the connector, the pin was not crimped properly, or the cable is damaged. Re-terminating the connector usually solves it; if the break is inside a wall cable, it may need re-running.",
    procedure: ["Check both connectors: are all wires pushed fully to the end?", "Re-crimp or re-terminate the suspect end.", "Test again.", "If it still fails, replace the patch cord, or test the permanent link separately."]
  },
  {
    id: "vi22", category: "infrastructure", type: "visual", difficulty: "Beginner", figure: "switch-leds",
    question: "The user whose PC is connected to switch port 3 reports 'Network cable unplugged'. Based on the switch LEDs, what is the best first action?",
    options: ["Restart the switch, which disconnects everyone", "Check the physical link: reseat the cable at both ends, try a known-good patch cable, and check the PC's network adapter, then try another switch port", "Change the user's password", "Reinstall Microsoft Office on the PC"],
    answer: 1,
    explanation: "An unlit port LED with a cable connected means there is no physical link. The cause is usually the cable, its connectors, the wall outlet/patch path, the PC's network adapter (disabled or faulty) or the switch port itself. Testing with known-good components isolates the fault without disturbing other users.",
    procedure: ["Reseat the cable at the PC and at the switch.", "Swap in a known-good patch cable.", "Check that the network adapter is enabled in Windows.", "Move to another switch port to test the port.", "Use a cable tester on the wall link if needed."]
  },
  {
    id: "vi23", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "switch-leds",
    question: "Port 6 on the switch shows an amber LED instead of green. According to the legend, what should the technician do?",
    options: ["Ignore it; amber means the port is fast", "Treat it as a port fault or a blocked port: check the switch's management interface or logs (for example, error-disabled, loop protection or Spanning Tree blocking) and the connected device, and escalate to the network team if needed", "Unplug every cable on the switch", "Replace the switch immediately"],
    answer: 1,
    explanation: "LED meanings vary by manufacturer, so always check the legend or manual. Here amber indicates a fault or blocked port. Common causes are a port shut down by security or loop protection, Spanning Tree blocking a redundant link, or a speed/duplex problem. The switch's logs show the actual reason."
  },
  {
    id: "vi24", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "modem-leds",
    question: "Nobody in the office can access the internet, but internal systems and printers work. The modem-router lights are as shown. What is the most likely problem and the right action?",
    options: [
      "The office switch has failed",
      "The connection to the ISP is not established or not authenticated; restart the modem-router once, and if the Internet light stays red, contact the ISP with the account details and the light status",
      "Every PC needs a new network card",
      "The Wi-Fi password has been changed"
    ],
    answer: 1,
    explanation: "Power, the fiber/DSL line, Wi-Fi and LAN lights are green, so the device is powered and the local side is fine. A red Internet light typically means the modem cannot establish or authenticate the internet session (ISP outage, account issue or WAN configuration). Because internal systems work, the LAN and switch are fine.",
    procedure: ["Confirm internal services work (LAN OK).", "Note the light status.", "Restart the modem-router once and wait several minutes.", "Check the ISP's status page or call their support line with the account number.", "Inform users of the outage and expected resolution."]
  },
  {
    id: "vi25", category: "infrastructure", type: "visual", difficulty: "Advanced", figure: "rack-loop",
    question: "After a contractor tidied the rack, the whole network became extremely slow and switch port lights flash constantly. Which numbered patch cord is the problem?",
    options: ["Cord 1", "Cord 2", "Cord 3", "Cord 4"], fixedOrder: true, answer: 2,
    explanation: "Cords 1, 2 and 4 correctly connect a patch panel port (going to a wall outlet) to a switch port. Cord 3 connects switch port 5 directly to switch port 6, creating a loop. Broadcast frames circulate endlessly, causing a broadcast storm that slows or stops the whole network. Remove the cord and make sure Spanning Tree or loop protection is enabled.",
    procedure: ["Look for any cord with both ends on the same switch (or on two switches already linked).", "Unplug the suspect cord.", "Watch the port activity and network performance return to normal.", "Enable or verify STP/loop protection, and label all patch cords."]
  },
  {
    id: "vi26", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "structured-cabling",
    question: "In the structured cabling diagram, which numbered segment is the horizontal cabling (the permanent link), and what is its maximum length under the TIA/ISO standards?",
    options: ["Segment 1, maximum 5 m", "Segment 2, maximum 90 m", "Segment 3, maximum 100 m", "Segment 4, maximum 10 m"],
    answer: 1,
    explanation: "Horizontal cabling runs from the work-area wall outlet, through the ceiling or walls, to the patch panel in the telecom room (segment 2). The standards allow up to 90 m for this permanent link, plus up to 10 m in total for patch cords (segments 1 and 3), making a 100 m channel. Segment 4 is backbone cabling, here fiber, linking the floor to the main equipment room.",
    wrong: { 0: "Segment 1 is the work-area patch cord.", 2: "Segment 3 is the patch cord in the telecom room between the patch panel and the switch.", 3: "Segment 4 is the backbone, often fiber, which can be much longer." }
  },
  {
    id: "vi27", category: "infrastructure", type: "visual", difficulty: "Advanced", figure: "fiber-txrx",
    question: "Two switches were connected with a new duplex fiber patch cord, but the link LEDs stay off on both ends. The SFP modules are the correct type. Based on the diagram, what is wrong?",
    options: ["Fiber cannot connect two switches", "The polarity is wrong: Tx on switch A is connected to Tx on switch B, and Rx to Rx. Swap the two strands at one end so each Tx connects to the other side's Rx", "The cable must be copper", "Both switches need to be restarted"],
    answer: 1,
    explanation: "A fiber link uses one strand for each direction. The transmitter (Tx) on one side must connect to the receiver (Rx) on the other. With Tx-to-Tx, neither receiver gets light, so the link never comes up. Swapping the LC connectors at one end (many LC duplex clips allow this) fixes the polarity. Also check that both modules match (single-mode or multimode, same wavelength).",
    procedure: ["Check that both SFP modules and the cable are the same fiber type.", "Inspect and clean the connectors if needed.", "Swap the A/B strands at one end to correct the polarity.", "Confirm the link LEDs come on."]
  },
  {
    id: "vi28", category: "infrastructure", type: "visual", difficulty: "Intermediate", figure: "poe-ap",
    question: "A new ceiling access point has been installed. The cable has been tested and is fine, but the AP shows no lights at all. Based on the diagram, what is the most likely cause?",
    options: ["The Wi-Fi password is wrong", "The AP is designed to be powered over the network cable (PoE), but the switch does not supply PoE and no power adapter is connected; use a PoE switch port or a PoE injector", "The AP needs a crossover cable", "The DHCP server is down"],
    answer: 1,
    explanation: "Ceiling access points are usually powered by Power over Ethernet, so the switch (or an injector) supplies power through the data cable. The switch shown is a non-PoE model, so the AP receives no power and no lights come on. A DHCP or Wi-Fi password problem would happen only after the AP is powered and running."
  }
];

/* ===================== Matching ===================== */
export const matching = [
  {
    id: "ma01", category: "networking", type: "match", difficulty: "Beginner",
    question: "Match each network device with its main function.",
    pairs: [
      ["Switch", "Connects devices within a LAN and forwards frames using MAC addresses"],
      ["Router", "Forwards traffic between different networks using IP addresses"],
      ["Wireless access point", "Lets Wi-Fi devices join the wired network"],
      ["Firewall", "Allows or blocks traffic based on security rules"],
      ["Modem", "Converts the ISP line signal to and from digital Ethernet"]
    ],
    explanation: "Each device works at a different level. Switches handle local delivery by MAC address; routers move traffic between networks by IP address; access points bridge wireless clients onto the LAN; firewalls enforce security rules; modems translate the provider's line (DSL, cable, fiber ONT) into Ethernet. Many home and small-office boxes combine several of these roles in one device."
  },
  {
    id: "ma02", category: "networking", type: "match", difficulty: "Intermediate",
    question: "Match each Windows command with the problem it helps you diagnose.",
    pairs: [
      ["ipconfig /all", "Shows the PC's IP address, gateway, DNS servers and MAC address"],
      ["ping", "Tests whether a specific host is reachable"],
      ["tracert", "Shows each router hop on the path to a destination"],
      ["nslookup", "Tests whether a DNS server can resolve a name"],
      ["ipconfig /flushdns", "Clears cached DNS entries on the PC"]
    ],
    explanation: "A good troubleshooting habit is to move from the PC outward: ipconfig confirms the local settings, ping tests reachability, tracert finds where along the path traffic stops, and nslookup isolates name-resolution problems. Flushing the DNS cache removes outdated or wrong cached entries after a DNS change."
  },
  {
    id: "ma03", category: "infrastructure", type: "match", difficulty: "Intermediate",
    question: "Match each cable type with the installation it suits best.",
    pairs: [
      ["Cat6 U/UTP", "Standard desk outlets in a new office"],
      ["Cat6A shielded", "10 Gbps links to servers over 90 m in a noisy environment"],
      ["Single-mode fiber", "A 5 km link between two buildings"],
      ["OM4 multimode fiber", "Short high-speed links inside a data centre"],
      ["RG-6 coaxial", "Connecting a satellite dish or cable TV outlet"]
    ],
    explanation: "Choose cable by distance, speed and environment. Cat6 UTP is economical for normal desk connections. Cat6A, especially shielded, supports 10 Gbps to 100 m and resists interference. Single-mode fiber covers kilometres. Multimode fiber (OM3/OM4) is cost-effective for short, fast runs in data centres. Coax is used for TV and satellite signals."
  },
  {
    id: "ma04", category: "security", type: "match", difficulty: "Intermediate",
    question: "Match each threat with its description.",
    pairs: [
      ["Phishing", "Fraudulent email that tricks users into revealing credentials"],
      ["Ransomware", "Malware that encrypts files and demands payment"],
      ["Spyware", "Software that secretly collects information about the user"],
      ["Trojan", "Malicious program disguised as legitimate software"],
      ["Vishing", "Social engineering carried out by phone call"]
    ],
    explanation: "Recognising the type of threat helps the technician respond correctly: credential resets for phishing, isolation and backups for ransomware, removal and password changes for spyware and trojans, and awareness and verification procedures for vishing."
  },
  {
    id: "ma05", category: "networking", type: "match", difficulty: "Advanced",
    question: "Match each common port number with its service.",
    pairs: [
      ["53", "DNS"],
      ["443", "HTTPS"],
      ["3389", "Remote Desktop (RDP)"],
      ["67/68", "DHCP"],
      ["25", "SMTP (sending email)"]
    ],
    explanation: "Knowing common ports helps with firewall and connectivity troubleshooting. DNS uses 53, HTTPS 443 (HTTP is 80), RDP 3389, DHCP uses UDP 67 (server) and 68 (client), and SMTP uses 25 between mail servers (587 is common for client submission)."
  },
  {
    id: "ma06", category: "infrastructure", type: "match", difficulty: "Beginner",
    question: "Match each piece of rack or cabling equipment with its purpose.",
    pairs: [
      ["Patch panel", "Terminates the permanent cables from wall outlets in the rack"],
      ["Patch cord", "Short flexible cable connecting a patch panel port to a switch port"],
      ["Cable tester", "Checks a cable for opens, shorts and wiring faults"],
      ["Crimping tool", "Attaches RJ45 connectors to twisted-pair cable"],
      ["PoE injector", "Adds power to an Ethernet cable for a device such as an access point"]
    ],
    explanation: "In structured cabling, permanent cables from the outlets are terminated on the patch panel, and patch cords connect them to the switch. This keeps the permanent wiring untouched when connections change. Testers verify cable quality, crimpers make patch cords, and PoE injectors power devices when the switch cannot."
  },
  {
    id: "ma07", category: "networking", type: "match", difficulty: "Intermediate", figure: "topologies",
    question: "Match each panel in the diagram with its topology name.",
    pairs: [["Panel A", "Ring"], ["Panel B", "Star"], ["Panel C", "Bus"], ["Panel D", "Mesh"]],
    explanation: "Ring: each node connects to two neighbours, forming a loop. Star: every node connects to a central switch. Bus: all nodes share one backbone cable with terminators at the ends. Mesh: nodes interconnect with multiple paths (a full mesh connects every node to every other)."
  }
];

/* ===================== Ordering ===================== */
export const ordering = [
  {
    id: "or01", category: "support", type: "order", difficulty: "Intermediate",
    question: "Arrange the steps of a structured troubleshooting methodology in the correct order.",
    steps: [
      "Identify the problem (gather information, question the user, find what changed)",
      "Establish a theory of probable cause",
      "Test the theory to determine the cause",
      "Establish a plan of action and implement the solution",
      "Verify full system functionality and apply preventive measures",
      "Document findings, actions and outcomes"
    ],
    explanation: "This widely used methodology (for example, CompTIA A+) prevents guesswork. Start by understanding the problem, form and test a theory before changing anything, implement the fix carefully (escalating if needed), confirm everything works for the user, and record what you did so others can benefit."
  },
  {
    id: "or02", category: "networking", type: "order", difficulty: "Advanced", figure: "ping-sequence",
    question: "A PC cannot reach anything on the network. Arrange the connectivity tests in the logical order, from the PC outward.",
    steps: [
      "Check the physical link (cable, port LED) and run ipconfig",
      "Ping the loopback address 127.0.0.1 to test the TCP/IP stack",
      "Ping the PC's own IP address",
      "Ping the default gateway",
      "Ping an external IP address such as 8.8.8.8",
      "Ping or nslookup a website name to test DNS"
    ],
    explanation: "Testing from the inside out pinpoints where the failure is. In the example output, loopback and the PC's own address reply, but the gateway and a colleague's PC do not, and the link light is off: the fault is between the PC and the switch, which is the physical connection (cable, outlet or port). If everything works up to 8.8.8.8 but names fail, the problem is DNS."
  },
  {
    id: "or03", category: "infrastructure", type: "order", difficulty: "Intermediate",
    question: "Arrange the steps to make an Ethernet patch cable correctly.",
    steps: [
      "Cut the cable to the required length and strip about 2–3 cm of outer jacket",
      "Untwist the pairs and arrange the wires in the T568B colour order",
      "Trim the wires straight, leaving about 1.2 cm",
      "Insert the wires fully into the RJ45 connector, keeping the order and the jacket inside the connector",
      "Crimp the connector with the crimping tool",
      "Repeat for the other end and test the cable with a cable tester"
    ],
    explanation: "Keeping the jacket inside the connector provides strain relief, and minimal untwisting preserves performance. Checking the colour order before crimping avoids the most common errors (split or reversed pairs). Testing every cable before use prevents hard-to-find intermittent faults later."
  },
  {
    id: "or04", category: "security", type: "order", difficulty: "Advanced",
    question: "A user clicked a phishing link and entered their password. Arrange the response steps in the correct order of priority.",
    steps: [
      "Reset the user's password and revoke active sessions",
      "Verify MFA is enabled and review recent sign-ins",
      "Check for and remove malicious mailbox rules or forwarding",
      "Notify the security team and other recipients of the phishing email",
      "Scan the user's device for malware",
      "Document the incident and give the user awareness guidance"
    ],
    explanation: "Containment comes first: changing the password and ending sessions stops the attacker from using the account. Then close the attacker's other routes (MFA, rules), protect others by notifying the security team and recipients, check the device, and finally document and educate. Education is important but is never the first step in an active incident."
  },
  {
    id: "or05", category: "support", type: "order", difficulty: "Intermediate",
    question: "Arrange the steps to clear a stuck print queue on a Windows print server.",
    steps: [
      "Confirm the printer is online and reachable (ping, display shows Ready)",
      "Try cancelling the stuck job in the print queue",
      "Stop the Print Spooler service",
      "Delete the stuck files from C:\\Windows\\System32\\spool\\PRINTERS",
      "Start the Print Spooler service",
      "Ask the user to resend the document and confirm it prints"
    ],
    explanation: "Always rule out printer problems first. The least disruptive fix is cancelling the job; if that fails, the spooler must be stopped before its files can be deleted, and then restarted. Finally, confirm the result with the user."
  },
  {
    id: "or06", category: "infrastructure", type: "order", difficulty: "Beginner",
    question: "Arrange the steps to connect a new desktop PC to the office network through a wall outlet.",
    steps: [
      "Check the wall outlet label and confirm it is patched to the switch in the telecom room",
      "Connect a patch cable from the PC's Ethernet port to the wall outlet",
      "Check that the link light is on at the PC (and at the switch port)",
      "Confirm the PC received an IP address with ipconfig",
      "Test access to the network and internet, then sign the user in"
    ],
    explanation: "Work from the physical layer upward: the outlet must be patched to the switch, the cable must create a link (link light), then DHCP gives the PC an address, and finally services such as file shares and the internet can be tested."
  },
  {
    id: "or07", category: "scenarios", type: "order", difficulty: "Intermediate",
    question: "Several users on one floor report losing network access at the same time. Arrange the helpdesk's actions in the best order.",
    steps: [
      "Recognise the pattern and confirm the scope (which users, which location, which services)",
      "Log a single major incident and link the related calls",
      "Check the shared equipment for that area (floor switch, uplink, power)",
      "Escalate to the network team with your findings if you cannot resolve it",
      "Send status updates to affected users",
      "After resolution, confirm with users, then document the root cause"
    ],
    explanation: "Identifying the scope early shows that the cause is shared, so grouping calls into one incident and checking shared infrastructure saves time. Escalate with clear evidence, keep users informed during the outage, and close by confirming and documenting."
  }
];

/* ===================== Command selection ===================== */
export const commands = [
  {
    id: "cm01", category: "networking", type: "visual", difficulty: "Intermediate", figure: "ipconfig-apipa",
    question: "A user cannot reach any network resources. You run ipconfig and see the output shown. What does it tell you, and what should you do next?",
    options: [
      "The PC has a valid address; check the DNS server",
      "The PC did not receive an address from DHCP and assigned itself an APIPA address; check the physical connection and VLAN, then run ipconfig /release and ipconfig /renew, and check the DHCP server if it still fails",
      "The PC has a static public IP address",
      "The PC is connected to the VPN"
    ],
    answer: 1,
    explanation: "169.254.x.x with mask 255.255.0.0 and no gateway is an APIPA (Automatic Private IP Addressing) address: Windows assigns it itself when no DHCP server answers. The cause is usually a cable or switch-port issue, wrong VLAN, a disabled adapter, or a DHCP server problem (down or out of addresses).",
    procedure: ["Check the cable and link light.", "Run ipconfig /release then ipconfig /renew.", "If it fails, check whether other users on the same switch get addresses.", "If many users are affected, check the DHCP server and scope."]
  },
  {
    id: "cm02", category: "networking", type: "visual", difficulty: "Advanced", figure: "ipconfig-gateway",
    question: "A user can print to the department printer but cannot reach the internet or other buildings. Based on the output shown, what is the problem?",
    options: [
      "The printer is broken",
      "The default gateway 192.168.1.1 is not in the PC's subnet (192.168.10.0/24), so traffic for other networks cannot leave; correct the gateway (likely 192.168.10.1) or set the adapter to DHCP",
      "The subnet mask is too large",
      "The DNS server is down"
    ],
    answer: 1,
    explanation: "Devices on the same subnet (like the printer at 192.168.10.20) communicate directly, so local printing works. Traffic to other networks must go through the default gateway, which must be an address in the PC's own subnet. 192.168.1.1 is not in 192.168.10.0/24, so the PC cannot reach it. This usually comes from a mistyped static configuration."
  },
  {
    id: "cm03", category: "networking", type: "visual", difficulty: "Intermediate", figure: "nslookup-fail",
    question: "Based on the output, which component is failing?",
    options: ["The network cable", "The default gateway", "Name resolution: the configured DNS server 192.168.10.250 is not responding", "The internet connection"],
    answer: 2,
    explanation: "Pinging 8.8.8.8 succeeds, which proves the cable, IP configuration, gateway and internet connection all work. nslookup times out when querying the configured DNS server, so names cannot be resolved. Check whether the DNS server is running and reachable, and whether the PC is pointed at the correct DNS server.",
    wrong: { 0: "The ping to 8.8.8.8 would fail if the cable were faulty.", 1: "Reaching 8.8.8.8 requires a working gateway.", 3: "The internet is reachable by IP address." }
  },
  {
    id: "cm04", category: "networking", type: "visual", difficulty: "Advanced", figure: "tracert",
    question: "Users cannot reach an external web server. Based on the tracert output, where is the problem most likely located?",
    options: ["On the user's PC", "Between the office LAN and the first router", "Beyond hop 2: the office gateway (hop 1) and the next router (hop 2) respond, but nothing replies after that, so the problem is likely at the ISP or further along the path, or the destination is blocking traceroute", "In the DNS server"],
    answer: 2,
    explanation: "Each line is a router along the path. Hops 1 and 2 respond quickly, so the PC, LAN and office gateway are fine. Timeouts from hop 3 onward mean traffic is not getting through (or those routers do not reply to traceroute). Combined with users being unable to reach the site, this points to the ISP or the remote side. Note that tracert used an IP address, so DNS is not involved."
  },
  {
    id: "cm05", category: "networking", type: "mcq", difficulty: "Intermediate",
    question: "Which command would you run to see the MAC addresses of devices your PC has recently communicated with on the local network, for example to investigate an IP address conflict?",
    options: ["arp -a", "nslookup", "chkdsk", "sfc /scannow"],
    answer: 0,
    explanation: "arp -a displays the ARP cache, the mapping between IP addresses and MAC addresses on the local network. If an IP address maps to an unexpected MAC address, you can identify which physical device is using a conflicting address."
  },
  {
    id: "cm06", category: "networking", type: "mcq", difficulty: "Beginner",
    question: "After the DNS record for an internal website was changed, one user still reaches the old server. Which command should you run on their PC?",
    options: ["ipconfig /flushdns", "ping -t", "tracert", "netstat"],
    answer: 0,
    explanation: "Windows caches DNS answers for a time. ipconfig /flushdns clears that cache so the PC asks the DNS server again and receives the new address. Restarting the browser may also be needed, as browsers keep their own cache."
  }
];
