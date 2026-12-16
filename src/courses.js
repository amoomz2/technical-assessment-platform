// FUNDAMENTALS COURSES: step-by-step learning units shown at the top of the Learning Path.
// Each unit: { key, title, goal, sections: [{ h, p: [paragraphs], list?: [items] }],
//              terms: [[term, meaning]], figure?, tip, check: [question ids], ar: Arabic summary }

export const COURSES = [
  {
    key: "net", title: "Networking Fundamentals",
    summary: "From what a network is to IP addressing, DNS, DHCP, Wi-Fi, VPN and connectivity troubleshooting.",
    units: [
      {
        key: "what", title: "What is a network?",
        goal: "Understand why networks exist, the main types, and how devices are arranged.",
        sections: [
          { h: "Why we network", p: ["A network is two or more devices connected so they can share information and resources: files, printers, internet access, email and business applications. In an office, almost every task you support depends on the network."] },
          { h: "Network types by size", list: ["LAN (Local Area Network): one office, floor or building. Fast and owned by the organisation.", "WLAN: a LAN that uses Wi-Fi.", "WAN (Wide Area Network): connects sites across cities or countries, usually through a service provider. The internet is the largest WAN.", "MAN: a network across a city, for example linking several government buildings."] },
          { h: "Clients and servers", p: ["Clients are the devices people use (PCs, laptops, phones). Servers provide services to them: a file server stores shared folders, a mail server handles email, a domain controller checks sign-ins, a DHCP server gives out addresses."] },
          { h: "Topologies", p: ["Topology is the layout of the connections. Today's offices use a star: every device connects to a central switch, so one broken cable affects only one device. Mesh designs (many paths) are used between core devices and sites for redundancy. Bus and ring are older designs you may see in exam questions."] }
        ],
        terms: [["LAN", "Network in one building or site"], ["WAN", "Network linking distant sites"], ["Client", "Device that uses a service"], ["Server", "Device that provides a service"], ["Topology", "How devices are connected (star, mesh, bus, ring)"]],
        figure: "topologies",
        tip: "When a user says 'the network is down', first find out what they mean: one website, one application, the whole internet, or every shared service. The answer tells you where to look.",
        check: ["nw05", "vi01", "vi02", "vi03", "ma07"],
        ar: "الشبكة هي جهازان أو أكثر متصلة لتبادل المعلومات والموارد مثل الملفات والطابعات والإنترنت. أنواعها حسب الحجم: LAN داخل مبنى أو مكتب، وWLAN شبكة محلية لاسلكية، وWAN تربط مواقع بعيدة (والإنترنت أكبر WAN). الأجهزة نوعان: Client يستخدم الخدمة مثل الكمبيوتر، وServer يقدم الخدمة مثل خادم الملفات أو البريد. الطوبولوجيا هي شكل التوصيل، والمكاتب اليوم تستخدم النجمة (Star) حيث يتصل كل جهاز بسويتش مركزي، فتعطل كابل واحد يؤثر على جهاز واحد فقط."
      },
      {
        key: "devices", title: "Network devices",
        goal: "Know what each device does and how traffic flows from a PC to the internet.",
        sections: [
          { h: "The path of a request", p: ["When a user opens a website, the request leaves the PC's network adapter (NIC), goes through a cable or Wi-Fi to a switch or access point, then to the router/firewall, then through the modem to the internet service provider."] },
          { h: "What each device does", list: ["NIC (network interface card): connects the device to the network. Each has a unique MAC address.", "Switch: connects devices inside the same network and sends data only to the right port using MAC addresses.", "Access point (AP): lets Wi-Fi devices join the wired network.", "Router: connects different networks and chooses the path using IP addresses. Your PC's 'default gateway' is the router.", "Firewall: allows or blocks traffic using security rules.", "Modem / ONT: converts the provider's line (DSL, cable, fibre) into Ethernet."] },
          { h: "All-in-one boxes", p: ["Home and small-office routers often combine modem, router, switch, Wi-Fi and firewall in one box. In larger organisations each role is a separate device, often in a rack in the telecom room."] }
        ],
        terms: [["MAC address", "Hardware address of a network adapter"], ["Switch", "Connects devices in one network (uses MAC)"], ["Router", "Connects networks (uses IP)"], ["Default gateway", "The router address a PC uses to leave its network"], ["PoE", "Power over Ethernet: power sent through the network cable"]],
        figure: "lan-basic",
        tip: "Think about what is shared. If one switch fails, everyone connected to it loses the network; if the router fails, local files may still work but the internet stops.",
        check: ["nw06", "nw07", "ma01", "vi04", "vi05"],
        ar: "مسار الطلب: من كرت الشبكة (NIC) في الكمبيوتر عبر كابل أو Wi-Fi إلى السويتش أو نقطة الوصول (Access point)، ثم إلى الراوتر والجدار الناري، ثم المودم إلى مزود الخدمة. السويتش يربط الأجهزة داخل نفس الشبكة باستخدام عناوين MAC. الراوتر يربط شبكات مختلفة باستخدام عناوين IP وهو «البوابة الافتراضية» للجهاز. الجدار الناري يسمح أو يحجب حسب القواعد، والمودم يحوّل خط المزود إلى Ethernet. في البيوت تكون هذه كلها غالبًا في جهاز واحد."
      },
      {
        key: "cables", title: "Cables and connectors",
        goal: "Recognise common cables and connectors and know where each is used.",
        sections: [
          { h: "Twisted-pair copper (Ethernet)", p: ["The normal office cable has 8 wires in 4 twisted pairs and RJ45 connectors. Twisting reduces interference. The category is printed on the jacket: Cat5e (1 Gbps), Cat6 (1 Gbps, 10 Gbps on short runs), Cat6A (10 Gbps to 100 m). Maximum length of a copper channel is 100 m (90 m permanent cable + 10 m of patch cords)."] },
          { h: "Wiring standards", p: ["T568A and T568B define the colour order. A straight-through cable has the same standard on both ends and connects a PC to a switch. A crossover (A on one end, B on the other) was used between similar devices; modern ports detect this automatically (Auto-MDI/MDI-X)."] },
          { h: "Fibre optic", p: ["Fibre carries light, so it is immune to electrical interference and covers long distances. Single-mode (small core, usually yellow) is for kilometres between buildings; multimode (larger core, usually aqua or orange) is for shorter links inside buildings and data centres. Common connectors are LC (small, latching) and SC (square, push-pull). Each link uses one strand to transmit and one to receive."] },
          { h: "Coaxial", p: ["A single central conductor with a braided shield, used for TV, satellite and some cable-internet links, with F-type connectors."] }
        ],
        terms: [["RJ45", "8-pin connector for Ethernet"], ["Cat6A", "Copper cable for 10 Gbps up to 100 m"], ["T568B", "A common Ethernet wiring colour order"], ["Single-mode", "Fibre for long distances"], ["Patch panel", "Rack panel where wall-outlet cables end"]],
        figure: "cable-sections",
        tip: "A 'network cable unplugged' message with a known-good laptop usually means a broken path: bad patch cord, wall outlet not patched to the switch, or a damaged cable.",
        check: ["vi08", "vi10", "vi12", "vi15", "vi17", "ma03"],
        ar: "كابل المكتب العادي نحاسي مجدول فيه 8 أسلاك في 4 أزواج وموصل RJ45، وفئته مطبوعة على الغلاف: Cat5e لـ 1 جيجابت، وCat6A لـ 10 جيجابت حتى 100 متر. أقصى طول للكابل النحاسي 100 متر. معيارا الألوان T568A وT568B؛ الكابل المستقيم له نفس المعيار في الطرفين ويوصل الكمبيوتر بالسويتش. الألياف الضوئية تنقل الضوء ولا تتأثر بالتداخل: Single-mode للمسافات الطويلة وMultimode داخل المباني، وموصلاتها LC وSC. الكابل المحوري (Coaxial) للتلفزيون والستلايت."
      },
      {
        key: "ip", title: "IP addressing",
        goal: "Read an IP configuration and tell whether two devices are on the same network.",
        sections: [
          { h: "The four settings every device needs", list: ["IP address: the device's address, e.g. 192.168.10.25.", "Subnet mask: which part of the address is the network, e.g. 255.255.255.0 (/24).", "Default gateway: the router, used to reach other networks.", "DNS server: translates names into IP addresses."] },
          { h: "Same network or not?", p: ["With mask 255.255.255.0 the first three numbers are the network. 192.168.10.25 and 192.168.10.200 are on the same network and talk directly. 192.168.20.5 is on a different network, so traffic must go through the gateway. The gateway itself must be inside the device's own network."] },
          { h: "Private and public addresses", p: ["Private ranges are used inside organisations and homes: 10.0.0.0/8, 172.16.0.0–172.31.255.255 and 192.168.0.0/16. They cannot be used on the internet directly; the router uses NAT to share one public address. 127.0.0.1 is the loopback address (the device itself), and 169.254.x.x (APIPA) means the device did not get an address from DHCP."] },
          { h: "IPv6 in one paragraph", p: ["IPv4 addresses are running out, so IPv6 uses much longer addresses written in hexadecimal, like 2001:db8::1. Most networks run both. For entry-level support, focus on IPv4."] }
        ],
        terms: [["Subnet mask", "Separates network part from host part"], ["/24", "Same as 255.255.255.0"], ["NAT", "Router shares one public address for many private ones"], ["Static IP", "Address set by hand (servers, printers)"], ["APIPA", "169.254.x.x: no DHCP reply"]],
        figure: "subnet-diagram",
        tip: "Printers and servers should have fixed addresses (static or DHCP reservation) outside the DHCP pool. Two devices with the same address cause an IP conflict and dropped connections.",
        check: ["nw08", "nw11", "nw14", "vi07", "cm02", "ls03"],
        ar: "كل جهاز يحتاج أربعة إعدادات: عنوان IP، وقناع الشبكة الفرعية (Subnet mask) الذي يحدد جزء الشبكة، والبوابة الافتراضية (الراوتر) للخروج لشبكات أخرى، وخادم DNS لترجمة الأسماء. مع القناع 255.255.255.0 تحدد الأرقام الثلاثة الأولى الشبكة، فالعنوانان 192.168.10.25 و192.168.10.200 في نفس الشبكة. العناوين الخاصة 10.x و172.16–31.x و192.168.x تُستخدم داخل المؤسسات، والراوتر يستخدم NAT للخروج للإنترنت. العنوان 127.0.0.1 هو الجهاز نفسه، و169.254.x.x يعني عدم الحصول على عنوان من DHCP. الطابعات والخوادم تحتاج عناوين ثابتة خارج نطاق DHCP لتجنب التعارض."
      },
      {
        key: "dhcp-dns", title: "DHCP and DNS",
        goal: "Explain how devices get their settings and how names are found, and spot failures of each.",
        sections: [
          { h: "DHCP: automatic settings", p: ["When a device joins the network it asks for settings. The DHCP server leases it an IP address, mask, gateway and DNS server from a pool (scope) for a set time. Without DHCP, every device would need manual configuration."], list: ["No DHCP reply → 169.254.x.x address → check cable/Wi-Fi, VLAN, then the DHCP server.", "Scope full (more devices than addresses) → late arrivals get 169.254 addresses.", "ipconfig /release then ipconfig /renew requests a new lease."] },
          { h: "DNS: names to addresses", p: ["People use names like intranet or example.com; devices need IP addresses. The DNS server answers 'what is the address of this name?'. In a domain, internal DNS servers (often the domain controllers) also help PCs find domain services, so a wrong DNS setting can break sign-in and file shares."], list: ["Ping by IP works but names fail → DNS problem.", "nslookup <name> tests which DNS server answers and what it returns.", "ipconfig /flushdns clears old cached answers after a DNS change."] }
        ],
        terms: [["Lease", "Time a DHCP address is assigned"], ["Scope", "Range of addresses DHCP can give"], ["Reservation", "DHCP always gives the same address to one device"], ["DNS record", "Entry linking a name to an address"], ["nslookup", "Command to test DNS"]],
        figure: "ipconfig-apipa",
        tip: "Read ipconfig /all first. It shows in seconds whether the problem is the address (DHCP), the gateway, or the DNS servers.",
        check: ["nw01", "nw02", "nw03", "nw10", "cm01", "cm03", "cm06", "ls08"],
        ar: "DHCP يعطي الجهاز تلقائيًا عنوان IP والقناع والبوابة وDNS من نطاق (Scope) لمدة محددة (Lease). إذا لم يرد DHCP يأخذ الجهاز عنوان 169.254.x.x، فافحص الكابل أو Wi-Fi ثم خادم DHCP، وإذا امتلأ النطاق لا يحصل المتأخرون على عناوين. الأمر ipconfig /release ثم /renew يطلب عنوانًا جديدًا. DNS يترجم الأسماء إلى عناوين؛ إذا نجح ping بالعنوان وفشل بالاسم فالمشكلة في DNS. استخدم nslookup للاختبار وipconfig /flushdns لمسح الذاكرة المؤقتة. ابدأ دائمًا بقراءة ipconfig /all."
      },
      {
        key: "models", title: "Layers, protocols and ports",
        goal: "Use a simple layer model to organise troubleshooting and know the common ports.",
        sections: [
          { h: "Why layers help", p: ["Network models split communication into layers. The OSI model has 7; the TCP/IP model groups them into 4. For support work, the key idea is to check from the bottom up: physical connection, then addressing, then the service."] },
          { h: "A practical view of the layers", list: ["Physical (layer 1): cables, Wi-Fi signal, link lights.", "Data link (layer 2): switches and MAC addresses.", "Network (layer 3): IP addresses and routers.", "Transport (layer 4): TCP (reliable, connection-based) and UDP (fast, no confirmation), with port numbers.", "Application (layers 5–7): the service itself, such as web, email or DNS."] },
          { h: "Common ports", p: ["A port number identifies the service on a device. Firewalls allow or block traffic by port."], list: ["HTTP 80, HTTPS 443", "DNS 53", "DHCP 67/68", "SMTP 25 (and 587 for sending from clients)", "RDP 3389", "SSH 22"] }
        ],
        terms: [["OSI model", "7-layer reference model"], ["TCP", "Reliable transport protocol"], ["UDP", "Fast transport without delivery confirmation"], ["Port", "Number that identifies a service"], ["Protocol", "Agreed rules for communication"]],
        tip: "When something 'cannot connect', ask which layer fails: no link light (1), no IP (3), IP works but the app is blocked (4, firewall port), or the service itself is down (7).",
        check: ["ma05", "cs06", "cs09"],
        ar: "نماذج الشبكات تقسم الاتصال إلى طبقات: OSI فيه 7 طبقات وTCP/IP فيه 4. الفكرة العملية أن تفحص من الأسفل للأعلى: الطبقة المادية (الكابل وإشارة Wi-Fi وأضواء الاتصال)، ثم طبقة الربط (السويتش وعناوين MAC)، ثم الشبكة (عناوين IP والراوتر)، ثم النقل (TCP الموثوق وUDP السريع مع أرقام المنافذ)، ثم التطبيق نفسه. المنافذ الشائعة: HTTP 80 وHTTPS 443 وDNS 53 وDHCP 67/68 وSMTP 25 وRDP 3389 وSSH 22. الجدار الناري يسمح أو يحجب حسب المنفذ."
      },
      {
        key: "wifi-vpn", title: "Wi-Fi and VPN",
        goal: "Support wireless users and remote workers.",
        sections: [
          { h: "Wi-Fi basics", list: ["SSID: the network name. Access points broadcast it.", "Bands: 2.4 GHz reaches further but is slower and busier; 5 GHz (and 6 GHz) is faster with shorter range.", "Security: WPA3 or WPA2 with AES. Never WEP. Organisations often use WPA2/3-Enterprise, where each user signs in with their own account.", "Problems in one area → signal strength, distance, walls, interference, channel. Problems for one device → its adapter, driver or saved settings ('Forget network')."] },
          { h: "VPN basics", p: ["A VPN creates an encrypted tunnel from a remote device to the organisation, so internal systems work as if the user were in the office and data is protected on untrusted networks."], list: ["VPN will not connect, internet works → account, MFA, client version, then the home router or network (test with a phone hotspot).", "VPN connected, internal names fail → DNS over the VPN.", "Slow VPN → home connection speed, Wi-Fi quality, or heavy downloads on the tunnel."] }
        ],
        terms: [["SSID", "Wi-Fi network name"], ["WPA3", "Current Wi-Fi security standard"], ["Band", "Frequency range: 2.4, 5 or 6 GHz"], ["VPN", "Encrypted tunnel to the organisation"], ["Hotspot", "Sharing a phone's mobile data over Wi-Fi"]],
        tip: "Ask remote users to test from a different network. If the VPN works over a phone hotspot, the problem is their home network, not their laptop or the VPN server.",
        check: ["nw13", "nw15", "vp01", "vp02", "vp03", "sc10", "ls10"],
        ar: "Wi-Fi: اسم الشبكة SSID، ونطاق 2.4 جيجاهيرتز أبعد مدى لكنه أبطأ، و5 جيجاهيرتز أسرع بمدى أقصر. استخدم WPA3 أو WPA2 مع AES ولا تستخدم WEP. مشكلة في منطقة واحدة تعني ضعف الإشارة أو التداخل، ومشكلة في جهاز واحد تعني كرت الشبكة أو التعريف أو الإعدادات المحفوظة. VPN ينشئ نفقًا مشفرًا للمؤسسة. إذا لم يتصل والإنترنت يعمل: افحص الحساب وMFA والبرنامج ثم راوتر البيت (جرّب Hotspot الهاتف). إذا اتصل وفشلت الأسماء الداخلية: المشكلة في DNS عبر VPN."
      },
      {
        key: "troubleshoot", title: "Troubleshooting connectivity",
        goal: "Use a fixed sequence of checks and commands to find where a connection fails.",
        sections: [
          { h: "Scope first", p: ["Is it one user, one area, or everyone? One user points to their device, cable or settings. Many users in one area point to a shared switch, access point or power. Everyone points to a core service (DHCP, DNS, internet link)."] },
          { h: "Inside-out checks", list: ["1. Link light / Wi-Fi connected? Run ipconfig /all.", "2. ping 127.0.0.1 (the device's own network software).", "3. ping the device's own IP.", "4. ping the default gateway.", "5. ping an external IP, e.g. 8.8.8.8.", "6. nslookup or ping a name, e.g. example.com.", "The first step that fails shows where the problem is."] },
          { h: "Useful commands", list: ["ipconfig /all, /release, /renew, /flushdns", "ping, tracert (path and where it stops)", "nslookup (DNS), arp -a (IP to MAC mapping)", "netsh wlan show interfaces (Wi-Fi signal and band)"] }
        ],
        terms: [["Scope", "How many users or places are affected"], ["Loopback", "127.0.0.1, the device itself"], ["Hop", "One router along a path"], ["tracert", "Shows each hop to a destination"], ["Broadcast storm", "Network flooded, often by a cable loop"]],
        figure: "ping-sequence",
        tip: "Write down the result of each step in the ticket. If you escalate, the network team can start where you stopped.",
        check: ["nw04", "nw09", "nw12", "or02", "ma02", "cm04", "dx05", "ls01", "ls04"],
        ar: "ابدأ بتحديد النطاق: مستخدم واحد يعني جهازه أو كابله أو إعداداته، وعدة مستخدمين في منطقة يعني سويتشًا أو نقطة وصول مشتركة، والجميع يعني خدمة أساسية مثل DHCP أو DNS أو خط الإنترنت. ثم افحص من الداخل للخارج: ضوء الاتصال وipconfig /all، ثم ping 127.0.0.1، ثم ping لعنوان الجهاز، ثم البوابة، ثم 8.8.8.8، ثم nslookup لاسم موقع. أول خطوة تفشل تحدد مكان المشكلة. أوامر مفيدة: tracert للمسار وarp -a وnetsh wlan show interfaces. سجّل نتيجة كل خطوة في التذكرة."
      }
    ]
  },
  {
    key: "sup", title: "Technical Support Fundamentals",
    summary: "The support role, troubleshooting method, hardware, Windows, printers, accounts, email, security and tickets.",
    units: [
      {
        key: "role", title: "The technical support role",
        goal: "Understand what a service desk does and how support is organised.",
        sections: [
          { h: "What support staff do", p: ["Technical support keeps people able to work. You receive requests by phone, email, portal or walk-up; record them; solve what you can; escalate what you cannot; and keep users informed until the issue is closed."] },
          { h: "Support tiers", list: ["Level 1 (service desk): first contact, common issues, password resets, basic troubleshooting, logging and routing tickets.", "Level 2: deeper technical issues, desk-side support, specialised applications.", "Level 3: experts and engineers (network, servers, security) and vendors.", "Escalate with full notes so the next level does not repeat your work."] },
          { h: "Incidents, requests, problems, changes", list: ["Incident: something is broken or degraded. Goal: restore service quickly.", "Service request: routine planned request (new account, software, access).", "Problem: the root cause of one or more incidents.", "Change: a planned modification that needs approval and a rollback plan."] }
        ],
        terms: [["Service desk", "Single point of contact for IT help"], ["Escalation", "Passing an issue to a higher level or specialist"], ["Incident", "Unplanned interruption"], ["Service request", "Routine planned request"], ["ITIL", "Common framework for IT service management"]],
        tip: "Your two main jobs are fixing and communicating. A user who is kept informed is usually patient even when the fix takes time.",
        check: ["su01", "su05", "su11", "su12", "tk01"],
        ar: "الدعم الفني يحافظ على قدرة الموظفين على العمل: تستقبل الطلبات بالهاتف أو البريد أو البوابة، وتسجلها، وتحل ما تستطيع، وتصعّد ما لا تستطيع، وتبقي المستخدم على اطلاع حتى الإغلاق. المستوى الأول: أول اتصال والمشاكل الشائعة وإعادة تعيين كلمات المرور. المستوى الثاني: مشاكل أعمق ودعم ميداني. المستوى الثالث: الخبراء والمهندسون والموردون. أنواع البلاغات: Incident عطل، وService request طلب روتيني، وProblem السبب الجذري، وChange تغيير مخطط يحتاج موافقة. صعّد دائمًا مع ملاحظات كاملة."
      },
      {
        key: "method", title: "The troubleshooting method",
        goal: "Follow a structured process instead of guessing.",
        sections: [
          { h: "Six steps", list: ["1. Identify the problem: ask questions, reproduce it, find what changed, check the scope.", "2. Establish a theory of the probable cause, starting with simple causes.", "3. Test the theory. If wrong, form another or escalate.", "4. Plan and implement the fix (with approval and backups if needed).", "5. Verify full functionality with the user and prevent recurrence.", "6. Document the cause, fix and outcome."] },
          { h: "Good questions to ask", list: ["What exactly are you trying to do, and what happens?", "Is there an error message? (ask for a screenshot)", "When did it start? Did anything change?", "Does it happen every time? Is anyone else affected?"] },
          { h: "Find the cause before fixing", p: ["Random fixes (reinstalling, restarting servers, replacing parts) waste time, can cause new problems, and leave the real cause in place. Change one thing at a time so you know what fixed it."] }
        ],
        terms: [["Reproduce", "Make the problem happen again to observe it"], ["Root cause", "The real underlying reason"], ["Isolate", "Narrow down which part is at fault"], ["Workaround", "Temporary way to keep working"], ["Verify", "Confirm the fix works for the user"]],
        tip: "Simple and common first: power, cables, restart, the user's account, recent changes. Most tickets are solved at this stage.",
        check: ["su02", "or01", "dx01", "dx02", "dx03", "dx04", "su09"],
        ar: "اتبع ست خطوات بدل التخمين: 1) حدد المشكلة بالأسئلة وتكرارها ومعرفة ما تغيّر ومن المتأثر، 2) ضع فرضية للسبب وابدأ بالبسيط، 3) اختبر الفرضية وإن كانت خاطئة ضع غيرها أو صعّد، 4) خطط ونفّذ الحل، 5) تحقق مع المستخدم أن كل شيء يعمل، 6) وثّق السبب والحل. أسئلة جيدة: ماذا تحاول أن تفعل وماذا يحدث؟ هل توجد رسالة خطأ؟ متى بدأت وهل تغيّر شيء؟ هل غيرك متأثر؟ حدد السبب قبل الحل وغيّر شيئًا واحدًا في كل مرة."
      },
      {
        key: "hardware", title: "Hardware and common faults",
        goal: "Match symptoms to likely hardware causes.",
        sections: [
          { h: "Main components", list: ["CPU: processes instructions.", "RAM: working memory, cleared at power-off. Too little → slowness with many apps.", "Storage: SSD (fast, no moving parts) or HDD (cheaper, mechanical).", "Motherboard: connects everything. PSU: supplies power. GPU: produces the display.", "Firmware (BIOS/UEFI): starts the computer and runs POST checks."] },
          { h: "Symptom → likely cause", list: ["No lights, no fans → power cable, socket, PSU switch, PSU.", "Fans spin, beeps, no picture → POST error: RAM or graphics.", "'No signal' on monitor → video cable, input source, monitor.", "Very slow, disk at 100% → failing HDD, low space, malware, updates.", "Random shutdowns → overheating (dust, fans) or power.", "Clicking noise from a drive → back up immediately and replace it."] },
          { h: "Safety", p: ["Shut down and unplug before opening a computer, use an antistatic strap, and follow the organisation's rules for hardware replacement and data disposal."] }
        ],
        terms: [["POST", "Power-On Self-Test at start-up"], ["PSU", "Power supply unit"], ["SSD", "Solid-state drive"], ["Peripheral", "External device such as mouse, keyboard, monitor"], ["ESD", "Electrostatic discharge that can damage parts"]],
        tip: "Swap with a known-good part (cable, mouse, monitor) to isolate the fault quickly.",
        check: ["cf01", "cf05", "cf07", "cf11", "cf12", "sc14"],
        ar: "المكونات: المعالج CPU ينفذ التعليمات، وRAM ذاكرة العمل وتُمسح عند الإطفاء، والتخزين SSD سريع أو HDD أرخص، واللوحة الأم تربط الكل، وPSU يغذي الكهرباء، وكرت الشاشة يعرض الصورة، وBIOS/UEFI يشغّل الجهاز ويجري فحص POST. الأعراض: لا أضواء ولا مراوح = الكهرباء؛ صفارات بلا صورة = RAM أو كرت الشاشة؛ No signal = كابل الشاشة أو المدخل؛ بطء والقرص 100% = قرص متعب أو مساحة قليلة؛ إطفاء عشوائي = حرارة. للسلامة: أطفئ وافصل الكهرباء قبل فتح الجهاز. التجربة بقطعة سليمة تعزل العطل بسرعة."
      },
      {
        key: "windows", title: "Windows support essentials",
        goal: "Use the built-in Windows tools that solve most desktop issues.",
        sections: [
          { h: "Tools you will use every day", list: ["Task Manager (Ctrl + Shift + Esc): end frozen apps, see CPU/RAM/disk use, manage startup apps, restart Windows Explorer.", "Device Manager: driver problems (yellow icons), update or roll back drivers.", "Settings > Windows Update: updates and restart status.", "Event Viewer and Reliability Monitor: what happened and when.", "Control Panel / Settings > Apps: install, repair, uninstall."] },
          { h: "Repair options, from gentle to strong", list: ["Restart the app, then the computer.", "Win + Ctrl + Shift + B: restart the graphics driver for a frozen or black screen.", "Roll Back Driver after a bad driver update.", "sfc /scannow and DISM /RestoreHealth for corrupted system files.", "Safe Mode to start with minimal drivers and find the culprit.", "System Restore or reinstall/reimage as a last resort."] },
          { h: "Accounts and rights", p: ["Users should have Standard accounts; installing software and changing system settings needs admin approval. This principle of least privilege reduces malware and mistakes."] }
        ],
        terms: [["Driver", "Software that lets Windows use a device"], ["Safe Mode", "Minimal start-up for troubleshooting"], ["sfc", "System File Checker"], ["Startup apps", "Programs that run at sign-in"], ["Reimage", "Reinstall a standard system image"]],
        tip: "Before a forced shutdown, try the safer options: wait, Win + Ctrl + Shift + B, end the frozen app, then a normal restart.",
        check: ["os01", "os05", "os06", "os08", "os11", "os14", "gf01", "gf06", "gf09"],
        ar: "أدوات يومية: Task Manager (Ctrl + Shift + Esc) لإنهاء البرامج المتجمدة ومعرفة الاستهلاك وبرامج بدء التشغيل؛ Device Manager لمشاكل التعريفات؛ Windows Update للتحديثات؛ Event Viewer لمعرفة ما حدث. خيارات الإصلاح من الأخف للأشد: إعادة تشغيل البرنامج ثم الجهاز، Win + Ctrl + Shift + B لإعادة تشغيل تعريف الشاشة، Roll Back Driver، الأمر sfc /scannow، الوضع الآمن Safe Mode، ثم System Restore أو إعادة التثبيت. المستخدمون بحسابات Standard، وتثبيت البرامج يحتاج موافقة المسؤول (مبدأ أقل صلاحية)."
      },
      {
        key: "printers", title: "Printers and peripherals",
        goal: "Solve the most common printer, scanner and peripheral problems.",
        sections: [
          { h: "Printer checks in order", list: ["Is it the right printer? Users often print to the default one.", "Printer status: power, display errors, paper, toner, jams.", "Network: does it reply to ping? Has its IP changed?", "Queue: is a job stuck at the front? Cancel it; if needed restart the Print Spooler service.", "Driver: reinstall if every job fails or output is garbled."] },
          { h: "Print quality", list: ["Faded or streaky → low toner/ink, dirty drum or print head.", "Paper jams → switch off, remove paper gently along the paper path, check for torn pieces."] },
          { h: "Other peripherals", p: ["For a mouse, keyboard, webcam or headset: try another USB port, test on another PC, check Device Manager and the app's device settings (for example Teams > Settings > Devices) and privacy permissions for camera and microphone."] }
        ],
        terms: [["Print queue", "List of jobs waiting to print"], ["Print Spooler", "Windows service that manages printing"], ["Default printer", "Printer used unless another is chosen"], ["Drum", "Laser-printer part that transfers toner"], ["Reservation", "Fixed DHCP address for a printer"]],
        figure: "print-queue",
        tip: "If everyone cannot print, look at the printer, network and print server. If only one user cannot print, look at their PC.",
        check: ["su07", "su13", "sc03", "sc11", "or05", "ls05", "dx04", "of08"],
        ar: "فحص الطابعة بالترتيب: هل هي الطابعة الصحيحة؟ حالة الطابعة (كهرباء، رسائل، ورق، حبر، انحشار)؛ الشبكة (هل ترد على ping وهل تغير عنوانها؟)؛ قائمة الطباعة (مهمة عالقة؟ ألغها أو أعد تشغيل خدمة Print Spooler)؛ ثم التعريف. الطباعة الباهتة سببها الحبر أو الأسطوانة. للانحشار: أطفئ الطابعة وأخرج الورق بلطف. للماوس والكاميرا والسماعة: جرّب منفذًا آخر أو جهازًا آخر وافحص إعدادات الجهاز والخصوصية. إذا لم يطبع أحد فالمشكلة في الطابعة أو الخادم، وإذا كان مستخدمًا واحدًا فالمشكلة في جهازه."
      },
      {
        key: "accounts", title: "Accounts, Active Directory and permissions",
        goal: "Handle sign-in problems and access requests safely.",
        sections: [
          { h: "Active Directory in short", p: ["Active Directory stores users, computers and groups centrally. Domain controllers check passwords at sign-in and apply Group Policy. In Microsoft 365, Entra ID plays a similar role in the cloud."] },
          { h: "Common account tasks", list: ["Password reset: verify identity first, set a temporary password, require change at next sign-in.", "Locked account (too many wrong passwords): unlock after verifying identity; look for old passwords saved on phones or other PCs.", "Disabled account (switched off by an admin, e.g. leaver): do not re-enable without approval.", "New starter / leaver: follow the onboarding and offboarding procedures."] },
          { h: "Permissions", list: ["Give access to groups, not individual users, so access follows the job role.", "Share and NTFS permissions: over the network, the more restrictive one applies.", "New group membership often needs sign-out and sign-in.", "Access must be approved by the data owner or manager."] }
        ],
        terms: [["Domain controller", "Server that authenticates sign-ins"], ["Security group", "Users who get the same permissions"], ["OU", "Container to organise objects and apply policies"], ["Lockout", "Automatic block after failed attempts"], ["Least privilege", "Only the access needed for the job"]],
        tip: "Never ask for or write down a user's password, and never skip identity verification, even for senior staff.",
        check: ["ad01", "ad04", "ad05", "ad06", "ad07", "ad08", "sc04", "ls07", "ls09"],
        ar: "Active Directory يخزن المستخدمين والأجهزة والمجموعات مركزيًا، وDomain controller يتحقق من كلمة المرور عند الدخول ويطبق السياسات. مهام شائعة: إعادة تعيين كلمة المرور بعد التحقق من الهوية مع إلزام تغييرها؛ فتح الحساب المقفل بعد التحقق والبحث عن كلمة مرور قديمة محفوظة في الهاتف؛ الحساب المعطل لا يُعاد تفعيله دون موافقة. الصلاحيات تُعطى للمجموعات لا للأفراد، وعبر الشبكة تُطبق الصلاحية الأكثر تقييدًا بين Share وNTFS، والعضوية الجديدة تحتاج تسجيل خروج ودخول، والوصول يحتاج موافقة مالك البيانات. لا تطلب كلمة مرور المستخدم أبدًا."
      },
      {
        key: "email", title: "Email and Office support",
        goal: "Fix the everyday Outlook, Teams and Office issues users raise most.",
        sections: [
          { h: "Outlook and mail", list: ["Not receiving external mail → Junk folder, rules, quarantine, then message trace.", "Mailbox full → archive, empty Deleted Items, remove large attachments.", "Outlook disconnected → network and VPN, then Outlook profile or credentials.", "Use rules to file mail automatically, and BCC to hide recipients."] },
          { h: "Teams and meetings", list: ["Others cannot hear the user → mute button, selected microphone in Teams settings, Windows privacy settings, headset connection.", "Projector shows nothing → Win + P and choose Duplicate or Extend."] },
          { h: "Files and documents", list: ["Lost or overwritten content → Version history or Recycle Bin in OneDrive/SharePoint.", "Unsaved Word document after a crash → Document Recovery / Recover Unsaved Documents.", "Share one cloud file with a link instead of emailing copies."] }
        ],
        terms: [["Junk folder", "Where suspected spam is moved"], ["Message trace", "Admin tool to follow an email's path"], ["Archive", "Moving older mail out of the main mailbox"], ["Version history", "Earlier saved versions of a file"], ["Co-authoring", "Several people editing one file at once"]],
        tip: "When internal mail works but external does not, the mailbox is fine: look at filters and mail flow.",
        check: ["sc05", "of05", "of06", "of08", "of11", "of12", "gf08", "gw05"],
        ar: "البريد: لا تصل الرسائل الخارجية ← افحص Junk والقواعد والحجر ثم تتبع الرسالة (Message trace). الصندوق ممتلئ ← أرشف واحذف Deleted Items والمرفقات الكبيرة. Outlook غير متصل ← الشبكة وVPN ثم ملف التعريف. Teams: الآخرون لا يسمعون المستخدم ← زر كتم الصوت والميكروفون المختار وإعدادات الخصوصية. البروجكتر لا يعرض ← Win + P. الملفات: المحتوى المفقود ← Version history أو سلة المحذوفات، ومستند Word غير محفوظ ← Document Recovery. شارك رابط ملف سحابي واحد بدل إرسال نسخ."
      },
      {
        key: "security", title: "Security basics for support staff",
        goal: "Recognise threats and respond correctly when a user reports one.",
        sections: [
          { h: "Threats you will meet", list: ["Phishing: fake emails that steal passwords or deliver malware. Signs: urgency, mismatched sender, odd links, unexpected attachments.", "Vishing: the same trick by phone, often pretending to be IT.", "Malware and ransomware: unusual pop-ups, slowness, unknown processes, encrypted files.", "Unknown USB drives and unapproved software."] },
          { h: "How to respond", list: ["User reports a suspicious email but did not click → report it through the official process, then delete.", "User entered their password on a fake page → reset password, revoke sessions, check MFA, mailbox rules and sign-ins, inform security.", "Suspected infection → isolate from the network, scan, report, reimage if needed."] },
          { h: "Good habits to teach", list: ["Lock the screen (Win + L).", "Use MFA and strong passphrases.", "Never share passwords, even with IT.", "Keep systems updated and data backed up (3-2-1 rule)."] }
        ],
        terms: [["Phishing", "Fraudulent message to steal information"], ["MFA", "Second proof of identity besides the password"], ["Ransomware", "Malware that encrypts files for payment"], ["Social engineering", "Manipulating people rather than technology"], ["Isolate", "Disconnect a device to stop spread"]],
        tip: "Speed matters in security incidents. Contain first (reset, isolate), then investigate and educate.",
        check: ["cs02", "cs03", "cs04", "cs07", "cs11", "sc07", "sc09", "or04"],
        ar: "التهديدات: التصيّد (رسائل مزيفة لسرقة كلمات المرور، علاماتها الاستعجال والمرسل الغريب والروابط والمرفقات غير المتوقعة)، والتصيّد الصوتي بالهاتف، والبرمجيات الخبيثة والفدية، والفلاشات المجهولة. الاستجابة: رسالة مشبوهة لم يضغطها ← أبلغ ثم احذف؛ أدخل كلمة المرور في صفحة مزيفة ← أعد تعيينها وألغِ الجلسات وافحص MFA والقواعد وأبلغ الأمن؛ إصابة محتملة ← افصل الجهاز وافحصه وأبلغ. علّم المستخدمين: قفل الشاشة Win + L، واستخدام MFA، وعدم مشاركة كلمة المرور حتى مع IT. الاحتواء أولًا ثم التحقيق."
      },
      {
        key: "service", title: "Tickets, SLAs and customer service",
        goal: "Record work properly and communicate professionally.",
        sections: [
          { h: "Tickets", list: ["Log every request, even quick ones.", "Priority = impact × urgency. SLAs set response and resolution targets.", "Statuses: New → Assigned → In progress → Pending → Resolved → Closed.", "Write clear summaries and notes; the resolution must state cause and fix, not just 'Fixed'."] },
          { h: "Communicating with users", list: ["Greet clearly: 'IT Helpdesk, this is [name]. How can I help?'", "Listen actively, summarise, and confirm understanding.", "Use plain language and give one step at a time.", "Stay calm with upset users; acknowledge and focus on the solution.", "Give honest timeframes and updates; confirm the fix before closing."] },
          { h: "Professional conduct", list: ["Respect privacy and confidentiality on users' screens.", "Follow policy for software and access requests.", "Own your mistakes and report them.", "Help teammates when you have capacity."] }
        ],
        terms: [["SLA", "Agreed service targets"], ["Priority", "Order of handling based on impact and urgency"], ["Knowledge base", "Library of solutions and how-tos"], ["Active listening", "Full attention, summarising and confirming"], ["Follow-up", "Contacting the user to confirm or update"]],
        tip: "A good ticket lets anyone continue your work without calling the user again.",
        check: ["su03", "su04", "su08", "su10", "tk02", "tk03", "cu01", "cu02", "cu03", "cu11"],
        ar: "التذاكر: سجّل كل طلب حتى السريع منه. الأولوية = التأثير × الاستعجال، وSLA يحدد أوقات الاستجابة والحل. الحالات: New ثم Assigned ثم In progress ثم Pending ثم Resolved ثم Closed. اكتب ملخصًا واضحًا وملاحظة الحل بالسبب والإصلاح لا «تم الحل». التواصل: تحية واضحة، استماع فعّال وتلخيص، لغة بسيطة وخطوة واحدة في كل مرة، هدوء مع المستخدم الغاضب، وأوقات صادقة وتأكيد الحل قبل الإغلاق. المهنية: احترم الخصوصية، اتبع السياسات، اعترف بأخطائك، وساعد زملاءك."
      }
    ]
  }
];
