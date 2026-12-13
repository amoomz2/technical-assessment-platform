// QUESTION BANK, part 5: Active Directory, user accounts and permissions,
// and diagnosing the cause of a user's problem before fixing it.

export const accountsAD = [
  {
    id: "ad01", category: "os", type: "mcq", difficulty: "Beginner",
    question: "What is Active Directory (AD) in a Windows organisation?",
    options: [
      "A central directory service that stores user accounts, computers and groups, and controls sign-in and access across the network",
      "A folder on each PC that stores downloaded files",
      "A web browser made by Microsoft",
      "A backup program for email"
    ],
    answer: 0,
    explanation: "Active Directory Domain Services keeps one central list of users, computers and groups. When a user signs in to a domain-joined PC, a domain controller checks the password. Administrators use AD to reset passwords, unlock accounts, add users to groups and apply policies, instead of configuring each PC separately."
  },
  {
    id: "ad02", category: "os", type: "mcq", difficulty: "Beginner",
    question: "What is a domain controller?",
    options: [
      "A server that runs Active Directory and authenticates users when they sign in",
      "A network cable that connects two buildings",
      "The router that connects the office to the internet",
      "A program that controls the printer queue"
    ],
    answer: 0,
    explanation: "A domain controller (DC) is a server running Active Directory. It checks usernames and passwords, applies Group Policy and stores the directory. Organisations normally have at least two DCs so sign-in keeps working if one fails. Domain sign-in also depends on DNS, because PCs find domain controllers through DNS records."
  },
  {
    id: "ad03", category: "os", type: "match", difficulty: "Intermediate",
    question: "Match each Active Directory term with its meaning.",
    pairs: [
      ["User account", "Identity a person uses to sign in"],
      ["Security group", "Collection of users that is given permissions together"],
      ["Organizational Unit (OU)", "Container used to organise objects and apply policies"],
      ["Group Policy (GPO)", "Settings pushed centrally to users and computers"],
      ["Domain controller", "Server that authenticates sign-ins"]
    ],
    explanation: "Permissions are normally given to groups rather than individual users, so access follows the job role: adding a user to the 'HR' group gives them everything HR staff need. OUs group users and computers (for example by department) so different Group Policies can be applied to them."
  },
  {
    id: "ad04", category: "os", type: "scenario", difficulty: "Beginner",
    question: "A user calls: 'Windows says my account has been locked out.' She is sure she knows her password. What is the correct first action?",
    options: [
      "Delete her account and create a new one",
      "Verify her identity according to policy, check the account in Active Directory, unlock it, and ask whether she recently changed her password on another device",
      "Give her another employee's username",
      "Tell her to wait one week"
    ],
    answer: 1,
    explanation: "A lockout happens after too many failed sign-in attempts. After verifying identity, unlocking the account restores access. Asking about recent password changes matters, because an old password saved on a phone or another PC keeps retrying and causes repeated lockouts. If lockouts keep happening with no explanation, report it to security in case someone is guessing the password.",
    procedure: [
      "Verify the caller's identity using the approved method.",
      "Find the account in Active Directory Users and Computers (or the admin portal).",
      "Check whether it is locked, disabled or has an expired password.",
      "Unlock the account (and reset the password only if needed).",
      "Ask about other devices that might use an old password.",
      "Record the action in the ticket."
    ]
  },
  {
    id: "ad05", category: "os", type: "mcq", difficulty: "Intermediate",
    question: "What is the difference between a locked account and a disabled account in Active Directory?",
    options: [
      "There is no difference",
      "A locked account was blocked automatically after too many wrong passwords and can be unlocked; a disabled account was switched off deliberately by an administrator (for example, when an employee leaves) and should not be re-enabled without approval",
      "A disabled account only affects email",
      "A locked account is permanently deleted"
    ],
    answer: 1,
    explanation: "Lockout is a security reaction to failed attempts and is usually temporary. Disabling is an administrative decision, often part of the leaver process or a security investigation. A helpdesk technician can normally unlock an account after verifying identity, but re-enabling a disabled account needs authorisation."
  },
  {
    id: "ad06", category: "os", type: "mcq", difficulty: "Intermediate",
    question: "Why should permissions on shared folders be given to security groups rather than to individual users?",
    options: [
      "Because individual users cannot have permissions",
      "It is easier to manage and audit: access follows the role, so when someone joins, moves or leaves, you only change their group membership",
      "Groups make the network faster",
      "Groups do not need passwords"
    ],
    answer: 1,
    explanation: "If permissions are set user by user, folders end up with long, inconsistent lists that are hard to review and easy to forget when people change roles. With groups, a folder's permissions rarely change; you manage membership instead. This supports least privilege and makes access reviews simple."
  },
  {
    id: "ad07", category: "os", type: "mcq", difficulty: "Advanced",
    question: "A folder is shared on the network with Share permission 'Read' for Everyone. The NTFS permission gives the Finance group 'Modify'. What can a Finance user do when they open the folder over the network?",
    options: [
      "Modify files, because NTFS permissions always win",
      "Only read files, because when accessing over the network the more restrictive of the share and NTFS permissions applies",
      "Nothing, because the permissions conflict",
      "Full control"
    ],
    answer: 1,
    explanation: "Over the network, Windows checks both the share permissions and the NTFS permissions, and the user gets the more restrictive result. Share 'Read' limits everyone to read-only, even though NTFS would allow Modify. A common practice is to set share permissions broadly (for example, Authenticated Users: Change) and control access precisely with NTFS permissions."
  },
  {
    id: "ad08", category: "os", type: "tf", difficulty: "Intermediate",
    question: "After a user is added to a new security group, they may need to sign out and sign back in before the new access works.",
    options: ["True", "False"],
    answer: 0,
    explanation: "Group memberships are included in the user's sign-in token when they log on. A token created before the change does not include the new group, so access to the folder can still be denied until the user signs out and in again (or restarts)."
  },
  {
    id: "ad09", category: "security", type: "scenario", difficulty: "Intermediate",
    question: "HR informs IT that an employee left the organisation today. What should IT do with the employee's account?",
    options: [
      "Keep the account active in case the employee returns",
      "Give the password to the employee's replacement",
      "Follow the leaver procedure: disable the account promptly, reset its password, remove group memberships and remote access, and handle the mailbox and files as the manager approves",
      "Delete the account and all the data immediately without asking anyone"
    ],
    answer: 2,
    explanation: "Active accounts of former staff are a serious security risk. Disabling (rather than deleting immediately) blocks access while keeping the data available for the manager, audits or legal needs. Shared passwords break accountability; the replacement should get their own account with the right groups."
  },
  {
    id: "ad10", category: "os", type: "mcq", difficulty: "Intermediate",
    question: "A user's sign-in on a domain PC fails with 'The trust relationship between this workstation and the primary domain failed', while other users on other PCs sign in normally. What is the most likely cause?",
    options: [
      "The user's password is wrong",
      "The computer's own account in Active Directory no longer matches the PC (for example, after restoring an old image or a long time offline). The PC needs to be re-joined to the domain or its secure channel reset by an administrator",
      "The internet connection is down",
      "The keyboard language is set incorrectly"
    ],
    answer: 1,
    explanation: "Each domain-joined computer has its own account and password in AD. If they get out of sync, the domain stops trusting the PC and no domain user can sign in on it. The error names the workstation, not the user. The fix is to reset the computer's secure channel (for example with Test-ComputerSecureChannel -Repair) or remove and re-join the domain using an authorised account."
  }
];

export const diagnosis = [
  {
    id: "dx01", category: "support", type: "mcq", difficulty: "Beginner",
    question: "Why should a technician identify the cause of a problem before applying a solution?",
    options: [
      "Because tickets must be long",
      "Because fixing the wrong thing wastes time, can create new problems, and the issue will return if the real cause is not addressed",
      "Because users prefer waiting",
      "It is not necessary; trying random fixes is faster"
    ],
    answer: 1,
    explanation: "Random fixes (reinstalling, restarting servers, replacing parts) may hide symptoms, cause disruption or data loss, and leave the real cause in place. Gathering information and testing a theory first leads to the right fix the first time, and the knowledge can be documented for others."
  },
  {
    id: "dx02", category: "support", type: "mcq", difficulty: "Beginner",
    question: "A user says 'The system is not working.' Which question gives you the most useful information to start with?",
    options: [
      "'Have you tried turning it off and on?'",
      "'What exactly are you trying to do, what happens, and is there an error message?'",
      "'Why didn't you call earlier?'",
      "'Which antivirus do you use at home?'"
    ],
    answer: 1,
    explanation: "Vague reports need clarifying. Knowing the task, the exact symptom and any error message (ideally a screenshot) narrows the problem quickly. Good follow-up questions are: when did it start, did anything change, does it happen every time, and is anyone else affected?"
  },
  {
    id: "dx03", category: "support", type: "match", difficulty: "Intermediate",
    question: "Match each question you ask the user with what it helps you find out.",
    pairs: [
      ["Is anyone else affected?", "Whether the cause is local or shared (scope)"],
      ["What changed recently?", "A likely trigger such as an update, new software or a move"],
      ["Is there an error message?", "Exact wording to search or diagnose"],
      ["When did it start?", "Timing to match with logs and changes"],
      ["Can you show me the steps?", "Whether the problem can be reproduced"]
    ],
    explanation: "These questions turn a vague complaint into evidence. Scope tells you whether to look at one PC or shared infrastructure; recent changes are the most common cause; exact error text and timing let you check logs; reproducing the problem lets you test whether your fix works."
  },
  {
    id: "dx04", category: "support", type: "order", difficulty: "Intermediate",
    question: "A user reports that they cannot print. Arrange the diagnosis steps in a logical order, from gathering information to fixing.",
    steps: [
      "Ask what happens and whether there is an error message",
      "Check if other users can print to the same printer",
      "Check the printer itself: power, display, paper, toner and network connection",
      "Check the user's PC: correct printer selected and print queue status",
      "Identify the cause and apply the fix (for example, clear the stuck job)",
      "Test a print with the user and document the cause and fix"
    ],
    explanation: "Gather information, then determine scope: if others can print, the problem is on the user's PC; if no one can, it is the printer or print server. Checking from the physical device to the software narrows the cause before you change anything, and testing with the user confirms the fix."
  },
  {
    id: "dx05", category: "scenarios", type: "scenario", difficulty: "Intermediate",
    question: "A user reports that the internet is not working on her PC. Before you change anything, which check best tells you where the problem lies?",
    options: [
      "Reinstall the browser",
      "Check whether colleagues are affected, then on her PC check the link light and run ipconfig: no IP or a 169.254 address points to the connection or DHCP; a valid IP with failing names points to DNS",
      "Restart the main office router",
      "Replace her network card"
    ],
    answer: 1,
    explanation: "A few quick checks separate the possible causes: scope (one user or many), the physical link, IP configuration and name resolution. Each result points to a different fix. Restarting shared equipment or replacing hardware before diagnosis can disrupt others and may not solve anything."
  },
  {
    id: "dx06", category: "scenarios", type: "scenario", difficulty: "Advanced",
    question: "After a Windows update was installed overnight, five users in Accounts report that a finance application crashes when they open it. Users in other departments do not use this application. What is the best approach?",
    options: [
      "Reinstall Windows on all five PCs immediately",
      "Note the common factor (the update and the application), confirm on one PC whether the crash started after the update, check the application vendor's known issues, and escalate with evidence so the update can be rolled back or the application patched in a controlled way",
      "Tell the users to stop using the application",
      "Uninstall the update on every PC in the organisation without testing"
    ],
    answer: 1,
    explanation: "Several users with the same symptom after the same change strongly suggests the change is the cause. Confirming it on one machine and checking known issues gives evidence before acting. Controlled rollback or patching (through the proper change process) fixes all affected users without risking a wider outage."
  }
];
