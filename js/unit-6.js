window.CSE306_UNITS = window.CSE306_UNITS || {};

window.CSE306_UNITS[6] = {
  unitNumber: 6,
  title: "Unit VI: Application Layer & Wireless Networking",
  subtitle: "DNS & IANA addressing, Electronic Mail (SMTP, POP3, IMAP, MIME), FTP (Active/Passive & SFTP), Wireless LAN challenges, IEEE 802.11a/b/g/n, and Bluetooth Piconets/Scatternets.",
  ready: true,
  courseOutcome: "CO6 — Trace DNS queries, compare email and file-transfer protocols, contrast IEEE 802.11a/b/g/n standards, and explain Bluetooth Piconets, Scatternets, and protocol layers.",
  topics: [
    {
      id: "u6-dns",
      sectionLabel: "Application Services",
      title: "1. Domain Name System (DNS) & Role of IANA",
      importance: "High",
      coverage: "Partial",
      sources: "Application layer.pptx Slides 1–4, 11 + Added by AI (Hierarchy, Recursive/Iterative, DNS Records)",
      definition: "The Domain Name System (DNS) is a distributed, hierarchical naming database at the Application Layer (port 53) that translates human-readable domain names like www.google.com into numeric IPv4/IPv6 addresses, operating on top of root zones and address allocations governed globally by IANA.",
      steps: [
        "<strong>Application Layer &amp; Core Problem (<code>Application layer.pptx</code> Slides 1–4):</strong> The Application Layer sits closest to the user and powers end-user protocols (HTTP/HTTPS, SMTP, POP3, IMAP, FTP, DNS). Humans remember domain names like <code>www.google.com</code>, while routers forward packets strictly by IP address. When you type a URL, your OS <strong>DNS Resolver</strong> queries a DNS Server to retrieve the IP before the browser opens a TCP/HTTP connection.",
        "<strong>Role of IANA (<code>Application layer.pptx</code> Slide 11):</strong> The <strong>Internet Assigned Numbers Authority (IANA)</strong> maintains global uniqueness by coordinating three pillars:<br>1. <strong>IP Addresses:</strong> Allocates large IPv4/IPv6 blocks to the five Regional Internet Registries (RIRs, e.g., APNIC, ARIN, RIPE).<br>2. <strong>DNS Root &amp; TLDs:</strong> Oversees the DNS Root Zone and Top-Level Domain registry (<code>.com</code>, <code>.org</code>, <code>.edu</code>, country codes like <code>.in</code>).<br>3. <strong>Protocol Parameters &amp; Ports:</strong> Maintains well-known port numbers (<code>80</code> HTTP, <code>443</code> HTTPS, <code>53</code> DNS) and IP protocol numbers.",
        "<strong>Added by AI — Inverted Tree Hierarchy &amp; Caching:</strong> Instead of one overloaded database, DNS splits into levels read right-to-left: <strong>Root (<code>.</code>)</strong> (13 logical root server clusters labeled A–M worldwide) → <strong>Top-Level Domain (TLD)</strong> (<code>.com</code>) → <strong>Authoritative Name Server</strong> (<code>google.com</code>). Local ISP/campus resolvers cache answers for a duration called <strong>TTL (Time to Live)</strong> so repeat lookups finish locally in &lt;1 ms.",
        "<strong>Added by AI — Recursive vs. Iterative Resolution &amp; Resource Records:</strong><br>• <strong>Recursive Query:</strong> Stub resolver on your laptop asks its local Recursive Resolver 'Give me the final IP for <code>www.google.com</code>' and waits.<br>• <strong>Iterative Query:</strong> The Recursive Resolver walks down the tree itself: asks Root (gets <em>referral</em> to <code>.com</code> TLD) → asks TLD (gets <em>referral</em> to <code>google.com</code> NS) → asks Authoritative NS (gets final IP).<br>• <strong>Key DNS Record Types:</strong> <code>A</code> (Name → 32-bit IPv4), <code>AAAA</code> (Name → 128-bit IPv6), <code>CNAME</code> (alias to canonical domain name), <code>NS</code> (delegated authoritative nameserver), <code>MX</code> (mail server hostname for domain), <code>PTR</code> (reverse lookup IP → domain name)."
      ],
      aiExpansion: {
        label: "Added by AI — UDP Port 53 vs. TCP Port 53",
        html: "<p>DNS normally runs over <strong>UDP port 53</strong> for fast single-packet query/response lookups (up to 512 bytes classically, larger via EDNS0), and switches to <strong>TCP port 53</strong> when responses exceed UDP limits (truncated <code>TC=1</code> flag), during DNSSEC large keys, or for zone transfers between primary and secondary DNS servers.</p>"
      },
      diagrams: [
        {
          title: "DNS Recursive Client Request vs. Iterative Tree Lookup",
          caption: "Steps 1 & 8 (Client ↔ Local Resolver) are Recursive; Steps 2–7 (Resolver ↔ Root, TLD, Authoritative) are Iterative referrals.",
          svg: `<svg viewBox="0 0 760 250" role="img" aria-label="DNS recursive client query and iterative resolution across Root, TLD, and Authoritative servers">
  <rect x="0" y="0" width="760" height="250" rx="14" fill="var(--svg-bg)"/>

  <!-- Client Host -->
  <rect x="20" y="90" width="135" height="72" rx="10" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
  <text x="87" y="120" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">Client Browser</text>
  <text x="87" y="139" text-anchor="middle" font-size="10.5" fill="var(--svg-blue-stroke)">www.google.com?</text>

  <!-- Local Resolver -->
  <rect x="225" y="76" width="175" height="100" rx="12" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2"/>
  <text x="312" y="106" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">Local DNS Resolver</text>
  <text x="312" y="125" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">(ISP / Campus Cache)</text>
  <text x="312" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-teal-stroke)">Does iterative hops</text>
  <text x="312" y="162" text-anchor="middle" font-size="10" fill="var(--svg-muted)">&amp; caches via TTL</text>

  <!-- Root, TLD, Auth -->
  <rect x="520" y="20" width="215" height="54" rx="10" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
  <text x="627" y="43" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">1. Root DNS Server (.)</text>
  <text x="627" y="60" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Returns referral → .com TLD</text>

  <rect x="520" y="98" width="215" height="54" rx="10" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.8"/>
  <text x="627" y="121" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">2. .com TLD Server</text>
  <text x="627" y="138" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Returns referral → ns1.google.com</text>

  <rect x="520" y="176" width="215" height="54" rx="10" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.8"/>
  <text x="627" y="199" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">3. Authoritative NS</text>
  <text x="627" y="216" text-anchor="middle" font-size="10" fill="var(--svg-rose-stroke)">Returns A record: 142.250.x.x</text>

  <!-- Client <-> Resolver arrows -->
  <line x1="155" y1="112" x2="219" y2="112" stroke="var(--svg-blue-stroke)" stroke-width="2" marker-end="url(#u6-arr1b)"/>
  <text x="187" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-blue-stroke)">1. Recursive</text>
  <line x1="225" y1="142" x2="161" y2="142" stroke="var(--svg-teal-stroke)" stroke-width="2" marker-end="url(#u6-arr1t)"/>
  <text x="193" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-teal-stroke)">8. Final IP</text>

  <!-- Resolver <-> Servers -->
  <line x1="400" y1="96" x2="514" y2="47" stroke="var(--svg-amber-stroke)" stroke-width="1.8" marker-end="url(#u6-arr1)"/>
  <text x="458" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">2/3. Iterative</text>

  <line x1="400" y1="125" x2="514" y2="125" stroke="var(--svg-purple-stroke)" stroke-width="1.8" marker-end="url(#u6-arr1)"/>
  <text x="458" y="117" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">4/5. Iterative</text>

  <line x1="400" y1="154" x2="514" y2="203" stroke="var(--svg-rose-stroke)" stroke-width="1.8" marker-end="url(#u6-arr1)"/>
  <text x="458" y="192" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">6/7. Iterative</text>

  <defs>
    <marker id="u6-arr1" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-stroke)"/></marker>
    <marker id="u6-arr1b" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-blue-stroke)"/></marker>
    <marker id="u6-arr1t" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-teal-stroke)"/></marker>
  </defs>
</svg>`
        }
      ],
      example: "<p><strong>Smartphone Contacts App (`Application layer.pptx` S4):</strong> Rather than dialing 10-digit numbers from memory, you tap <em>'Mom'</em> and your phone immediately resolves that name to her saved phone number. DNS does the exact same lookup so typing <code>www.google.com</code> automatically locates Google's IP address.</p>",
      tables: [
        {
          title: "Essential DNS Resource Records & IANA Responsibilities",
          headers: ["Record Type", "Maps From → To", "Common Exam Example"],
          rows: [
            ["A", "Hostname → 32-bit IPv4", "www.example.com → 93.184.216.34"],
            ["AAAA", "Hostname → 128-bit IPv6", "www.example.com → 2606:2800:220:1::"],
            ["CNAME", "Alias Hostname → Canonical Name", "blog.example.com → example.github.io"],
            ["MX", "Domain → Mail Server Name (+ priority)", "gmail.com → alt1.gmail-smtp-in.l.google.com"],
            ["NS", "Zone → Authoritative Nameserver", "edu.in → ns1.ernet.in"],
            ["PTR", "IP Address (in-addr.arpa) → Hostname", "Reverse DNS verification for mail servers"]
          ]
        }
      ],
      keyPoints: [
        "DNS primarily uses UDP port 53 for queries and TCP port 53 for zone transfers / oversized responses.",
        "Recursive queries ask the resolver to return the final answer; Iterative queries return referrals to the next tier.",
        "A resolves IPv4, AAAA resolves IPv6, CNAME defines aliases, and MX points to mail servers.",
        "IANA manages global IP allocations via RIRs, the DNS Root Zone, and official port/protocol registries."
      ],
      examQuestions: [
        { q: "Distinguish between recursive and iterative DNS queries.", a: "In a recursive query, the client asks a DNS resolver to track down and return the final IP address (or error). In an iterative query, if a DNS server does not hold the answer locally, it returns the best referral (e.g., TLD or authoritative NS address) so the querying resolver contacts the next server itself." },
        { q: "State three functions performed by IANA.", a: "1) Coordinating global IPv4/IPv6 number pools via Regional Internet Registries (RIRs), 2) Overseeing the DNS Root Zone and top-level domain administration, and 3) Maintaining protocol numbers and well-known port assignments." }
      ]
    },
    {
      id: "u6-email",
      sectionLabel: "Application Services",
      title: "2. Electronic Mail: SMTP, POP3, IMAP & MIME",
      importance: "High",
      coverage: "Partial",
      sources: "Application layer.pptx Slides 5–7 + Added by AI (UA/MTA/MAA Architecture, MIME, Ports)",
      definition: "Internet electronic mail splits sending and reading into distinct protocols: SMTP pushes messages from senders to recipient mail servers, POP3 downloads mail for offline storage, IMAP synchronizes mailbox folders on the server across devices, and MIME encodes binary/non-ASCII attachments.",
      steps: [
        "<strong>Email Roles Covered in <code>Application layer.pptx</code> (Slides 5–7):</strong><br>• <strong>SMTP (Simple Mail Transfer Protocol):</strong> Used to <em>send / push</em> outgoing email from the user's client to their mail server and relay it across servers toward the recipient's domain.<br>• <strong>POP3 (Post Office Protocol v3):</strong> Downloads messages onto one local device and typically deletes them from the mail server afterward (single-device offline reading).<br>• <strong>IMAP (Internet Message Access Protocol):</strong> Leaves messages on the mail server and synchronizes read/unread flags, folders, and drafts in real time across phones, laptops, and tablets.",
        "<strong>Added by AI — Three-Component Architecture (UA + MTA + MAA):</strong><br>1. <strong>User Agent (UA):</strong> Email client app (Gmail web, Apple Mail, Outlook) used to compose and view messages.<br>2. <strong>Message Transfer Agent (MTA):</strong> Runs <strong>SMTP</strong> (port <code>25</code> server-to-server relay, port <code>587</code> authenticated client submission). SMTP is strictly a <strong>push</strong> protocol.<br>3. <strong>Message Access Agent (MAA):</strong> Because a recipient's laptop might be powered off when mail arrives, the destination mail server queues incoming messages in the recipient's mailbox until the recipient later runs a <strong>pull</strong> protocol (<strong>POP3</strong> on port <code>110/995</code> or <strong>IMAP</strong> on port <code>143/993</code>).",
        "<strong>Added by AI — MIME (Multipurpose Internet Mail Extensions):</strong> Classic SMTP handles only 7-bit ASCII plain text. To attach PDFs, photos, audio, or Unicode text (like the assignment PDF in PPT Slide 7), <strong>MIME</strong> adds content-type headers (<code>Content-Type: application/pdf</code>, <code>Content-Transfer-Encoding: base64</code>) that encode binary bytes safely into printable 7-bit ASCII characters before SMTP sends them."
      ],
      aiExpansion: {
        label: "Added by AI — Push vs. Pull Exam Key",
        html: "<p>Examiners love asking: <em>'Why can't SMTP alone deliver mail all the way into a smartphone?'</em> Because <strong>SMTP is a push protocol</strong> requiring an always-on listening daemon, whereas user devices sleep and change IPs—so an always-on Mail Server catches mail via SMTP and waits for the user to pull it using <strong>POP3</strong> or <strong>IMAP</strong>.</p>"
      },
      diagrams: [
        {
          title: "End-to-End Email Delivery Pipeline (UA → SMTP → Server → POP3/IMAP)",
          caption: "Sender pushes via SMTP + MIME through MTAs; Receiver pulls from its mailbox via IMAP (sync) or POP3 (download & remove).",
          svg: `<svg viewBox="0 0 760 220" role="img" aria-label="Email flow from Alice UA via SMTP to Alice Mail Server, Bob Mail Server, and Bob UA via IMAP or POP3">
  <rect x="0" y="0" width="760" height="220" rx="14" fill="var(--svg-bg)"/>

  <rect x="20" y="64" width="128" height="86" rx="10" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
  <text x="84" y="96" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">Sender UA</text>
  <text x="84" y="114" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Composes email</text>
  <text x="84" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-blue-stroke)">+ MIME Base64 PDF</text>

  <line x1="148" y1="107" x2="212" y2="107" stroke="var(--svg-blue-stroke)" stroke-width="2.2" marker-end="url(#u6-arr2b)"/>
  <text x="180" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-blue-stroke)">SMTP</text>
  <text x="180" y="100" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Push :587</text>

  <rect x="218" y="64" width="136" height="86" rx="10" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2"/>
  <text x="286" y="96" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">Sender MTA</text>
  <text x="286" y="115" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Outgoing queue</text>
  <text x="286" y="132" text-anchor="middle" font-size="10" fill="var(--svg-teal-stroke)">MX DNS lookup</text>

  <line x1="354" y1="107" x2="418" y2="107" stroke="var(--svg-amber-stroke)" stroke-width="2.2" marker-end="url(#u6-arr2a)"/>
  <text x="386" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber-stroke)">SMTP Relay</text>
  <text x="386" y="100" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Push :25</text>

  <rect x="424" y="64" width="136" height="86" rx="10" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2"/>
  <text x="492" y="96" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">Receiver Server</text>
  <text x="492" y="115" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">MTA stores in</text>
  <text x="492" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">User Mailbox</text>

  <line x1="560" y1="107" x2="618" y2="107" stroke="var(--svg-purple-stroke)" stroke-width="2.2" marker-end="url(#u6-arr2p)"/>
  <text x="589" y="86" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-purple-stroke)">POP3 /</text>
  <text x="589" y="99" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-purple-stroke)">IMAP Pull</text>

  <rect x="624" y="64" width="116" height="86" rx="10" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="2"/>
  <text x="682" y="96" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">Receiver UA</text>
  <text x="682" y="115" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Phone / Laptop</text>
  <text x="682" y="132" text-anchor="middle" font-size="10" fill="var(--svg-purple-stroke)">Reads &amp; syncs</text>

  <rect x="130" y="172" width="500" height="28" rx="7" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="380" y="190" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">All three (SMTP, POP3, IMAP) run over reliable TCP; MIME enables PDF/image attachments.</text>

  <defs>
    <marker id="u6-arr2b" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-blue-stroke)"/></marker>
    <marker id="u6-arr2a" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-amber-stroke)"/></marker>
    <marker id="u6-arr2p" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-purple-stroke)"/></marker>
  </defs>
</svg>`
        }
      ],
      example: "<p><strong>Sending an Assignment PDF via Gmail (<code>Application layer.pptx</code> S7):</strong> When you email your CSE306 PDF from Gmail, <strong>MIME</strong> encodes the binary PDF into ASCII text, <strong>SMTP</strong> pushes the message to your recipient's mail server, and when your professor checks mail on both a phone and an office PC using <strong>IMAP</strong>, opening it on the phone marks it read everywhere.</p>",
      tables: [
        {
          title: "Email Protocols Comparison (SMTP vs. POP3 vs. IMAP)",
          headers: ["Protocol", "Direction", "TCP Port (Plain / TLS)", "Server Storage Behavior", "Best For"],
          rows: [
            ["SMTP", "Push (Client→Server & Server→Server)", "25 / 587 / 465", "Relays onward until delivered to recipient server", "Sending all outgoing email"],
            ["POP3", "Pull (Server → Client)", "110 / 995", "Downloads mail locally & normally deletes from server", "Single device with limited server quota"],
            ["IMAP", "Pull + Sync (Server ↔ Client)", "143 / 993", "Retains folders & messages on server; syncs flags", "Multiple devices (phone + laptop + web)"]
          ]
        }
      ],
      keyPoints: [
        "SMTP (ports 25/587) pushes outgoing mail; POP3 (110) and IMAP (143) pull incoming mail.",
        "POP3 downloads & usually removes mail from the server; IMAP mirrors folders/state across multiple devices.",
        "MIME allows 7-bit ASCII SMTP to transport binary images, PDFs, audio, and UTF-8 text via Base64."
      ],
      examQuestions: [
        { q: "Compare POP3 and IMAP for retrieving emails.", a: "POP3 (port 110) downloads messages to a single local client and normally deletes them from the server, making multi-device access inconsistent. IMAP (port 143) stores mail and folder hierarchies on the server and synchronizes read/deleted state across phones, tablets, and PCs." },
        { q: "Why is MIME needed alongside SMTP?", a: "Basic SMTP was designed strictly for 7-bit ASCII text. MIME adds headers and encodings (such as Base64) so binary attachments (PDFs, images, executables) and non-English characters can safely pass through SMTP servers." }
      ]
    },
    {
      id: "u6-ftp",
      sectionLabel: "Application Services",
      title: "3. File Transfer Protocol (FTP): Dual Channels, Modes & SFTP",
      importance: "Medium",
      coverage: "Partial",
      sources: "Application layer.pptx Slides 8–10 + Added by AI (Port 21 Control vs Port 20 Data, Active vs Passive)",
      definition: "File Transfer Protocol (FTP) is a TCP-based client-server protocol for uploading and downloading files that uniquely opens two separate connections—a persistent Control channel (port 21) for commands and a separate Data channel (port 20 or ephemeral) for file bytes.",
      steps: [
        "<strong>Core Purpose &amp; Security Warning (<code>Application layer.pptx</code> Slides 8–10):</strong> FTP enables reliable bulk file upload (e.g., publishing HTML/CSS/JS pages to a web hosting server) and file download across operating systems. However, standard FTP transmits usernames, passwords, and file contents in <strong>unencrypted plain text</strong>—so modern systems replace it with <strong>SFTP</strong> (SSH File Transfer Protocol, encrypted over SSH port 22) or <strong>FTPS</strong> (FTP over TLS).",
        "<strong>Added by AI — Out-of-Band Dual TCP Connections (Ports 21 &amp; 20):</strong> Unlike HTTP (which sends requests and files down the same TCP socket), FTP sends commands <em>out-of-band</em>:<br>• <strong>Control Connection (Port 21):</strong> Opened at login and kept alive throughout the whole session; carries ASCII commands (<code>USER</code>, <code>PASS</code>, <code>LIST</code>, <code>RETR file</code>, <code>STOR file</code>, <code>QUIT</code>).<br>• <strong>Data Connection (Port 20 in Active Mode):</strong> Opened cleanly for each individual file transfer or directory listing, then closed when that transfer completes.",
        "<strong>Added by AI — Active Mode vs. Passive Mode (Firewall/NAT Crucial):</strong><br>• <strong>Active FTP:</strong> Client tells server its ephemeral port via <code>PORT</code> command; the <em>server</em> initiates the data connection back from <code>Server:20 → Client:P</code>. Client-side NAT/firewalls often block this unexpected incoming connection!<br>• <strong>Passive FTP (<code>PASV</code>):</strong> Client sends <code>PASV</code>; server replies with a listening port <code>Q</code>, and the <em>client</em> initiates BOTH the control connection (<code>→ 21</code>) and the data connection (<code>→ Q</code>), passing smoothly through client NAT/firewalls."
      ],
      aiExpansion: {
        label: "Added by AI — Transfer Modes (ASCII vs. Binary)",
        html: "<p>FTP offers <strong>ASCII mode</strong> (<code>TYPE A</code>, adjusts CR/LF line endings for text files across OSes) and <strong>Binary / Image mode</strong> (<code>TYPE I</code>, transfers raw byte-for-byte without alteration—mandatory for ZIPs, executables, images, and PDFs so bytes are not corrupted).</p>"
      },
      diagrams: [
        {
          title: "FTP Out-of-Band Control (Port 21) vs. Active & Passive Data Connections",
          caption: "Passive (PASV) mode avoids client-firewall blocks because the client initiates both TCP connections outward.",
          svg: `<svg viewBox="0 0 760 215" role="img" aria-label="FTP dual connection diagram showing Control connection on port 21 and Active vs Passive data connections">
  <rect x="0" y="0" width="760" height="215" rx="14" fill="var(--svg-bg)"/>

  <rect x="30" y="45" width="175" height="125" rx="12" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
  <text x="117" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">FTP Client</text>
  <text x="117" y="109" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Behind Home NAT /</text>
  <text x="117" y="125" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Campus Firewall</text>
  <text x="117" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-blue-stroke)">FileZilla / CLI</text>

  <rect x="555" y="45" width="175" height="125" rx="12" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2"/>
  <text x="642" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">FTP Server</text>
  <text x="642" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-teal-stroke)">Control: Port 21</text>
  <text x="642" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber-stroke)">Active Data: Port 20</text>
  <text x="642" y="150" text-anchor="middle" font-size="10" fill="var(--svg-muted)">PASV Data: Ephemeral Q</text>

  <!-- Control Connection -->
  <line x1="205" y1="68" x2="549" y2="68" stroke="var(--svg-blue-stroke)" stroke-width="2.5" marker-end="url(#u6-arr3b)"/>
  <text x="380" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-blue-stroke)">1. Persistent Control Channel (→ Port 21): USER, PASS, RETR, STOR</text>

  <!-- Active Data Connection -->
  <line x1="555" y1="112" x2="211" y2="112" stroke="var(--svg-rose-stroke)" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#u6-arr3r)"/>
  <text x="380" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-rose-stroke)">2a. Active Data (Server:20 → Client): often blocked by NAT/FW!</text>

  <!-- Passive Data Connection -->
  <line x1="205" y1="152" x2="549" y2="152" stroke="var(--svg-teal-stroke)" stroke-width="2.5" marker-end="url(#u6-arr3t)"/>
  <text x="380" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-teal-stroke)">2b. Passive PASV Data (Client → Server:Q): passes NAT cleanly</text>

  <defs>
    <marker id="u6-arr3b" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-blue-stroke)"/></marker>
    <marker id="u6-arr3t" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-teal-stroke)"/></marker>
    <marker id="u6-arr3r" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-rose-stroke)"/></marker>
  </defs>
</svg>`
        }
      ],
      example: "<p><strong>Publishing a Website (`Application layer.pptx` S9–10):</strong> You finish coding <code>index.html</code> and <code>style.css</code> locally and open an SFTP/FTP client to push files onto your hosting server. Because classic FTP exposes passwords in plaintext over public Wi-Fi, you pick <strong>SFTP (port 22)</strong> so both login credentials and web files travel inside an encrypted SSH tunnel.</p>",
      tables: [
        {
          title: "FTP vs. FTPS vs. SFTP",
          headers: ["Protocol", "Ports Used", "Encryption", "Architecture"],
          rows: [
            ["Plain FTP", "21 (Control) + 20 / PASV (Data)", "None (Cleartext)", "Dual TCP connection; out-of-band commands"],
            ["FTPS", "21/990 + Dynamic Data", "TLS / SSL certificates", "FTP wrapped inside TLS encryption"],
            ["SFTP", "22 (Single TCP socket)", "SSH encryption", "Single-channel encrypted SSH subsystem (firewall-friendly)"]
          ]
        }
      ],
      keyPoints: [
        "FTP uses out-of-band signaling: Control stays open on TCP port 21 while Data transfers use TCP port 20 (Active) or ephemeral ports (Passive).",
        "Passive (PASV) mode lets clients behind NAT firewalls initiate both connections outward.",
        "Plain FTP has zero encryption; prefer SFTP (over SSH, port 22) or FTPS (over TLS) in production."
      ],
      examQuestions: [
        { q: "Why does FTP open two TCP connections instead of one?", a: "FTP separates control commands (USER, RETR, QUIT on persistent port 21) out-of-band from actual file bytes (transferred over a dedicated data socket on port 20 or an ephemeral PASV port) so commands like abort can still reach the server cleanly mid-transfer." },
        { q: "How does SFTP differ from plain FTP?", a: "Plain FTP sends usernames, passwords, and file contents in unencrypted plain text across two connections (ports 21 & 20). SFTP runs over a single encrypted SSH connection (port 22), protecting credentials, data integrity, and firewall traversal." }
      ]
    },
    {
      id: "u6-wireless-intro",
      sectionLabel: "Wireless Networking",
      title: "4. Wireless Networks Overview, Security & IEEE Standards",
      importance: "Medium",
      coverage: "Full",
      sources: "Application layer.pptx Slides 12–14 + Added by AI (Hidden/Exposed Terminal & WPA2/WPA3)",
      definition: "Wireless networks communicate via modulated radio-frequency (or infrared) electromagnetic waves through Access Points or peer-to-peer links, delivering effortless mobility and cable-free scaling at the trade-off of shared-medium interference, attenuation, and open-air security risks.",
      steps: [
        "<strong>Advantages of Wireless Networks (<code>Application layer.pptx</code> S12):</strong><br>• <strong>Mobility:</strong> Roam freely across offices, classrooms, and airports while maintaining sessions.<br>• <strong>Easy Installation &amp; Flexibility:</strong> No Ethernet cabling or drilling through concrete walls; fast deployment for pop-up spaces and historic buildings.<br>• <strong>Scalability &amp; Cost Savings:</strong> Connecting dozens of phones, IoT sensors, and guests costs far less than wiring switch ports to every desk.",
        "<strong>Limitations &amp; Security Risks (<code>Application layer.pptx</code> S13):</strong><br>• <strong>Interference &amp; Walls:</strong> Neighbouring Wi-Fi routers, Bluetooth headsets, microwaves (2.4 GHz), and thick walls degrade signal quality.<br>• <strong>Shorter Range &amp; Lower Effective Speed:</strong> Throughput falls rapidly with distance and remains half-duplex shared across all nearby clients.<br>• <strong>Security Risks:</strong> Unlike a locked Ethernet jack, radio waves spill outside building walls for any attacker to sniff or spoof—requiring strong encryption (<strong>WPA2-AES</strong> or modern <strong>WPA3-SAE</strong>).",
        "<strong>Role of IEEE Standards (<code>Application layer.pptx</code> S14):</strong> Without standards, a Samsung phone could not join a TP-Link router. IEEE defines open physical/MAC rules—chiefly <strong>IEEE 802.11</strong> (Wireless LAN / Wi-Fi) and <strong>IEEE 802.15</strong> (Wireless PAN / Bluetooth)—guaranteeing cross-vendor compatibility, spectrum coexistence, and certified security.",
        "<strong>Added by AI — Why CSMA/CD Fails on Wireless (Hidden &amp; Exposed Terminals):</strong> A Wi-Fi radio cannot listen reliably while transmitting because its own local signal overwhelms incoming distant signals (too loud locally to detect collisions!), and walls split visibility:<br>• <strong>Hidden Terminal Problem:</strong> Node A and Node C both hear Access Point B, yet a wall prevents A and C from hearing each other—causing both to transmit to B simultaneously and collide!<br>• <strong>Exposed Terminal Problem:</strong> B transmits to A; nearby C hears B's signal and wrongly postpones transmitting to distant node D even though D is out of B's interference range."
      ],
      diagrams: [
        {
          title: "Access Point Bridging & The Wireless Hidden Terminal Problem",
          caption: "Left: An Access Point bridges wireless laptops onto a wired Ethernet backbone. Right: A and C cannot hear each other across range limits, causing collisions at B unless RTS/CTS coordinates access.",
          svg: `<svg viewBox="0 0 760 225" role="img" aria-label="Wireless access point bridge and Hidden Terminal problem between nodes A, B, and C">
  <rect x="0" y="0" width="760" height="225" rx="14" fill="var(--svg-bg)"/>

  <!-- Left: AP Architecture -->
  <rect x="18" y="18" width="334" height="189" rx="12" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="185" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">Infrastructure WLAN via Access Point</text>

  <rect x="34" y="64" width="84" height="40" rx="8" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)"/>
  <text x="76" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Laptop</text>
  <rect x="34" y="128" width="84" height="40" rx="8" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)"/>
  <text x="76" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Phone</text>

  <path d="M124 84 Q142 74 150 96" fill="none" stroke="var(--svg-teal-stroke)" stroke-width="2" stroke-dasharray="3 2"/>
  <path d="M124 148 Q142 138 150 120" fill="none" stroke="var(--svg-teal-stroke)" stroke-width="2" stroke-dasharray="3 2"/>

  <rect x="154" y="86" width="82" height="58" rx="10" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2"/>
  <text x="195" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">Wi-Fi AP</text>
  <text x="195" y="129" text-anchor="middle" font-size="9.5" fill="var(--svg-teal-stroke)">802.11 Bridge</text>

  <line x1="236" y1="115" x2="266" y2="115" stroke="var(--svg-stroke)" stroke-width="2.5"/>
  <rect x="266" y="92" width="72" height="46" rx="8" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)"/>
  <text x="302" y="113" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Wired</text>
  <text x="302" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Router/LAN</text>
  <text x="185" y="192" text-anchor="middle" font-size="10" fill="var(--svg-muted)">WPA2 / WPA3 encrypts radio frames</text>

  <!-- Right: Hidden Terminal -->
  <rect x="370" y="18" width="372" height="189" rx="12" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="556" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-rose-stroke)">Hidden Terminal Problem (Why CSMA/CD Fails)</text>

  <circle cx="468" cy="112" r="56" fill="var(--svg-blue-fill)" fill-opacity="0.35" stroke="var(--svg-blue-stroke)" stroke-dasharray="4 3"/>
  <circle cx="644" cy="112" r="56" fill="var(--svg-purple-fill)" fill-opacity="0.35" stroke="var(--svg-purple-stroke)" stroke-dasharray="4 3"/>

  <circle cx="440" cy="112" r="18" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
  <text x="440" y="116" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">A</text>

  <circle cx="556" cy="112" r="20" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="2"/>
  <text x="556" y="116" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">AP B</text>

  <circle cx="672" cy="112" r="18" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="2"/>
  <text x="672" y="116" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">C</text>

  <line x1="458" y1="112" x2="532" y2="112" stroke="var(--svg-rose-stroke)" stroke-width="2" marker-end="url(#u6-arr4r)"/>
  <line x1="654" y1="112" x2="580" y2="112" stroke="var(--svg-rose-stroke)" stroke-width="2" marker-end="url(#u6-arr4r)"/>
  <text x="556" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--svg-rose-stroke)">COLLISION at B!</text>
  <text x="556" y="182" text-anchor="middle" font-size="10" fill="var(--ink)">A and C are out of range of each other → neither senses the other!</text>
  <text x="556" y="197" text-anchor="middle" font-size="10" fill="var(--svg-teal-stroke)">Solved in 802.11 via CSMA/CA + RTS/CTS</text>

  <defs>
    <marker id="u6-arr4r" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-rose-stroke)"/></marker>
  </defs>
</svg>`
        }
      ],
      example: "<p><strong>University Campus Auditorium (`Application layer.pptx` S12–13):</strong> Wiring 200 Ethernet wall jacks across tiered lecture hall desks would be expensive and break laptops whenever students shift seats. Mounting two ceiling Access Points with <strong>WPA2/WPA3</strong> lets 200 devices connect anywhere immediately—though thick concrete pillars still weaken 5 GHz signals between rooms.</p>",
      keyPoints: [
        "Access Points bridge wireless 802.11 frames onto wired 802.3 Ethernet networks.",
        "Open radio broadcast demands strong encryption (WPA2/WPA3) to block eavesdropping and rogue APs.",
        "IEEE 802.11 governs Wi-Fi (WLAN); IEEE 802.15 governs Bluetooth (WPAN).",
        "Hidden Terminal makes Ethernet-style CSMA/CD unusable on wireless links."
      ],
      examQuestions: [
        { q: "Why do wireless networks need IEEE standards?", a: "IEEE standards (like 802.11 for Wi-Fi and 802.15 for Bluetooth) guarantee multi-vendor interoperability across devices, regulate shared ISM radio bands cleanly, and define consistent framing and WPA2/WPA3 security." },
        { q: "Explain the Hidden Terminal problem in wireless LANs.", a: "Two wireless stations A and C sit within range of Access Point B but out of radio range of each other. When A senses an idle channel and sends to B, C also senses silence and transmits simultaneously, causing a collision at B." }
      ]
    },
    {
      id: "u6-ieee80211",
      sectionLabel: "Wireless LAN (Wi-Fi)",
      title: "5. IEEE 802.11 Wi-Fi Standards (a / b / g / n) & CSMA/CA",
      importance: "High",
      coverage: "Partial",
      sources: "Application layer.pptx Slides 15–20 + Added by AI (BSS/ESS, Channels 1/6/11, CSMA/CA RTS/CTS)",
      definition: "IEEE 802.11 defines the Physical and MAC layer specifications for Wireless LANs (Wi-Fi), evolving from 11 Mbps 802.11b and 54 Mbps 802.11a/g (OFDM) to 600 Mbps dual-band MIMO in 802.11n while using CSMA/CA + positive ACKs to avoid hidden-terminal collisions.",
      steps: [
        "<strong>Core 802.11 Variants Covered in <code>Application layer.pptx</code> (Slides 16–20):</strong><br>• <strong>IEEE 802.11a:</strong> Operates in the cleaner <strong>5 GHz</strong> band up to <strong>54 Mbps</strong> (OFDM). Higher speed and far less interference, but higher frequencies attenuate faster through walls → shorter range.<br>• <strong>IEEE 802.11b:</strong> Operates in crowded <strong>2.4 GHz</strong> band up to <strong>11 Mbps</strong> (DSSS). Longer indoor range and cheap legacy adoption, but suffers interference from Bluetooth, microwaves, and neighbours.<br>• <strong>IEEE 802.11g:</strong> Combines <strong>2.4 GHz</strong> longer range with OFDM speeds up to <strong>54 Mbps</strong> while staying backward-compatible with 802.11b (though legacy 802.11b devices slow a mixed network down).<br>• <strong>IEEE 802.11n (Wi-Fi 4):</strong> Supports <strong>dual-band 2.4 GHz &amp; 5 GHz</strong>, introduces <strong>MIMO</strong> (Multiple-Input Multiple-Output multiple antennas/spatial streams) and 40 MHz channel bonding to deliver up to <strong>600 Mbps</strong> with stronger range and stability.",
        "<strong>Added by AI — BSS vs. ESS vs. IBSS Architecture &amp; Channels:</strong><br>• <strong>BSS (Basic Service Set):</strong> One Access Point + its associated wireless stations sharing one SSID.<br>• <strong>ESS (Extended Service Set):</strong> Multiple APs wired together over a Distribution System (Ethernet switch) under the same SSID so users roam seamlessly across floors.<br>• <strong>IBSS (Independent BSS / Ad-hoc):</strong> Peer-to-peer Wi-Fi stations communicating directly with zero AP.<br>• <strong>2.4 GHz Channels:</strong> Channels are spaced 5 MHz apart but each Wi-Fi channel is 20–22 MHz wide! To avoid overlapping adjacent interference, deploy APs on <strong>Channels 1, 6, and 11</strong>.",
        "<strong>Added by AI — How 802.11 CSMA/CA Works (Unit III &amp; Unit VI Link):</strong><br>1. Sense channel idle for <strong>DIFS</strong> (Distributed Inter-Frame Space).<br>2. Pick random backoff countdown slots.<br>3. Optional <strong>RTS (Request to Send) / CTS (Clear to Send)</strong> short control frames broadcast everyone's quiet time via the <strong>NAV (Network Allocation Vector)</strong> virtual carrier-sense timer—fixing the Hidden Terminal Problem!<br>4. Transmit full <strong>DATA</strong> frame.<br>5. Receiver waits just a tiny <strong>SIFS</strong> (&lt; DIFS so ACKs never wait behind new senders) and sends a mandatory <strong>L2 ACK</strong> (because the sender cannot detect collisions mid-air!)."
      ],
      aiExpansion: {
        label: "Added by AI — Modern Wi-Fi Context Beyond PPT Slide 20",
        html: "<p>While <code>Application layer.pptx</code> covers up to <code>802.11n</code> (Wi-Fi 4), note for completeness that newer standards continued this trend: <strong>802.11ac (Wi-Fi 5)</strong> runs on 5 GHz up to multi-Gbps (MU-MIMO), and <strong>802.11ax (Wi-Fi 6/6E)</strong> adds OFDMA across 2.4 / 5 / 6 GHz.</p>"
      },
      diagrams: [
        {
          title: "IEEE 802.11 CSMA/CA Timing (DIFS, Backoff, RTS/CTS, NAV, SIFS, ACK)",
          caption: "Because SIFS is shorter than DIFS, CTS and mandatory ACK frames win immediate priority over any waiting station.",
          svg: `<svg viewBox="0 0 760 225" role="img" aria-label="IEEE 802.11 CSMA/CA timeline with DIFS, Backoff, RTS, SIFS, CTS, DATA, ACK and NAV quiet period">
  <rect x="0" y="0" width="760" height="225" rx="14" fill="var(--svg-bg)"/>

  <!-- Timeline Labels -->
  <text x="20" y="58" font-size="11.5" font-weight="800" fill="var(--svg-blue-stroke)">Sender (A)</text>
  <text x="20" y="122" font-size="11.5" font-weight="800" fill="var(--svg-teal-stroke)">Receiver (AP)</text>
  <text x="20" y="180" font-size="11.5" font-weight="800" fill="var(--svg-muted)">Hidden (C)</text>

  <!-- Base timeline guides -->
  <line x1="115" y1="54" x2="735" y2="54" stroke="var(--border)" stroke-width="1.5"/>
  <line x1="115" y1="118" x2="735" y2="118" stroke="var(--border)" stroke-width="1.5"/>
  <line x1="115" y1="176" x2="735" y2="176" stroke="var(--border)" stroke-width="1.5"/>

  <!-- Sender blocks -->
  <rect x="120" y="34" width="54" height="40" rx="6" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="147" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">DIFS</text>

  <rect x="178" y="34" width="72" height="40" rx="6" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)"/>
  <text x="214" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Backoff</text>

  <rect x="254" y="34" width="60" height="40" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.6"/>
  <text x="284" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">RTS</text>

  <rect x="396" y="34" width="180" height="40" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
  <text x="486" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">DATA Frame</text>

  <!-- Receiver blocks -->
  <rect x="316" y="98" width="24" height="40" rx="4" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="328" y="122" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-muted)">SIFS</text>

  <rect x="342" y="98" width="52" height="40" rx="6" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.6"/>
  <text x="368" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">CTS</text>

  <rect x="578" y="98" width="26" height="40" rx="4" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="591" y="122" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-muted)">SIFS</text>

  <rect x="606" y="98" width="66" height="40" rx="6" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
  <text x="639" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">ACK</text>

  <!-- Hidden terminal NAV bar -->
  <rect x="342" y="158" width="330" height="36" rx="8" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.5"/>
  <text x="507" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-rose-stroke)">NAV (CTS tells Hidden Node C: Stay Quiet until ACK ends!)</text>

  <rect x="676" y="158" width="54" height="36" rx="6" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="703" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">DIFS</text>
</svg>`
        }
      ],
      example: "<p><strong>Choosing 2.4 GHz vs. 5 GHz at Home (`Application layer.pptx` S16–19):</strong> Your bedroom sits two concrete walls away from the hall router—802.11g/n on <strong>2.4 GHz</strong> keeps a stable bar despite slower shared speeds, whereas standing near the router in a crowded apartment building with <strong>802.11n/5 GHz (or 802.11a)</strong> dodges neighbouring congestion and delivers fast HD streaming.</p>",
      tables: [
        {
          title: "IEEE 802.11 Wi-Fi Standards Comparison (Application layer.pptx Slide 20)",
          headers: ["Standard", "Frequency Band", "Max Data Rate", "Modulation / Key Tech", "Range vs. Interference"],
          rows: [
            ["802.11a", "5 GHz", "54 Mbps", "OFDM", "Shorter range (blocked more by walls); low interference"],
            ["802.11b", "2.4 GHz", "11 Mbps", "DSSS / CCK", "Longer indoor range; high 2.4 GHz interference"],
            ["802.11g", "2.4 GHz", "54 Mbps", "OFDM (b-compatible)", "Longer range; high 2.4 GHz interference"],
            ["802.11n (Wi-Fi 4)", "2.4 GHz & 5 GHz", "Up to 600 Mbps", "MIMO + OFDM (40 MHz)", "Extended range, multi-antenna reliability & dual-band"]
          ]
        }
      ],
      keyPoints: [
        "802.11a = 5 GHz / 54 Mbps; 802.11b = 2.4 GHz / 11 Mbps; 802.11g = 2.4 GHz / 54 Mbps; 802.11n = 2.4+5 GHz + MIMO / up to 600 Mbps.",
        "Higher radio frequency (5 GHz) gives faster channels with less interference, while lower frequency (2.4 GHz) penetrates walls farther.",
        "802.11 uses CSMA/CA (avoidance + random backoff + optional RTS/CTS + mandatory SIFS ACK), never CSMA/CD.",
        "Use Channels 1, 6, and 11 in 2.4 GHz so adjacent Wi-Fi access points do not overlap."
      ],
      examQuestions: [
        { q: "Compare IEEE 802.11a, 802.11b, 802.11g, and 802.11n on band, maximum rate, and key advantage.", a: "802.11a (5 GHz, 54 Mbps) avoids 2.4 GHz crowding but has shorter range; 802.11b (2.4 GHz, 11 Mbps) offers good range but low speed; 802.11g (2.4 GHz, 54 Mbps) adds OFDM speed with b-compatibility; 802.11n operates on both 2.4 and 5 GHz with MIMO antennas to reach up to 600 Mbps." },
        { q: "How does RTS/CTS solve the Hidden Terminal problem in IEEE 802.11?", a: "Before sending long data, the sender sends a short RTS containing transfer duration; the Access Point replies with CTS heard by all neighbours (including hidden terminals), forcing them to pause via their NAV timer until the DATA and ACK finish." }
      ]
    },
    {
      id: "u6-bluetooth",
      sectionLabel: "Wireless PAN",
      title: "6. Bluetooth (IEEE 802.15.1): Piconet, Scatternet & Protocol Stack",
      importance: "High",
      coverage: "Partial",
      sources: "Application layer.pptx Slides 21–25 + Added by AI (7 Active Slaves, FHSS 1600 hops/s, Classic vs BLE)",
      definition: "Bluetooth (IEEE 802.15.1) is a short-range, low-power Wireless Personal Area Network (WPAN) standard in the unlicensed 2.4 GHz ISM band using frequency-hopping spread spectrum (FHSS) to organize nearby devices into Master-Slaves Piconets and interconnected Scatternets.",
      steps: [
        "<strong>Overview &amp; Pairing (<code>Application layer.pptx</code> Slides 21, 25):</strong> Operates typically around ~10 m (Class 2), pairs peripherals securely to avoid cables between phones, wireless headphones, keyboards, smartwatches, and car audio. Modern <strong>BLE (Bluetooth Low Energy, Bluetooth 4.0+)</strong> strips Classic overhead so coin-cell fitness trackers and smart sensors run for months.",
        "<strong>Piconet &amp; Scatternet Topologies (<code>Application layer.pptx</code> Slides 22–23):</strong><br>• <strong>Piconet:</strong> The basic Bluetooth subnet consisting of <strong>1 Central (Master)</strong> device + up to <strong>7 Active Peripheral (Slave)</strong> devices (3-bit Active Member Address <code>AM_ADDR</code> gives <code>2^3 - 1 = 7</code> non-broadcast IDs; plus up to <strong>255 Parked Slaves</strong> sleeping in low-power sync!). The Master dictates the clock and frequency-hopping sequence; Slaves never speak directly to each other except via the Master.<br>• <strong>Scatternet:</strong> Two or more overlapping Piconets linked together by a <strong>Bridge device</strong> participating in both piconets via Time Division Multiplexing (can act as Slave in both piconets, or Master in one + Slave in the other—never Master in two simultaneously!).",
        "<strong>Added by AI — Radio Hopping Mechanics (FHSS + TDD):</strong> Because 2.4 GHz is shared with Wi-Fi and microwaves, Classic Bluetooth divides the 2.400–2.4835 GHz band into <strong>79 channels (1 MHz wide each)</strong> and hops pseudorandomly across them at <strong>1600 hops/sec</strong> (1 slot = <code>625 µs</code>). Master transmits in even slots; addressed Slave replies in odd slots.",
        "<strong>Six-Layer Bluetooth Protocol Stack (<code>Application layer.pptx</code> Slide 24):</strong><br>1. <strong>Radio Layer:</strong> Physical RF modulation (GFSK) in 2.4 GHz ISM.<br>2. <strong>Baseband / Link Controller:</strong> Manages piconet clock sync, FHSS hopping, time slots, and physical links (SCO voice / ACL data).<br>3. <strong>LMP (Link Manager Protocol):</strong> Handles link setup, pairing authentication, encryption keys, and power modes (Active/Sniff/Hold/Park).<br>4. <strong>HCI (Host Controller Interface):</strong> Standardized command/data bridge between the OS software stack and the Bluetooth hardware radio module.<br>5. <strong>L2CAP (Logical Link Control &amp; Adaptation Protocol):</strong> Multiplexes upper protocols onto baseband packets and performs segmentation/reassembly.<br>6. <strong>Upper Protocols &amp; Profiles:</strong> Service Discovery (SDP), serial port emulation (RFCOMM), and user profiles such as A2DP (stereo audio) or HFP (hands-free calls)."
      ],
      aiExpansion: {
        label: "Added by AI — Classic Bluetooth vs. BLE (Bluetooth Low Energy)",
        html: "<p>While <strong>Bluetooth Classic (BR/EDR)</strong> uses 79 1-MHz channels for continuous high-rate audio streams (headphones, speakers), <strong>BLE (Bluetooth 4.0/5.x)</strong> uses <strong>40 wider 2-MHz channels</strong> (3 advertising + 37 data) and sleeps between tiny burst transmissions, making it ideal for smartwatches, heart-rate monitors, and IoT beacons.</p>"
      },
      diagrams: [
        {
          title: "Bluetooth Piconet, Scatternet Bridge & 6-Layer Stack (Application layer.pptx S22–24)",
          caption: "Left: Two Piconets linked by a Bridge node form a Scatternet (max 7 active slaves per piconet). Right: The 6 Bluetooth protocol layers from Radio to Profiles.",
          svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Bluetooth Piconet, Scatternet with bridge node, and 6-layer Bluetooth protocol stack">
  <rect x="0" y="0" width="760" height="250" rx="14" fill="var(--svg-bg)"/>

  <!-- Left: Piconet & Scatternet -->
  <rect x="18" y="16" width="430" height="218" rx="12" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="233" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Piconets Linked Into a Scatternet</text>

  <!-- Piconet 1 -->
  <ellipse cx="132" cy="128" rx="98" ry="74" fill="var(--svg-blue-fill)" fill-opacity="0.4" stroke="var(--svg-blue-stroke)" stroke-dasharray="5 3"/>
  <text x="92" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-blue-stroke)">Piconet 1</text>

  <circle cx="115" cy="128" r="22" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2.2"/>
  <text x="115" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Master 1</text>

  <circle cx="62" cy="100" r="14" fill="var(--svg-card)" stroke="var(--svg-blue-stroke)"/>
  <text x="62" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">S1</text>
  <circle cx="62" cy="158" r="14" fill="var(--svg-card)" stroke="var(--svg-blue-stroke)"/>
  <text x="62" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">S2</text>
  <line x1="76" y1="106" x2="96" y2="118" stroke="var(--svg-blue-stroke)" stroke-width="1.5"/>
  <line x1="76" y1="152" x2="96" y2="138" stroke="var(--svg-blue-stroke)" stroke-width="1.5"/>

  <!-- Piconet 2 -->
  <ellipse cx="326" cy="128" rx="98" ry="74" fill="var(--svg-teal-fill)" fill-opacity="0.4" stroke="var(--svg-teal-stroke)" stroke-dasharray="5 3"/>
  <text x="364" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-teal-stroke)">Piconet 2</text>

  <circle cx="342" cy="128" r="22" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2.2"/>
  <text x="342" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Master 2</text>

  <circle cx="394" cy="100" r="14" fill="var(--svg-card)" stroke="var(--svg-teal-stroke)"/>
  <text x="394" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">S3</text>
  <circle cx="394" cy="158" r="14" fill="var(--svg-card)" stroke="var(--svg-teal-stroke)"/>
  <text x="394" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">S4</text>
  <line x1="380" y1="106" x2="361" y2="118" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>
  <line x1="380" y1="152" x2="361" y2="138" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>

  <!-- Bridge Node -->
  <circle cx="228" cy="128" r="22" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2.5"/>
  <text x="228" y="125" text-anchor="middle" font-size="10" font-weight="800" fill="var(--ink)">Bridge</text>
  <text x="228" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-amber-stroke)">(S / S)</text>
  <line x1="137" y1="128" x2="206" y2="128" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
  <line x1="250" y1="128" x2="320" y2="128" stroke="var(--svg-teal-stroke)" stroke-width="2"/>

  <text x="233" y="220" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Max per Piconet: 1 Master + 7 Active Slaves (+ 255 Parked) | 79 ch FHSS</text>

  <!-- Right: 6-Layer Stack -->
  <rect x="464" y="16" width="278" height="218" rx="12" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="603" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">Bluetooth 6-Layer Architecture</text>

  <rect x="484" y="48" width="238" height="25" rx="5" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)"/>
  <text x="603" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">6. Upper Protocols &amp; Profiles (A2DP, RFCOMM)</text>

  <rect x="484" y="78" width="238" height="25" rx="5" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)"/>
  <text x="603" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">5. L2CAP (Mux, Segmentation/Reassembly)</text>

  <rect x="484" y="108" width="238" height="25" rx="5" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)"/>
  <text x="603" y="125" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">4. HCI (Host–Controller Bridge)</text>

  <rect x="484" y="138" width="238" height="25" rx="5" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)"/>
  <text x="603" y="155" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">3. LMP (Pairing, Keys, Power Modes)</text>

  <rect x="484" y="168" width="238" height="25" rx="5" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)"/>
  <text x="603" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">2. Baseband / Link Controller (FHSS, Slots)</text>

  <rect x="484" y="198" width="238" height="25" rx="5" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
  <text x="603" y="215" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">1. Radio Layer (2.4 GHz RF, 79×1 MHz)</text>
</svg>`
        }
      ],
      example: "<p><strong>Smartphone Central Piconet (`Application layer.pptx` S25):</strong> Your phone acts as the <strong>Master</strong> inside a Piconet, simultaneously maintaining active links to your wireless earbuds (audio profile A2DP), your smartwatch (notifications via BLE), and a wireless keyboard—while smoothly dodging nearby Wi-Fi signals 1,600 times per second via FHSS.</p>",
      numericals: [
        {
          question: "Added by AI — Why 7 Active Slaves & Slot Timing: Show mathematically why a Bluetooth Piconet has a hard limit of 7 active slaves, and verify the duration of a single time slot at Classic Bluetooth's 1,600 hops/sec rate.",
          solution: "<ul><li><strong>Active Slave Limit:</strong> Bluetooth allocates a <strong>3-bit</strong> Active Member Address (<code>AM_ADDR</code>). Three bits yield <code>2^3 = 8</code> binary patterns (<code>000</code>–<code>111</code>). Address <code>000</code> is reserved for Master-to-all broadcast, leaving <strong><code>8 − 1 = 7</code></strong> distinct active slave addresses!</li><li><strong>Time Slot Duration:</strong> At <code>1,600 hops/second</code>, each frequency hop spans <code>1 / 1600 s = 0.000625 s = 625 microseconds (µs)</code>.</li></ul>"
        }
      ],
      tables: [
        {
          title: "Wi-Fi (IEEE 802.11) vs. Bluetooth (IEEE 802.15.1)",
          headers: ["Feature", "Wi-Fi (IEEE 802.11)", "Bluetooth (IEEE 802.15.1)"],
          rows: [
            ["Network Category", "WLAN (Wireless Local Area Network)", "WPAN (Wireless Personal Area Network)"],
            ["Typical Range", "~30–100 m indoors", "~10 m (Class 2 personal bubble)"],
            ["Core Topology", "BSS / ESS around Access Point", "Piconet (1 Master + 7 Active Slaves) & Scatternet"],
            ["Interference Defense", "Fixed 20/40 MHz channels + CSMA/CA", "FHSS hopping across 79×1 MHz channels at 1600 hops/s"],
            ["Primary Goal", "High-throughput Internet/LAN access (54–600+ Mbps)", "Low-power short-range peripheral & audio links (~1–3 Mbps / BLE)"]
          ]
        }
      ],
      keyPoints: [
        "Bluetooth Piconet = 1 Master + up to 7 Active Slaves (3-bit address, 000 broadcast) + up to 255 Parked Slaves.",
        "Multiple piconets connected via a time-shared Bridge node form a Scatternet.",
        "6 Bluetooth layers (bottom-to-top): Radio → Baseband/Link Controller → LMP → HCI → L2CAP → Upper Protocols/Profiles.",
        "FHSS hops across 79 channels at 1600 hops/sec (625 µs slots) to minimize 2.4 GHz interference."
      ],
      examQuestions: [
        { q: "Distinguish between a Bluetooth Piconet and a Scatternet.", a: "A Piconet is a single WPAN cell containing 1 Master device controlling the clock/hopping sequence and up to 7 active Slave devices. A Scatternet connects two or more Piconets together through a shared Bridge device that participates in both via time-division switching." },
        { q: "What are the roles of LMP, HCI, and L2CAP in the Bluetooth protocol stack?", a: "LMP manages link setup, pairing authentication, encryption, and power modes; HCI acts as the standardized software-hardware interface between the host OS and Bluetooth controller; L2CAP multiplexes higher-layer protocols and performs segmentation/reassembly." }
      ]
    }
  ]
};
