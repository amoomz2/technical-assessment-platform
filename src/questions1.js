// QUESTION BANK, part 1
// To add a question, append an object to the right array. Fields:
//   id          unique string (category prefix + number)
//   category    one of the keys in CATEGORIES (see categories.js)
//   type        "mcq" | "tf" | "scenario" | "troubleshooting"
//   difficulty  "Beginner" | "Intermediate" | "Advanced"
//   question    the question text
//   options     4 options for mcq/scenario/troubleshooting, ["True","False"] for tf
//   answer      index of the correct option (0-based)
//   explanation why the correct answer is correct
//   wrong       optional: { optionIndex: "why this option is wrong" }

export const fundamentals = [
  {
    id: "cf01", category: "fundamentals", type: "mcq", difficulty: "Beginner",
    question: "Which component is primarily responsible for executing program instructions and performing calculations?",
    options: ["RAM", "CPU", "Hard disk drive", "Power supply unit"],
    answer: 1,
    explanation: "The CPU (Central Processing Unit) fetches, decodes and executes instructions. It is often called the 'brain' of the computer.",
    wrong: { 0: "RAM only holds data and instructions temporarily while the CPU works on them.", 2: "A hard disk stores data long-term; it does not process it.", 3: "The PSU converts mains power into the voltages the components need." }
  },
  {
    id: "cf02", category: "fundamentals", type: "tf", difficulty: "Beginner",
    question: "RAM is volatile memory, which means its contents are lost when the computer is powered off.",
    options: ["True", "False"],
    answer: 0,
    explanation: "RAM needs constant power to keep its data. This is why unsaved work is lost during a power cut, while files saved to a disk remain."
  },
  {
    id: "cf03", category: "fundamentals", type: "mcq", difficulty: "Beginner",
    question: "What is the main purpose of ROM on a motherboard?",
    options: ["To store user documents", "To hold firmware such as the BIOS/UEFI needed to start the computer", "To speed up internet browsing", "To act as extra RAM when memory is full"],
    answer: 1,
    explanation: "ROM (and today, flash memory acting as ROM) stores the firmware that initialises hardware and starts the boot process. It keeps its contents without power.",
    wrong: { 3: "When RAM is full, Windows uses the page file on disk, not ROM." }
  },
  {
    id: "cf04", category: "fundamentals", type: "mcq", difficulty: "Beginner",
    question: "Which of the following is an example of system software rather than application software?",
    options: ["Microsoft Word", "Google Chrome", "Windows 11", "Adobe Acrobat Reader"],
    answer: 2,
    explanation: "An operating system such as Windows 11 is system software: it manages hardware and provides services to other programs. Word, Chrome and Acrobat are applications that run on top of it."
  },
  {
    id: "cf05", category: "fundamentals", type: "mcq", difficulty: "Intermediate",
    question: "Compared with a traditional hard disk drive (HDD), a solid-state drive (SSD) typically offers:",
    options: ["Slower boot times but more storage per riyal", "Faster access times and no moving parts", "Moving read/write heads for better reliability", "Data storage only while powered on"],
    answer: 1,
    explanation: "SSDs use flash memory with no moving parts, so they read and write data much faster and are more resistant to physical shock. HDDs are usually cheaper per gigabyte.",
    wrong: { 2: "HDDs, not SSDs, have moving heads, and moving parts make a drive less shock-resistant.", 3: "Both SSDs and HDDs are non-volatile and keep data without power." }
  },
  {
    id: "cf06", category: "fundamentals", type: "mcq", difficulty: "Beginner",
    question: "Which of these is an input device?",
    options: ["Monitor", "Printer", "Scanner", "Speakers"],
    answer: 2,
    explanation: "A scanner sends data into the computer, so it is an input device. Monitors, printers and speakers present data from the computer, so they are output devices."
  },
  {
    id: "cf07", category: "fundamentals", type: "mcq", difficulty: "Intermediate",
    question: "A PC powers on, the fans spin, but nothing appears on screen and the computer emits a series of beeps. What do the beeps most likely indicate?",
    options: ["The operating system is updating", "A POST (Power-On Self-Test) hardware error, such as a RAM or graphics problem", "The keyboard language is wrong", "The network cable is unplugged"],
    answer: 1,
    explanation: "During POST, the firmware tests essential hardware. If it fails before the display works, it signals the fault with beep codes. Loose or faulty RAM and graphics issues are common causes. The beep pattern can be looked up in the motherboard manual."
  },
  {
    id: "cf08", category: "fundamentals", type: "mcq", difficulty: "Intermediate",
    question: "Which unit is used to measure CPU clock speed?",
    options: ["Megabytes (MB)", "Gigahertz (GHz)", "Megabits per second (Mbps)", "Watts (W)"],
    answer: 1,
    explanation: "Clock speed is the number of cycles per second, measured in hertz. Modern CPUs run in the gigahertz range (billions of cycles per second).",
    wrong: { 0: "Megabytes measure storage or memory size.", 2: "Mbps measures data transfer rate, usually for networks." }
  },
  {
    id: "cf09", category: "fundamentals", type: "tf", difficulty: "Beginner",
    question: "1 kilobyte (KB) is larger than 1 megabyte (MB).",
    options: ["True", "False"],
    answer: 1,
    explanation: "The order from smallest to largest is byte, kilobyte, megabyte, gigabyte, terabyte. 1 MB is roughly 1,000 KB (or 1,024 KB in binary terms)."
  },
  {
    id: "cf10", category: "fundamentals", type: "mcq", difficulty: "Intermediate",
    question: "What is the role of a computer's motherboard?",
    options: ["It stores the operating system permanently", "It connects all components and allows them to communicate", "It converts AC power to DC power", "It cools the processor"],
    answer: 1,
    explanation: "The motherboard is the main circuit board. The CPU, RAM, storage, expansion cards and ports all connect to it, and its buses carry data between them."
  },
  {
    id: "cf11", category: "fundamentals", type: "troubleshooting", difficulty: "Intermediate",
    question: "A desktop computer shows no signs of life at all: no lights, no fans, no sound. What should you check first?",
    options: ["Reinstall the operating system", "Replace the motherboard", "Check the power cable, wall socket and the PSU switch", "Update the graphics driver"],
    answer: 2,
    explanation: "With no power at all, start with the simplest physical checks: is the cable firmly connected, is the socket working, and is the power supply switch at the back on? Software steps cannot help if the machine does not power on.",
    wrong: { 0: "The OS cannot be the cause when the hardware does not even power on.", 1: "Replacing parts is a last resort after simple checks." }
  },
  {
    id: "cf12", category: "fundamentals", type: "mcq", difficulty: "Advanced",
    question: "A user's laptop has 8 GB of RAM and frequently shows 95% memory usage while running many browser tabs and Excel files. Which upgrade will most directly improve multitasking performance?",
    options: ["A faster Wi-Fi adapter", "More RAM", "A larger monitor", "A higher-capacity battery"],
    answer: 1,
    explanation: "When RAM is full, Windows moves data to the much slower page file on disk, causing slowdowns. Adding RAM lets more programs stay in fast memory at the same time."
  },
  {
    id: "cf13", category: "fundamentals", type: "mcq", difficulty: "Advanced",
    question: "What is the main advantage of UEFI over legacy BIOS?",
    options: ["It removes the need for an operating system", "It supports larger boot drives (GPT), faster startup and Secure Boot", "It works only on Apple computers", "It stores user passwords for websites"],
    answer: 1,
    explanation: "UEFI is the modern replacement for BIOS. It supports GPT partitioned disks larger than 2 TB, typically boots faster, and offers Secure Boot, which helps block untrusted boot loaders. Windows 11 requires UEFI with Secure Boot capability."
  },
  {
    id: "cf14", category: "fundamentals", type: "tf", difficulty: "Intermediate",
    question: "A device driver is software that allows the operating system to communicate with a specific piece of hardware.",
    options: ["True", "False"],
    answer: 0,
    explanation: "Drivers translate operating system commands into instructions a particular device understands. Missing or corrupt drivers are a common cause of hardware not working properly."
  }
];

export const support = [
  {
    id: "su01", category: "support", type: "mcq", difficulty: "Beginner",
    question: "What is the main purpose of a helpdesk ticketing system?",
    options: ["To replace the need for technicians", "To record, track, prioritise and document support requests until they are resolved", "To store employees' personal files", "To monitor employees' internet use"],
    answer: 1,
    explanation: "A ticketing system makes sure no request is lost. It records who reported the issue, what it is, its priority, who is working on it, and how it was resolved, which also builds a knowledge base for the future."
  },
  {
    id: "su02", category: "support", type: "mcq", difficulty: "Beginner",
    question: "What is usually the first step in a structured troubleshooting process?",
    options: ["Replace the faulty part", "Identify the problem by gathering information from the user", "Escalate to the network team", "Close the ticket"],
    answer: 1,
    explanation: "A standard troubleshooting method starts with identifying the problem: ask questions, find out what changed, and reproduce the issue if possible. Next steps are: form a theory, test it, plan and implement a fix, verify, and document."
  },
  {
    id: "su03", category: "support", type: "mcq", difficulty: "Intermediate",
    question: "Which incident should normally receive the highest priority?",
    options: ["One user wants a new desktop wallpaper", "A printer in a meeting room is low on toner", "The email server is down for the entire organisation", "A user asks how to create a table in Word"],
    answer: 2,
    explanation: "Priority is based on impact (how many people or services are affected) and urgency (how quickly it affects the business). An organisation-wide email outage has both high impact and high urgency."
  },
  {
    id: "su04", category: "support", type: "tf", difficulty: "Beginner",
    question: "After resolving a ticket, it is good practice to confirm with the user that the issue is fixed before closing it.",
    options: ["True", "False"],
    answer: 0,
    explanation: "Verifying with the user confirms the fix actually works from their point of view and avoids the ticket being reopened. It also shows good customer service."
  },
  {
    id: "su05", category: "support", type: "mcq", difficulty: "Intermediate",
    question: "In a tiered support model, what typically happens when a Level 1 (first-line) technician cannot resolve an issue?",
    options: ["The ticket is closed as unresolved", "The issue is escalated to Level 2 with full notes of what has been tried", "The user is told to fix it themselves", "The technician waits until the issue goes away"],
    answer: 1,
    explanation: "Escalation passes the issue to more specialised staff. Including clear notes on symptoms and steps already taken prevents the next level from repeating work and speeds up resolution."
  },
  {
    id: "su06", category: "support", type: "mcq", difficulty: "Intermediate",
    question: "Before starting a remote desktop session to a user's computer, what should a technician do?",
    options: ["Connect silently so as not to disturb the user", "Ask for the user's permission and explain what will be done", "Ask the user for their password", "Disable the user's antivirus first"],
    answer: 1,
    explanation: "Getting consent respects privacy (the user may have confidential information open) and builds trust. Technicians should never need the user's password to provide remote support.",
    wrong: { 2: "Users should never share their password, even with IT." }
  },
  {
    id: "su07", category: "support", type: "mcq", difficulty: "Beginner",
    question: "A printer shows a 'Paper Jam' error. What is the correct first action?",
    options: ["Pull the paper out quickly while the printer is printing", "Turn off the printer, open the access panels and gently remove the jammed paper following the printer's guidance", "Reinstall the printer driver", "Replace the toner cartridge"],
    answer: 1,
    explanation: "Switch off first for safety, then remove the paper carefully in the direction of the paper path, checking for torn pieces. Pulling forcefully can damage rollers. Driver and toner are not related to a physical jam."
  },
  {
    id: "su08", category: "support", type: "mcq", difficulty: "Intermediate",
    question: "Why is it important to document the solution in the ticket after fixing an issue?",
    options: ["Only to increase the number of words in the ticket", "So that the same issue can be solved faster in future and trends can be identified", "Because users must read every ticket", "Documentation is not important if the issue is fixed"],
    answer: 1,
    explanation: "Good documentation builds a knowledge base, helps colleagues fix similar problems quickly, and allows the team to spot recurring issues that need a permanent fix."
  },
  {
    id: "su09", category: "support", type: "troubleshooting", difficulty: "Intermediate",
    question: "A USB mouse stops working on a desktop computer. Which step is the quickest and most logical to try first?",
    options: ["Reinstall Windows", "Unplug it and try a different USB port, or test the mouse on another computer", "Replace the motherboard", "Run a full disk defragmentation"],
    answer: 1,
    explanation: "Start with simple, fast checks. Trying another port or computer tells you whether the problem is the mouse itself or the port. This is the 'isolate the problem' step of troubleshooting."
  },
  {
    id: "su10", category: "support", type: "mcq", difficulty: "Advanced",
    question: "What is an SLA (Service Level Agreement) in IT support?",
    options: ["A software licence for Windows", "An agreement defining expected service levels, such as response and resolution times", "A type of network cable", "A security certificate for websites"],
    answer: 1,
    explanation: "An SLA sets measurable commitments, for example: critical incidents answered within 15 minutes and resolved within 4 hours. Helpdesks prioritise tickets so these targets are met."
  },
  {
    id: "su11", category: "support", type: "mcq", difficulty: "Advanced",
    question: "In ITIL terms, what is the difference between an incident and a problem?",
    options: ["They mean exactly the same thing", "An incident is a single disruption to service; a problem is the underlying cause of one or more incidents", "A problem is always less serious than an incident", "Incidents relate to hardware; problems relate to software"],
    answer: 1,
    explanation: "Incident management restores service as quickly as possible (for example, rebooting a frozen server). Problem management investigates the root cause so the incidents stop happening again."
  },
  {
    id: "su12", category: "support", type: "tf", difficulty: "Intermediate",
    question: "A 'service request', such as asking for new software to be installed, is the same as an incident.",
    options: ["True", "False"],
    answer: 1,
    explanation: "An incident is an unplanned interruption or reduction in service quality. A service request is a planned, routine request (new account, software install, password reset) and is usually handled through a standard procedure."
  },
  {
    id: "su13", category: "support", type: "mcq", difficulty: "Intermediate",
    question: "A printer prints pages with faded or streaky text. What is the most likely cause?",
    options: ["The network is down", "Low toner or ink, or a dirty/worn drum or print head", "The printer driver is missing", "The paper size is set to A4"],
    answer: 1,
    explanation: "Faded or streaky output is a print quality issue usually caused by consumables: low toner or ink, a dirty print head (inkjet) or a worn drum (laser). If the driver were missing, the printer would not print at all."
  },
  {
    id: "su14", category: "support", type: "mcq", difficulty: "Beginner",
    question: "Which tool is commonly used by helpdesk staff to support users without visiting their desk?",
    options: ["Remote desktop or remote assistance software", "A label printer", "A spreadsheet of passwords", "A network cable tester only"],
    answer: 0,
    explanation: "Remote support tools (such as Windows Quick Assist or other remote desktop tools) let a technician view and control a user's screen with permission, which saves time and resolves many issues without travel."
  }
];

export const networking = [
  {
    id: "nw01", category: "networking", type: "mcq", difficulty: "Beginner",
    question: "What does DHCP do on a network?",
    options: ["Translates website names into IP addresses", "Automatically assigns IP addresses and network settings to devices", "Encrypts wireless traffic", "Blocks viruses from the internet"],
    answer: 1,
    explanation: "DHCP (Dynamic Host Configuration Protocol) gives each device an IP address, subnet mask, default gateway and DNS server address automatically, so they don't need to be configured by hand.",
    wrong: { 0: "That is the job of DNS." }
  },
  {
    id: "nw02", category: "networking", type: "mcq", difficulty: "Beginner",
    question: "What is the main function of DNS?",
    options: ["To assign IP addresses", "To translate domain names (like example.com) into IP addresses", "To connect two LANs together", "To store emails"],
    answer: 1,
    explanation: "DNS (Domain Name System) works like a phone book for the internet. Computers communicate using IP addresses, and DNS lets people use easy-to-remember names instead."
  },
  {
    id: "nw03", category: "networking", type: "mcq", difficulty: "Intermediate",
    question: "A Windows PC has the IP address 169.254.12.45. What does this usually indicate?",
    options: ["The PC is correctly connected to the internet", "The PC could not reach a DHCP server and assigned itself an APIPA address", "The PC is using a static public IP address", "The PC is connected to a VPN"],
    answer: 1,
    explanation: "Addresses in the 169.254.x.x range are APIPA (Automatic Private IP Addressing). Windows uses them when no DHCP server responds. The PC can only talk to other APIPA devices, so check the cable, Wi-Fi connection and DHCP server."
  },
  {
    id: "nw04", category: "networking", type: "mcq", difficulty: "Beginner",
    question: "Which command would you use in Windows to see a computer's IP address, subnet mask and default gateway?",
    options: ["ping", "ipconfig", "tracert", "chkdsk"],
    answer: 1,
    explanation: "ipconfig displays basic IP settings for each network adapter. 'ipconfig /all' shows more detail, including the DNS servers, DHCP server and MAC address.",
    wrong: { 0: "ping tests whether a host can be reached.", 2: "tracert shows the route packets take.", 3: "chkdsk checks a disk for file system errors." }
  },
  {
    id: "nw05", category: "networking", type: "mcq", difficulty: "Beginner",
    question: "What is the difference between a LAN and a WAN?",
    options: ["A LAN covers a large geographic area; a WAN covers a single building", "A LAN covers a small area like an office; a WAN connects networks over large distances", "They are the same thing", "A WAN only works wirelessly"],
    answer: 1,
    explanation: "A Local Area Network connects devices in a limited area such as an office floor or building. A Wide Area Network links multiple sites across cities or countries. The internet is the largest WAN."
  },
  {
    id: "nw06", category: "networking", type: "mcq", difficulty: "Intermediate",
    question: "Which device forwards traffic between different networks, for example between the office LAN and the internet?",
    options: ["Switch", "Router", "Hub", "Patch panel"],
    answer: 1,
    explanation: "A router connects different networks and decides the best path for traffic using IP addresses. A switch connects devices within the same network using MAC addresses.",
    wrong: { 0: "A switch connects devices on the same local network.", 2: "A hub is an old device that repeats traffic to all ports within one network.", 3: "A patch panel is a passive termination point for cables." }
  },
  {
    id: "nw07", category: "networking", type: "tf", difficulty: "Intermediate",
    question: "A network switch uses MAC addresses to send frames only to the port where the destination device is connected.",
    options: ["True", "False"],
    answer: 0,
    explanation: "A switch learns which MAC address is on which port and forwards traffic only where it needs to go. This is more efficient and more secure than a hub, which sends everything to every port."
  },
  {
    id: "nw08", category: "networking", type: "mcq", difficulty: "Intermediate",
    question: "Which of the following is a private IPv4 address that cannot be routed directly on the internet?",
    options: ["8.8.8.8", "192.168.1.20", "142.250.72.14", "1.1.1.1"],
    answer: 1,
    explanation: "The private IPv4 ranges are 10.0.0.0/8, 172.16.0.0 to 172.31.255.255, and 192.168.0.0/16. They are used inside organisations and homes, and NAT on the router translates them to a public address for internet access."
  },
  {
    id: "nw09", category: "networking", type: "mcq", difficulty: "Intermediate",
    question: "What does the 'ping' command test?",
    options: ["Whether a remote device is reachable and how long replies take", "The speed of the hard disk", "Which programs are using the network", "The strength of a Wi-Fi password"],
    answer: 0,
    explanation: "ping sends ICMP echo requests and reports replies and round-trip time. Note that some devices and firewalls block ping, so no reply does not always mean the device is down."
  },
  {
    id: "nw10", category: "networking", type: "troubleshooting", difficulty: "Advanced",
    question: "A user can ping 8.8.8.8 successfully but cannot open any website by name. What is the most likely cause?",
    options: ["The network cable is unplugged", "A DNS problem", "The monitor is faulty", "The DHCP lease has the wrong subnet mask for the printer"],
    answer: 1,
    explanation: "Reaching an internet IP address proves the connection and routing work. If names cannot be resolved, DNS is failing. Check the DNS server settings with 'ipconfig /all', try 'nslookup', and flush the cache with 'ipconfig /flushdns'.",
    wrong: { 0: "If the cable were unplugged, ping to 8.8.8.8 would also fail." }
  },
  {
    id: "nw11", category: "networking", type: "mcq", difficulty: "Intermediate",
    question: "What is the purpose of the default gateway setting on a computer?",
    options: ["It is the address of the DNS server", "It is the router address the computer sends traffic to when the destination is on another network", "It is the computer's own MAC address", "It is the Wi-Fi password"],
    answer: 1,
    explanation: "When a destination is outside the local subnet, the computer sends the traffic to the default gateway (usually the router), which forwards it onward. A wrong or missing gateway means the PC can reach local devices but not the internet."
  },
  {
    id: "nw12", category: "networking", type: "mcq", difficulty: "Advanced",
    question: "Which command shows each router 'hop' between your computer and a destination, helping locate where a connection fails?",
    options: ["ipconfig /release", "tracert", "netstat", "hostname"],
    answer: 1,
    explanation: "tracert (traceroute) lists each hop along the path with response times. If the trace stops at a certain hop, the problem is likely at or after that point.",
    wrong: { 2: "netstat lists active connections and listening ports, not the path." }
  },
  {
    id: "nw13", category: "networking", type: "troubleshooting", difficulty: "Intermediate",
    question: "Several users say Wi-Fi is very slow in one corner of the office but fine elsewhere. What is the most likely cause?",
    options: ["Their user accounts are locked", "Weak signal or interference in that area, for example distance from the access point or walls", "The DNS server is down", "The printer driver is outdated"],
    answer: 1,
    explanation: "When the problem is limited to one physical location, the cause is usually signal strength or interference. Solutions include repositioning or adding an access point, or changing the Wi-Fi channel.",
    wrong: { 2: "A DNS failure would affect everyone, not one corner of the office." }
  },
  {
    id: "nw14", category: "networking", type: "mcq", difficulty: "Advanced",
    question: "A computer has IP address 192.168.10.25 with subnet mask 255.255.255.0. Which address is on the same subnet?",
    options: ["192.168.11.25", "192.168.10.200", "192.169.10.25", "10.168.10.25"],
    answer: 1,
    explanation: "With mask 255.255.255.0 (/24), the first three octets identify the network. 192.168.10.200 shares '192.168.10', so it is on the same subnet. The other options differ in the first three octets."
  },
  {
    id: "nw15", category: "networking", type: "mcq", difficulty: "Intermediate",
    question: "Which Wi-Fi security standard is the most secure of the following?",
    options: ["WEP", "WPA", "WPA2", "WPA3"],
    answer: 3,
    explanation: "WPA3 is the newest standard and offers stronger protection against password-guessing attacks. WEP is broken and should never be used; WPA is outdated. WPA2 with AES is still acceptable where WPA3 is not supported."
  }
];

export const os = [
  {
    id: "os01", category: "os", type: "mcq", difficulty: "Beginner",
    question: "Which keyboard shortcut opens Task Manager directly in Windows?",
    options: ["Ctrl + Shift + Esc", "Ctrl + C", "Windows + D", "Alt + F4"],
    answer: 0,
    explanation: "Ctrl + Shift + Esc opens Task Manager straight away. Ctrl + Alt + Del also gives access to it through a menu.",
    wrong: { 1: "Ctrl + C copies.", 2: "Windows + D shows the desktop.", 3: "Alt + F4 closes the active window." }
  },
  {
    id: "os02", category: "os", type: "mcq", difficulty: "Beginner",
    question: "In Task Manager, how can you close a program that is 'Not responding'?",
    options: ["Select it and click 'End task'", "Delete it from the Start menu", "Rename its shortcut", "Change the desktop wallpaper"],
    answer: 0,
    explanation: "'End task' forcibly closes the selected application. Warn the user that any unsaved work in that program may be lost."
  },
  {
    id: "os03", category: "os", type: "mcq", difficulty: "Intermediate",
    question: "What is the main difference between a Standard user and an Administrator account in Windows?",
    options: ["Standard users cannot log in", "Administrators can install software and change system-wide settings; Standard users cannot without admin approval", "Standard users have faster computers", "There is no difference"],
    answer: 1,
    explanation: "Giving users Standard accounts follows the principle of least privilege. It reduces the risk of malware or mistakes changing system settings or installing unapproved software."
  },
  {
    id: "os04", category: "os", type: "tf", difficulty: "Beginner",
    question: "Files deleted from a USB flash drive in Windows are normally sent to the Recycle Bin.",
    options: ["True", "False"],
    answer: 1,
    explanation: "Files deleted from most removable drives and network shares are deleted permanently and do not go to the Recycle Bin. This is worth warning users about."
  },
  {
    id: "os05", category: "os", type: "mcq", difficulty: "Intermediate",
    question: "Which Windows tool lets you see and update device drivers?",
    options: ["Device Manager", "Notepad", "Paint", "Character Map"],
    answer: 0,
    explanation: "Device Manager lists all hardware. A yellow warning icon shows a device with a problem. From there you can update, roll back, disable or uninstall drivers."
  },
  {
    id: "os06", category: "os", type: "mcq", difficulty: "Intermediate",
    question: "A user's PC became unstable right after a driver update. Which Device Manager option is the quickest way to undo it?",
    options: ["Scan for hardware changes", "Roll Back Driver", "Disable device permanently", "Format the C: drive"],
    answer: 1,
    explanation: "'Roll Back Driver' (in the device's Properties, Driver tab) restores the previously installed driver. It is the fastest fix when a new driver causes problems."
  },
  {
    id: "os07", category: "os", type: "mcq", difficulty: "Intermediate",
    question: "Which NTFS permission allows a user to open and view files but not change them?",
    options: ["Full control", "Modify", "Read", "Write"],
    answer: 2,
    explanation: "Read lets users view files and their properties. Write and Modify allow changes, and Full control also allows changing permissions and taking ownership."
  },
  {
    id: "os08", category: "os", type: "mcq", difficulty: "Advanced",
    question: "A Windows PC has corrupted system files causing random errors. Which command scans and repairs protected system files?",
    options: ["sfc /scannow", "ipconfig /renew", "ping -t", "cls"],
    answer: 0,
    explanation: "System File Checker (sfc /scannow), run from an elevated Command Prompt, checks Windows system files and replaces corrupted ones. If it cannot fix them, 'DISM /Online /Cleanup-Image /RestoreHealth' can repair the source image first."
  },
  {
    id: "os09", category: "os", type: "mcq", difficulty: "Beginner",
    question: "Where in Windows 11 do you check for and install system updates?",
    options: ["Settings > Windows Update", "Control Panel > Fonts", "File Explorer > Downloads", "Task Manager > Startup apps"],
    answer: 0,
    explanation: "Settings > Windows Update lets you check for updates, view update history, pause updates and see if a restart is pending."
  },
  {
    id: "os10", category: "os", type: "tf", difficulty: "Intermediate",
    question: "Keeping Windows updated is important mainly because updates often include security patches for known vulnerabilities.",
    options: ["True", "False"],
    answer: 0,
    explanation: "Attackers often exploit known vulnerabilities that already have patches available. Regular updates close these holes, and they also fix bugs and improve stability."
  },
  {
    id: "os11", category: "os", type: "mcq", difficulty: "Intermediate",
    question: "A computer takes a very long time to start. Where can you quickly disable unnecessary programs that launch at sign-in?",
    options: ["Task Manager > Startup apps", "Recycle Bin", "Disk Management", "Notepad"],
    answer: 0,
    explanation: "The Startup apps page in Task Manager (or Settings > Apps > Startup) lists programs that run at sign-in and shows their impact. Disabling unnecessary ones speeds up start-up."
  },
  {
    id: "os12", category: "os", type: "mcq", difficulty: "Advanced",
    question: "A user sees a 'Blue Screen' (stop error) repeatedly after installing new hardware. What is the best first step?",
    options: ["Ignore it, it will stop by itself", "Note the stop code, then remove the new hardware or roll back/update its driver", "Delete the user's profile", "Replace the keyboard"],
    answer: 1,
    explanation: "Stop errors after a hardware change usually come from the new device or its driver. The stop code (such as DRIVER_IRQL_NOT_LESS_OR_EQUAL) helps identify the cause. Safe Mode can be used if Windows will not start normally."
  },
  {
    id: "os13", category: "os", type: "mcq", difficulty: "Beginner",
    question: "Which file extension usually belongs to an executable program in Windows?",
    options: [".docx", ".exe", ".jpg", ".txt"],
    answer: 1,
    explanation: ".exe files run programs, which is why unexpected .exe attachments are dangerous. .docx is a Word document, .jpg an image and .txt a plain text file."
  },
  {
    id: "os14", category: "os", type: "mcq", difficulty: "Advanced",
    question: "What is Safe Mode in Windows used for?",
    options: ["Browsing the internet privately", "Starting Windows with a minimal set of drivers and services to troubleshoot problems", "Encrypting the hard drive", "Making automatic backups"],
    answer: 1,
    explanation: "Safe Mode loads only essential drivers and services. If a problem does not occur in Safe Mode, it is likely caused by a third-party driver, startup program or service, which narrows down the investigation."
  }
];
