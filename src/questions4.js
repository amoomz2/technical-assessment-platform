// QUESTION BANK, part 4: screen freezes, graphics driver recovery and safe recovery before a hard reboot.

export const freezeRecovery = [
  {
    id: "gf01", category: "os", type: "mcq", difficulty: "Intermediate",
    question: "In Windows, what does the keyboard shortcut Win + Ctrl + Shift + B do?",
    options: [
      "Restarts the graphics (display) driver without closing open programs",
      "Restarts the computer immediately",
      "Opens the BIOS/UEFI settings",
      "Turns on Bluetooth"
    ],
    answer: 0,
    explanation: "Win + Ctrl + Shift + B tells Windows to reset the graphics driver. The screen goes black for a moment, you may hear a short beep, and the display comes back. Open programs and unsaved work stay as they are, because only the graphics driver is restarted, not Windows or the applications.",
    wrong: { 1: "The computer does not restart; only the graphics driver is reset.", 2: "BIOS/UEFI settings are opened during start-up, usually with a key such as F2, F10 or Del, or from Windows advanced start-up options.", 3: "Bluetooth is turned on from Quick Settings or Settings > Bluetooth & devices." }
  },
  {
    id: "gf02", category: "scenarios", type: "scenario", difficulty: "Intermediate",
    question: "During a presentation, an employee is running a heavy video-editing program when the screen suddenly turns black and the picture freezes. The computer's fans are still running and the keyboard lights still respond. The employee is about to hold down the power button. What should you advise first?",
    options: [
      "Hold the power button for 10 seconds to force the computer off",
      "Unplug the projector cable and plug it in again repeatedly",
      "Press Win + Ctrl + Shift + B to restart the graphics driver, then wait a few seconds for the display to return",
      "Reinstall Windows"
    ],
    answer: 2,
    explanation: "A black or frozen screen while the system is still running is often a temporary problem with the graphics processor (GPU) or its driver, not a full system crash. Restarting the graphics driver with Win + Ctrl + Shift + B usually brings the display back with all programs still open. A forced shutdown should be the last resort, because it loses unsaved work and can damage files.",
    wrong: { 0: "A hard reboot loses unsaved work and, if it happens often, can corrupt files. Try the safer steps first.", 3: "Reinstalling Windows is far too drastic for a display that has stopped responding." },
    procedure: [
      "Wait 5 to 10 seconds: Windows may recover the display by itself.",
      "Press Win + Ctrl + Shift + B and wait for the screen to flicker back.",
      "If the display returns, save work immediately.",
      "If a single program is frozen, press Ctrl + Shift + Esc and end that program in Task Manager.",
      "Use a forced shutdown only if nothing responds at all.",
      "Afterwards, check for an updated graphics driver and record the incident."
    ]
  },
  {
    id: "gf03", category: "os", type: "tf", difficulty: "Beginner",
    question: "Forcing a computer off by holding the power button can cause loss of unsaved work and, over time, damage to files and the operating system.",
    options: ["True", "False"],
    answer: 0,
    explanation: "A hard shutdown cuts power while Windows may be writing data to disk. Unsaved documents are lost, and files being written can be left incomplete or corrupted. It should be used only when the system is completely unresponsive and safer options have failed."
  },
  {
    id: "gf04", category: "os", type: "mcq", difficulty: "Intermediate",
    question: "A user presses Win + Ctrl + Shift + B. What should they expect to happen?",
    options: [
      "The screen briefly goes black, a short beep may sound, and the display returns with all programs still open",
      "All open programs close and the user is signed out",
      "Windows starts an update",
      "The computer goes into sleep mode"
    ],
    answer: 0,
    explanation: "The shortcut only resets the graphics driver. A short flicker (and often a beep) confirms that Windows received the command. Applications keep running, so it is a safe first step when the display freezes. It is also harmless to try when the screen is working normally."
  },
  {
    id: "gf05", category: "scenarios", type: "troubleshooting", difficulty: "Advanced",
    question: "A user's screen is frozen. You press Win + Ctrl + Shift + B and nothing happens. Ctrl + Alt + Del does not respond, the mouse pointer does not move, and pressing Caps Lock does not turn its keyboard light on or off. What does this most likely mean, and what is the appropriate action?",
    options: [
      "Only the graphics driver has failed; keep pressing the shortcut until it works",
      "The whole operating system has stopped responding (a full system hang). A forced shutdown is now justified; after restarting, check Event Viewer and Reliability Monitor and update drivers to find the cause",
      "The keyboard is faulty and should be replaced first",
      "The monitor is turned off"
    ],
    answer: 1,
    explanation: "When Windows does not respond to any input (not even Ctrl + Alt + Del), it is usually a full system hang rather than a graphics problem. The Caps Lock light is a useful check: on most keyboards it toggles only when the operating system processes the key, so if it does not change, Windows is not responding. At this point a hard reboot is the only option. Afterwards, find the root cause (driver, overheating, hardware fault) so it does not happen again.",
    procedure: [
      "Try Win + Ctrl + Shift + B, then Ctrl + Alt + Del.",
      "Check whether the Caps Lock or Num Lock light toggles.",
      "If nothing responds, hold the power button to force a shutdown.",
      "After restarting, review Event Viewer (System log) and Reliability Monitor.",
      "Update or reinstall the graphics and chipset drivers, and check temperatures.",
      "Document the incident in the ticket."
    ]
  },
  {
    id: "gf06", category: "support", type: "order", difficulty: "Intermediate",
    question: "A computer's screen freezes while the user is working. Arrange the recovery steps from the safest to the most drastic.",
    steps: [
      "Wait a few seconds to see if the system recovers by itself",
      "Press Win + Ctrl + Shift + B to restart the graphics driver",
      "Press Ctrl + Shift + Esc and end the program that is not responding",
      "Press Ctrl + Alt + Del and sign out or restart normally",
      "Hold the power button to force a shutdown (last resort)",
      "After restarting, check event logs and update drivers to find the cause"
    ],
    explanation: "Start with the steps that keep the most work and do the least harm. Restarting the graphics driver or closing a single program usually solves the problem without losing other work. A normal restart is safer than a forced shutdown, which should be used only when nothing else responds. Investigating afterwards prevents the problem from coming back."
  },
  {
    id: "gf07", category: "os", type: "match", difficulty: "Intermediate",
    question: "Match each Windows keyboard shortcut with what it does.",
    pairs: [
      ["Win + Ctrl + Shift + B", "Restarts the graphics driver"],
      ["Ctrl + Shift + Esc", "Opens Task Manager directly"],
      ["Win + P", "Chooses the display mode for a projector or second screen"],
      ["Win + L", "Locks the computer"],
      ["Win + Shift + S", "Takes a screenshot of part of the screen"],
      ["Win + V", "Opens clipboard history"]
    ],
    explanation: "These shortcuts save time in support work. Win + Ctrl + Shift + B fixes many frozen or black displays, Ctrl + Shift + Esc closes unresponsive programs, Win + P fixes projector problems, Win + L protects an unattended computer, Win + Shift + S captures an error message for a ticket, and Win + V shows recently copied items (when clipboard history is turned on)."
  },
  {
    id: "gf08", category: "scenarios", type: "scenario", difficulty: "Beginner",
    question: "A trainer connects a laptop to the meeting-room projector. The laptop screen works, but the projector shows 'No signal'. The cable is firmly connected and the projector is on the correct input. Which quick step should you try first?",
    options: [
      "Press Win + P and choose Duplicate or Extend",
      "Press Win + Ctrl + Shift + B repeatedly until the projector works",
      "Restart the projector's power at the wall several times",
      "Reinstall the graphics driver"
    ],
    answer: 0,
    explanation: "When the laptop display works but the projector shows nothing, Windows is often set to 'PC screen only'. Win + P opens the projection options so you can choose Duplicate (same image on both) or Extend. If that does not help, then try reconnecting the cable or restarting the graphics driver.",
    wrong: { 1: "Restarting the graphics driver can help if the image is frozen, but the most likely cause here is the projection mode.", 3: "Reinstalling a driver is unnecessary before checking the display mode." }
  },
  {
    id: "gf09", category: "os", type: "scenario", difficulty: "Intermediate",
    question: "The taskbar and Start menu stop responding and desktop icons do not open, but programs that are already open, such as Word, still work normally. What is the best way to fix this without restarting the computer?",
    options: [
      "Hold the power button to force a restart",
      "Open Task Manager (Ctrl + Shift + Esc), select Windows Explorer and choose Restart",
      "Uninstall Microsoft Word",
      "Disconnect the network cable"
    ],
    answer: 1,
    explanation: "The taskbar, Start menu and desktop are provided by the Windows Explorer process (explorer.exe). Restarting it from Task Manager reloads these parts in a few seconds while other programs keep running and work is not lost.",
    wrong: { 0: "A forced restart is unnecessary and risks losing work, because Word and other programs are still working.", 2: "Word is working normally and is not the cause." }
  },
  {
    id: "gf10", category: "os", type: "mcq", difficulty: "Advanced",
    question: "A designer's PC often shows a black screen for a few seconds before recovering, and Event Viewer shows the message 'Display driver stopped responding and has successfully recovered'. What is the best long-term action?",
    options: [
      "Teach the user to hold the power button whenever it happens",
      "Ignore it because Windows recovers automatically",
      "Investigate the graphics system: install the latest approved graphics driver (or a clean reinstall), check GPU temperature and dust, and check whether a specific application causes it; escalate for hardware replacement if it continues",
      "Disable the antivirus"
    ],
    answer: 2,
    explanation: "This message comes from Windows' Timeout Detection and Recovery (TDR) feature: when the graphics card stops responding for about two seconds, Windows resets the driver automatically. An occasional event is harmless, but frequent events point to an outdated or faulty driver, overheating, insufficient power to the GPU or failing hardware. Win + Ctrl + Shift + B is a quick fix for a single freeze; repeated freezes need a root-cause fix.",
    procedure: [
      "Check Event Viewer and Reliability Monitor for how often it happens and when.",
      "Install the latest approved graphics driver, or uninstall and reinstall it cleanly.",
      "Check GPU temperature, fans and dust; make sure vents are not blocked.",
      "Test whether one application triggers it and update that application.",
      "If it continues, escalate for hardware diagnosis or GPU replacement."
    ]
  },
  {
    id: "gf11", category: "service", type: "scenario", difficulty: "Beginner",
    question: "After you fix a user's frozen screen with Win + Ctrl + Shift + B, the user asks what you did. What is the best response?",
    options: [
      "'It's a technical thing, you wouldn't understand.'",
      "'The display had stopped responding, so I restarted its driver. Your programs stayed open. If it happens again, press Windows + Ctrl + Shift + B, wait a few seconds, and call us if it does not come back.'",
      "Say nothing and close the ticket",
      "'Just hold the power button next time.'"
    ],
    answer: 1,
    explanation: "A short, plain-language explanation builds trust and teaches the user a safe self-help step, which can prevent future data loss and unnecessary calls. It also tells them when to contact the helpdesk. Advising a forced shutdown would teach a habit that risks losing work."
  }
];
