window.CSE306_UNITS = window.CSE306_UNITS || {};

window.CSE306_UNITS[5] = {
  unitNumber: 5,
  title: "Unit V: Transport Layer — Services, TCP/UDP Headers & Congestion Control",
  subtitle: "Network vs. transport relationship, port/socket services, transport performance issues, TCP & UDP headers, QoS/congestion policies, and TCP Slow Start / Reno.",
  ready: true,
  courseOutcome: "CO5 — Explain process-to-process transport services, analyze TCP and UDP headers/handshakes, compute traffic shaping parameters, and trace TCP congestion windows.",
  topics: [
    {
      id: "u5-relationship",
      sectionLabel: "Layer Interaction",
      title: "1. Relationship Between Network Layer & Transport Layer",
      importance: "High",
      coverage: "Full",
      sources: "unit-5CN (1).pdf Pages 1–8",
      definition: "The Network Layer (Layer 3) provides best-effort, host-to-host packet delivery using IP addresses across intermediate routers, whereas the Transport Layer (Layer 4) runs strictly on end hosts to deliver process-to-process communication via port numbers—adding optional reliability, ordering, flow control, and multiplexing.",
      steps: [
        "<strong>Host-to-Host vs. Process-to-Process Scope:</strong> Layer 3 gets an IP packet from Host A's network card to Host B's network card across many routers. Inside Host B, dozens of applications (browser tabs, Zoom, email client, terminal SSH) run simultaneously. Layer 4 delivers each arriving segment to the exact destination application process.",
        "<strong>Where the Layers Execute:</strong> Intermediate routers inspect only up to Layer 3 (IP header) to choose the next hop and never read Layer 4 TCP/UDP state (except firewalls/NAT boxes). Transport protocols execute purely end-to-end inside the sending and receiving hosts.",
        "<strong>Encapsulation Hierarchy (<code>unit-5CN.pdf</code> pp. 3–7):</strong> Application messages are segmented at Layer 4 with a Transport header (containing Source &amp; Destination Ports), wrapped at Layer 3 in an IP packet (Source &amp; Destination IPs), wrapped at Layer 2 in a Frame (MAC addresses), and sent on the wire.",
        "<strong>Multiplexing &amp; Demultiplexing:</strong><br>• <em>Multiplexing (Sender):</em> Multiple open sockets hand data chunks down to a single Network Layer IP stack.<br>• <em>Demultiplexing (Receiver):</em> UDP uses a <strong>2-tuple</strong> <code>(Dest IP, Dest Port)</code> so datagrams from different senders targeting the same UDP port go to one socket. TCP uses a <strong>4-tuple</strong> <code>(Src IP, Src Port, Dest IP, Dest Port)</code> so a web server cleanly separates hundreds of concurrent client connections on port 443."
      ],
      diagrams: [
        {
          title: "Network Layer (Host-to-Host) vs. Transport Layer (Process-to-Process)",
          caption: "Routers operate at Layers 1–3 only. Transport Layer multiplexing/demultiplexing happens exclusively at End Host A and End Host B using port numbers.",
          svg: `<svg viewBox="0 0 760 265" role="img" aria-label="End-to-end Transport Layer across Host A, intermediate Routers, and Host B showing Layer 3 vs Layer 4 boundaries">
  <rect x="0" y="0" width="760" height="265" rx="14" fill="var(--svg-bg)"/>

  <!-- Host A Stack -->
  <rect x="20" y="20" width="215" height="225" rx="12" fill="var(--svg-card)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
  <text x="127" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-blue-stroke)">Host A (Sender)</text>
  <rect x="36" y="54" width="88" height="36" rx="6" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)"/>
  <text x="80" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Browser :5210</text>
  <rect x="132" y="54" width="88" height="36" rx="6" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)"/>
  <text x="176" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Zoom :4980</text>

  <rect x="36" y="106" width="184" height="44" rx="8" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
  <text x="128" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">L4 Transport (TCP / UDP)</text>
  <text x="128" y="142" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Multiplexes sockets via Ports</text>

  <rect x="36" y="164" width="184" height="38" rx="8" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
  <text x="128" y="187" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">L3 Network (IP)</text>

  <rect x="36" y="210" width="184" height="24" rx="6" fill="var(--svg-bg)" stroke="var(--border)"/>
  <text x="128" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-muted)">L2 Frame + L1 Bits</text>

  <!-- Intermediate Router -->
  <rect x="295" y="138" width="170" height="98" rx="12" fill="var(--svg-card)" stroke="var(--svg-amber-stroke)" stroke-width="2"/>
  <text x="380" y="160" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-amber-stroke)">Core Routers</text>
  <rect x="315" y="170" width="130" height="28" rx="6" fill="var(--svg-amber-fill)"/>
  <text x="380" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">L3 IP Routing Only</text>
  <text x="380" y="218" text-anchor="middle" font-size="10" fill="var(--svg-muted)">No L4 Transport state here</text>

  <!-- Host B Stack -->
  <rect x="525" y="20" width="215" height="225" rx="12" fill="var(--svg-card)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
  <text x="632" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-blue-stroke)">Host B (Receiver)</text>
  <rect x="541" y="54" width="88" height="36" rx="6" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)"/>
  <text x="585" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">HTTPS :443</text>
  <rect x="637" y="54" width="88" height="36" rx="6" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)"/>
  <text x="681" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">DNS :53</text>

  <rect x="541" y="106" width="184" height="44" rx="8" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
  <text x="633" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">L4 Transport (TCP / UDP)</text>
  <text x="633" y="142" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Demultiplexes to target process</text>

  <rect x="541" y="164" width="184" height="38" rx="8" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
  <text x="633" y="187" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">L3 Network (IP)</text>

  <rect x="541" y="210" width="184" height="24" rx="6" fill="var(--svg-bg)" stroke="var(--border)"/>
  <text x="633" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-muted)">L2 Frame + L1 Bits</text>

  <!-- Logical & Physical Arrows -->
  <line x1="220" y1="128" x2="540" y2="128" stroke="var(--svg-teal-stroke)" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="380" y="119" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-teal-stroke)">Process-to-Process Logical Channel (End-to-End)</text>

  <line x1="220" y1="184" x2="294" y2="184" stroke="var(--svg-amber-stroke)" stroke-width="2.5" marker-end="url(#u5-arr1)"/>
  <line x1="466" y1="184" x2="540" y2="184" stroke="var(--svg-amber-stroke)" stroke-width="2.5" marker-end="url(#u5-arr1)"/>

  <defs>
    <marker id="u5-arr1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-amber-stroke)"/>
    </marker>
  </defs>
</svg>`
        }
      ],
      example: "<p><strong>Postal House vs. Resident Analogy (`unit-5CN.pdf`):</strong> The postal delivery truck (Network Layer) drops mailbags at the front gate of a 50-apartment building (the Host's IP address). The building mail sorter (Transport Layer) checks the apartment number written on each envelope (the Port number) and places each letter into the right resident's mailbox (the application process).</p>",
      tables: [
        {
          title: "Network Layer (L3) vs. Transport Layer (L4)",
          headers: ["Dimension", "Network Layer (Layer 3 — IP)", "Transport Layer (Layer 4 — TCP/UDP)"],
          rows: [
            ["Delivery Scope", "Host-to-Host (machine to machine)", "Process-to-Process (application socket to socket)"],
            ["Addressing Used", "32-bit IPv4 / 128-bit IPv6 address", "16-bit Port Number (0–65535)"],
            ["Runs On", "All end hosts AND all intermediate routers", "End hosts ONLY"],
            ["Reliability", "Unreliable / Best-effort", "Reliable (TCP) or Unreliable lightweight (UDP)"],
            ["PDU Name", "Packet / Datagram", "Segment (TCP) / User Datagram (UDP)"]
          ]
        }
      ],
      keyPoints: [
        "Network Layer = Host-to-Host delivery; Transport Layer = Process-to-Process delivery.",
        "TCP demultiplexes by 4-tuple (Src IP, Src Port, Dst IP, Dst Port); UDP demultiplexes by 2-tuple (Dst IP, Dst Port).",
        "Layer 4 can add end-to-end reliability even when sitting on top of an unreliable Layer 3 IP network."
      ],
      examQuestions: [
        { q: "Why can the Transport Layer provide reliable communication even though IP (Layer 3) is unreliable?", a: "Transport Layer protocols like TCP run end-to-end on the sending and receiving hosts, adding sequence numbers, checksums, acknowledgments, and retransmission timers to recover from packets dropped or reordered by IP routers." },
        { q: "How does a server separate two different clients connecting simultaneously to web port 443?", a: "TCP uses a 4-tuple socket identifier (Source IP, Source Port, Destination IP, Destination Port). Because different clients have unique Source IP and/or Source Port pairs, their streams map to distinct server sockets." }
      ]
    },
    {
      id: "u5-services",
      sectionLabel: "Transport Services",
      title: "2. Transport Layer Services: Ports, Connections, Flow & Error Control",
      importance: "High",
      coverage: "Full",
      sources: "unit-5CN (1).pdf Pages 9–17",
      definition: "The Transport Layer exposes five core services to applications: port/socket addressing, segmentation and reassembly, connection management (connection-oriented TCP vs. connectionless UDP), end-to-end flow control, and end-to-end error control.",
      steps: [
        "<strong>Service 1 — Port Addressing (16-Bit Ports: 0 to 65,535) &amp; Sockets:</strong> A <strong>Socket Address</strong> combines an IP address + a 16-bit Port Number (e.g., <code>192.168.1.5:443</code>). IANA divides the 65,536 ports into three ranges:<br>• <strong>Well-Known Ports (0–1023):</strong> Reserved for core system services (HTTP 80, HTTPS 443, FTP 21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67, POP3 110).<br>• <strong>Registered Ports (1024–49,151):</strong> Assigned to vendor/application servers (e.g., MySQL 3306, PostgreSQL 5432).<br>• <strong>Dynamic / Ephemeral Ports (49,152–65,535):</strong> Temporary client-side source ports chosen dynamically per outgoing session.",
        "<strong>Service 2 — Segmentation &amp; Reassembly (<code>unit-5CN.pdf</code> p. 11):</strong> Large application files cannot traverse a LAN in one piece because Ethernet limits payloads to an MTU of <code>1500 bytes</code>. Layer 4 splits the stream into MSS-sized segments (<code>1500 - 20B IP - 20B TCP = 1460 bytes</code>), attaches sequence numbers so even out-of-order arrivals are sorted properly, and delivers one smooth byte stream upward.",
        "<strong>Service 3 — Connection Control:</strong> <em>Connection-oriented (TCP)</em> opens a logical pipe via a 3-way handshake, maintains state and ordering, and closes gracefully with a 4-way FIN exchange. <em>Connectionless (UDP)</em> sends self-contained datagrams immediately with zero setup delay or teardown.",
        "<strong>Service 4 — End-to-End Flow Control &amp; Zero Window (<code>unit-5CN.pdf</code> p. 16):</strong> Unlike Layer 2 Data Link flow control (between two adjacent nodes), Transport flow control prevents a fast sender from overflowing the destination application's receive buffer across the whole Internet. The receiver constantly advertises its free space in the <strong>Window Size (<code>rwnd</code>)</strong> field. If its buffer fills, it sends <strong><code>rwnd = 0</code> (Zero Window)</strong> to pause the sender until a non-zero Window Update arrives.",
        "<strong>Service 5 — End-to-End Error Control (<code>unit-5CN.pdf</code> p. 17):</strong> Detects corrupted bytes (mandatory/optional checksum), lost segments (timeout or duplicate ACKs), and duplicates (sequence numbers). Why do we still need Layer 4 error control if Layer 2 has CRC? Because bit errors can occur inside a router's RAM between incoming and outgoing links where Layer 2 CRC is stripped and recalculated!"
      ],
      diagrams: [
        {
          title: "IANA Port Ranges & End-to-End Zero-Window Flow Control (unit-5CN.pdf pp. 9, 16)",
          caption: "Left: 16-bit port partition (0–65535). Right: Sender pauses immediately upon receiving rwnd = 0 until Receiver drains its buffer.",
          svg: `<svg viewBox="0 0 760 245" role="img" aria-label="IANA port number ranges and TCP Zero Window flow control">
  <rect x="0" y="0" width="760" height="245" rx="14" fill="var(--svg-bg)"/>

  <!-- Left: Port Ranges -->
  <rect x="18" y="18" width="350" height="209" rx="12" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="193" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">16-Bit Transport Port Space (0 – 65,535)</text>

  <rect x="34" y="58" width="318" height="44" rx="8" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)"/>
  <text x="48" y="77" font-size="11.5" font-weight="700" fill="var(--svg-blue-stroke)">0 – 1,023 : Well-Known Ports</text>
  <text x="48" y="94" font-size="10.5" fill="var(--ink)">FTP 21, SSH 22, SMTP 25, DNS 53, HTTP 80, HTTPS 443</text>

  <rect x="34" y="112" width="318" height="44" rx="8" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)"/>
  <text x="48" y="131" font-size="11.5" font-weight="700" fill="var(--svg-teal-stroke)">1,024 – 49,151 : Registered Ports</text>
  <text x="48" y="148" font-size="10.5" fill="var(--ink)">User/vendor apps (MySQL 3306, RDP 3389)</text>

  <rect x="34" y="166" width="318" height="44" rx="8" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)"/>
  <text x="48" y="185" font-size="11.5" font-weight="700" fill="var(--svg-amber-stroke)">49,152 – 65,535 : Ephemeral / Dynamic</text>
  <text x="48" y="202" font-size="10.5" fill="var(--ink)">Temporary OS-assigned client source ports</text>

  <!-- Right: Flow Control & Zero Window -->
  <rect x="386" y="18" width="356" height="209" rx="12" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="564" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">End-to-End Flow Control (Window Size)</text>

  <line x1="440" y1="62" x2="440" y2="212" stroke="var(--svg-blue-stroke)" stroke-width="2.5"/>
  <text x="440" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-blue-stroke)">Sender</text>
  <line x1="690" y1="62" x2="690" y2="212" stroke="var(--svg-teal-stroke)" stroke-width="2.5"/>
  <text x="690" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-teal-stroke)">Receiver</text>

  <line x1="440" y1="78" x2="684" y2="96" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#u5-arr2)"/>
  <text x="565" y="79" text-anchor="middle" font-size="10.5" fill="var(--ink)">Data (fills buffer)</text>

  <line x1="690" y1="114" x2="446" y2="132" stroke="var(--svg-rose-stroke)" stroke-width="2.2" marker-end="url(#u5-arr2r)"/>
  <text x="565" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-rose-stroke)">ACK, Window = 0 (STOP!)</text>

  <rect x="410" y="138" width="110" height="24" rx="5" fill="var(--svg-rose-fill)"/>
  <text x="465" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-rose-stroke)">Sender Paused</text>

  <line x1="690" y1="176" x2="446" y2="194" stroke="var(--svg-teal-stroke)" stroke-width="2.2" marker-end="url(#u5-arr2t)"/>
  <text x="565" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-teal-stroke)">Window Update: rwnd = 4096</text>

  <text x="565" y="213" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Sender resumes transmission</text>

  <defs>
    <marker id="u5-arr2" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-stroke)"/></marker>
    <marker id="u5-arr2r" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-rose-stroke)"/></marker>
    <marker id="u5-arr2t" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-teal-stroke)"/></marker>
  </defs>
</svg>`
        }
      ],
      example: "<p><strong>Drinking From a Firehose Analogy:</strong> Even if highways between two warehouses are empty, if the receiving warehouse only has 2 shelves open (<code>rwnd = 2</code>), it yells 'Hold on, zero shelf space!' (<code>Window = 0</code>) so the shipping truck pauses instead of dumping boxes in the rain.</p>",
      tables: [
        {
          title: "Essential Well-Known Ports (from unit-5CN.pdf Page 10)",
          headers: ["Port", "Protocol", "L4 Transport", "Purpose"],
          rows: [
            ["20 / 21", "FTP", "TCP", "Data transfer (20) / Control commands (21)"],
            ["22", "SSH", "TCP", "Encrypted remote shell & SFTP"],
            ["23", "Telnet", "TCP", "Unencrypted legacy remote login"],
            ["25", "SMTP", "TCP", "Sending/relaying outgoing email"],
            ["53", "DNS", "UDP (queries) / TCP (zone xfer)", "Domain name to IP resolution"],
            ["67 / 68", "DHCP", "UDP", "Dynamic IP lease (67 server, 68 client)"],
            ["80 / 443", "HTTP / HTTPS", "TCP (443 also QUIC/UDP)", "Web traffic (plain vs TLS encrypted)"],
            ["110 / 143", "POP3 / IMAP", "TCP", "Retrieving vs syncing email from server"]
          ]
        }
      ],
      keyPoints: [
        "A Socket is uniquely defined by (IP Address + Port Number).",
        "Well-known ports span 0–1023; Registered span 1024–49151; Ephemeral span 49152–65535.",
        "Standard Ethernet MSS = 1500 MTU − 20 B IPv4 header − 20 B TCP header = 1460 bytes.",
        "End-to-end error and flow control protect against router drops and slow consumer apps—things Data Link L2 cannot see."
      ],
      examQuestions: [
        { q: "Distinguish between a Port Number and a Socket Address.", a: "A Port Number is a 16-bit integer (0–65535) identifying a specific service or process on a host. A Socket Address pairs the host's IP address with a port number (e.g., 10.0.0.5:80) to form a globally unique communication endpoint." },
        { q: "What happens during a TCP Zero Window condition?", a: "When the receiver's application cannot read buffered data fast enough, it sends an ACK with Window Size = 0. The sender pauses data transmission (only sending periodic Persist probes) until the receiver advertises a positive Window Update." }
      ]
    },
    {
      id: "u5-performance",
      sectionLabel: "Transport Performance",
      title: "3. Performance Issues: Silly Window, Nagle, RTT/Karn & BDP",
      importance: "Medium",
      coverage: "Missing",
      sources: "Added by AI (missing from unit-5CN (1).pdf)",
      definition: "Transport performance degrades sharply when applications emit tiny chunks (Silly Window Syndrome), when retransmission timers misestimate variable Internet delays, or when high-speed, high-delay ('Long Fat Network') paths outgrow TCP's original 16-bit window size.",
      steps: [
        "<strong>Added by AI — Silly Window Syndrome (SWS):</strong> Sending 1 byte of useful data wrapped in a 20-byte IP header + 20-byte TCP header pushes <strong>41 bytes onto the wire for 1 byte of payload</strong> (>97% overhead!). SWS happens in two ways:<br>1. <em>Sender-Side SWS (e.g., interactive SSH keystrokes):</em> App writes 1 byte at a time.<br><strong>Fix — Nagle's Algorithm:</strong> Send the first small write immediately; while awaiting its ACK, buffer all subsequent small writes into a single chunk and transmit them only when either the ACK returns OR buffered bytes reach one full MSS.<br>2. <em>Receiver-Side SWS:</em> Receiver buffer is full, app reads 1 byte, TCP sends an ACK saying <code>Window = 1 byte</code>, tempting the sender to transmit 1 byte.<br><strong>Fix — Clark's Solution:</strong> Receiver keeps advertising <code>Window = 0</code> until free space reaches at least <code>min(MSS, total_buffer / 2)</code>.",
        "<strong>Jacobson / Karels RTT &amp; Retransmission Timeout (RTO):</strong> Setting RTO too short causes spurious retransmissions and wastes bandwidth; setting it too long delays real packet recovery. TCP smooths measured round-trip times using an Exponential Weighted Moving Average:<br><code>SRTT = (1 − α) × SRTT + α × RTT_sample</code> (typically <code>α = 1/8</code>)<br><code>RTTVAR = (1 − β) × RTTVAR + β × |SRTT − RTT_sample|</code> (typically <code>β = 1/4</code>)<br><code>RTO = SRTT + 4 × RTTVAR</code>",
        "<strong>Karn's Algorithm (Retransmission Ambiguity):</strong> If a segment is sent, times out, and is retransmitted, when an ACK finally returns we do not know whether it acknowledges the original packet or the retry. <strong>Karn's rule:</strong> (1) Never update <code>SRTT</code> from retransmitted segments, and (2) Apply <strong>exponential backoff</strong> (double <code>RTO</code>) on consecutive timeouts until an un-retransmitted segment succeeds.",
        "<strong>High Bandwidth-Delay Product (LFNs), Window Scaling &amp; PAWS:</strong> TCP's 16-bit Window field caps unacknowledged data at <code>65,535 bytes</code>. On a 1 Gbps × 100 ms link, <code>BDP = 10^9 × 0.1 / 8 = 12.5 MB</code>! Without larger windows, TCP sits idle most of the time. The <strong>Window Scale option</strong> (negotiated in SYN) shifts the 16-bit window left up to 14 bits (max 1 GB), and <strong>PAWS (Protection Against Wrapped Sequence numbers)</strong> uses 32-bit Timestamps so 32-bit sequence numbers wrapping rapidly at multi-gigabit speeds cannot confuse old delayed segments for new ones."
      ],
      aiExpansion: {
        label: "Added by AI — Complete Performance Topic",
        html: "<p>While <code>Basics for Data Communications.pptx</code> covers physical-layer throughput/latency and <code>unit-5CN (1).pdf</code> introduces buffers, none of the 14 PPTs teach Nagle's algorithm, Clark's SWS fix, Jacobson RTT estimation, or Karn's algorithm. All exam concepts and calculations below are Added by AI.</p>"
      },
      diagrams: [
        {
          title: "Sender SWS vs. Nagle's Algorithm & Clark's Receiver SWS Fix",
          caption: "Left: Nagle batches interactive keystrokes while waiting for the first ACK. Right: Clark hides tiny 1-byte buffer openings behind rwnd=0 until half the buffer or 1 MSS frees up.",
          svg: `<svg viewBox="0 0 760 225" role="img" aria-label="Nagle algorithm batching small packets and Clark solution suppressing tiny window updates">
  <rect x="0" y="0" width="760" height="225" rx="14" fill="var(--svg-bg)"/>

  <!-- Left: Nagle -->
  <rect x="18" y="18" width="352" height="189" rx="12" fill="var(--svg-card)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
  <text x="194" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-blue-stroke)">Nagle's Algorithm (Sender Side)</text>
  <rect x="34" y="56" width="84" height="32" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)"/>
  <text x="76" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Send 'h'</text>
  <line x1="118" y1="72" x2="210" y2="72" stroke="var(--svg-blue-stroke)" stroke-width="2" marker-end="url(#u5-arr3)"/>
  <text x="164" y="65" text-anchor="middle" font-size="10" fill="var(--svg-muted)">in flight</text>

  <rect x="214" y="56" width="140" height="32" rx="6" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)"/>
  <text x="284" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Buffer 'e','l','l','o'</text>

  <line x1="214" y1="122" x2="122" y2="122" stroke="var(--svg-teal-stroke)" stroke-width="2" marker-end="url(#u5-arr3t)"/>
  <text x="168" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-teal-stroke)">ACK('h') arrives!</text>

  <rect x="34" y="144" width="320" height="44" rx="8" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)"/>
  <text x="194" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Transmit 1 packet with "ello" (1 header, 4 bytes)</text>
  <text x="194" y="180" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Turns 5 tiny 41B packets into 2 packets (disable via TCP_NODELAY)</text>

  <!-- Right: Clark -->
  <rect x="390" y="18" width="352" height="189" rx="12" fill="var(--svg-card)" stroke="var(--svg-purple-stroke)" stroke-width="1.8"/>
  <text x="566" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-purple-stroke)">Clark's Solution (Receiver Side)</text>

  <rect x="412" y="60" width="308" height="38" rx="6" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)"/>
  <text x="566" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-rose-stroke)">Buffer free &lt; min(MSS, Buffer/2)</text>
  <text x="566" y="92" text-anchor="middle" font-size="10" fill="var(--ink)">App read only 1 byte → Stay silent or keep rwnd = 0!</text>

  <rect x="412" y="114" width="308" height="38" rx="6" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)"/>
  <text x="566" y="131" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-teal-stroke)">Buffer free ≥ min(MSS, Buffer/2)</text>
  <text x="566" y="146" text-anchor="middle" font-size="10" fill="var(--ink)">NOW advertise real rwnd so sender ships a full segment</text>

  <text x="566" y="185" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Combined: Nagle + Clark eliminate Silly Window Syndrome</text>

  <defs>
    <marker id="u5-arr3" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-blue-stroke)"/></marker>
    <marker id="u5-arr3t" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-teal-stroke)"/></marker>
  </defs>
</svg>`
        }
      ],
      example: "<p><strong>Shuttle Bus Departure Analogy:</strong> Rather than running a 50-seat bus down a highway for every single passenger who walks up (Silly Window Syndrome), the driver leaves immediately with Passenger 1, collects everyone else arriving while that bus is on the road, and sends all queued riders together as soon as the bus gets back (Nagle's algorithm).</p>",
      numericals: [
        {
          question: "Added by AI — RTT & RTO Calculation: Before a measurement, SRTT = 100 ms and RTTVAR = 20 ms. A fresh ACK arrives with RTT_sample = 140 ms. Compute the new SRTT, RTTVAR, and RTO using Jacobson/Karels parameters (alpha = 1/8, beta = 1/4).",
          solution: "<ul><li><strong>Step 1 — Error/Deviation:</strong> <code>|SRTT − RTT_sample| = |100 − 140| = 40 ms</code>.</li><li><strong>Step 2 — Update RTTVAR:</strong> <code>RTTVAR_new = (1 − 1/4)×20 + (1/4)×40 = 15 + 10 = 25 ms</code>.</li><li><strong>Step 3 — Update SRTT:</strong> <code>SRTT_new = (1 − 1/8)×100 + (1/8)×140 = 87.5 + 17.5 = 105 ms</code>.</li><li><strong>Step 4 — Compute RTO:</strong> <code>RTO = SRTT_new + 4 × RTTVAR_new = 105 + 4×25 = 205 ms</code>.</li></ul>"
        },
        {
          question: "Added by AI — Bandwidth-Delay Product & Window Scaling: A 100 Mbps transcontinental TCP link has a 64 ms RTT. (a) What is the Bandwidth-Delay Product (BDP) in bytes? (b) Why does a classic 64 KB (65,535 B) TCP window under-utilize this link, and what minimum Window Scale shift count is needed?",
          solution: "<ul><li><strong>(a) BDP:</strong> <code>100 × 10^6 bps × 0.064 s = 6,400,000 bits = 800,000 bytes</code> (~781.25 KB).</li><li><strong>(b) Classic Utilization:</strong> At 65,535 B per RTT, throughput caps at <code>65,535 / 800,000 ≈ 8.2%</code> (~8.2 Mbps).</li><li><strong>(c) Minimum Window Scale (<code>wscale</code>):</strong> Since <code>65,535 × 2^S ≥ 800,000</code> → <code>2^S ≥ 12.21</code> → <strong><code>S = 4</code></strong> (<code>×16</code> gives up to <code>1,048,560 bytes</code>).</li></ul>"
        }
      ],
      keyPoints: [
        "Silly Window Syndrome wastes >95% bandwidth sending tiny payloads inside 40-byte TCP/IP headers.",
        "Nagle's Algorithm fixes sender-side SWS (disable with TCP_NODELAY for latency-sensitive gaming); Clark's Solution fixes receiver-side SWS.",
        "Karn's Algorithm forbids updating RTT samples from retransmitted packets and doubles RTO on timeouts.",
        "Window Scaling solves the 64 KB limit on high-BDP 'Long Fat Networks'."
      ],
      examQuestions: [
        { q: "What is Silly Window Syndrome, and how are its two causes solved?", a: "SWS occurs when tiny segments (like 1 byte of data inside a 40-byte TCP/IP header) repeatedly traverse a connection. Sender-side SWS is fixed by Nagle's algorithm (buffering small writes while one small segment is unACKed); receiver-side SWS is fixed by Clark's solution (advertising rwnd=0 until at least 1 MSS or half the buffer is free)." },
        { q: "What problem does Karn's algorithm solve in TCP timeout estimation?", a: "When a segment is retransmitted and an ACK arrives, the sender cannot tell whether the ACK corresponds to the first or second transmission. Karn's algorithm discards RTT samples for retransmitted segments and applies exponential backoff to RTO until a clean ACK returns." }
      ]
    },
    {
      id: "u5-tcp-header",
      sectionLabel: "TCP Protocol",
      title: "4. TCP Header Format, Control Flags & 3-Way / 4-Way Handshakes",
      importance: "High",
      coverage: "Full",
      sources: "unit-5CN (1).pdf Pages 13, 18–34",
      definition: "Transmission Control Protocol (TCP) is a connection-oriented, byte-stream, full-duplex reliable transport protocol whose 20-to-60-byte header carries byte sequence/acknowledgment numbers, sliding-window size, mandatory pseudo-header checksum, and 9 control flags governing connection setup and teardown.",
      steps: [
        "<strong>TCP Header Layout (20 Bytes Fixed + 0–40 Bytes Options, <code>unit-5CN.pdf</code> pp. 18–27):</strong><br>• <strong>Source Port (16b) &amp; Destination Port (16b):</strong> Endpoint application ports.<br>• <strong>Sequence Number (32b):</strong> Byte offset of the first payload byte in this segment (during <code>SYN</code>, carries the randomly chosen Initial Sequence Number, ISN, which consumes 1 ghost sequence number).<br>• <strong>Acknowledgment Number (32b):</strong> Next byte number the receiver expects next (cumulative ACK; valid when <code>ACK=1</code>).<br>• <strong>Data Offset / Header Length (4b):</strong> Header size in 32-bit words (min <code>5</code> = 20 B; max <code>15</code> = 60 B).<br>• <strong>Reserved (3b) &amp; Control Flags (9b):</strong> <code>NS</code> (ECN Nonce), <code>CWR</code> (Congestion Window Reduced), <code>ECE</code> (ECN Echo), <code>URG</code> (Urgent Pointer valid), <code>ACK</code> (Ack field valid), <code>PSH</code> (push straight to app), <code>RST</code> (abort connection immediately), <code>SYN</code> (synchronize sequence numbers), <code>FIN</code> (no more data from sender).<br>• <strong>Window Size (16b):</strong> Receiver's advertised buffer capacity (<code>rwnd</code>) in bytes.<br>• <strong>Checksum (16b):</strong> <em>Mandatory</em> error check over TCP header + payload + 12-byte IP pseudo-header.<br>• <strong>Urgent Pointer (16b):</strong> Offset from Seq# marking the end of urgent data when <code>URG=1</code>.<br>• <strong>Options (0–40B) + Padding:</strong> MSS, Window Scale, Selective ACK (SACK), Timestamps.",
        "<strong>3-Way Handshake (Connection Establishment, <code>unit-5CN.pdf</code> pp. 13, 28):</strong><br>1. <strong>SYN:</strong> Client picks random ISN (e.g., <code>Seq = 1000</code>), sets <code>SYN = 1</code> → enters <code>SYN-SENT</code>.<br>2. <strong>SYN + ACK:</strong> Server picks its own ISN (<code>Seq = 5000</code>), sets <code>SYN = 1, ACK = 1, Ack = 1001</code> → enters <code>SYN-RECEIVED</code>.<br>3. <strong>ACK:</strong> Client sends <code>ACK = 1, Seq = 1001, Ack = 5001</code> → both enter <code>ESTABLISHED</code>. Bidirectional byte streams are now open.",
        "<strong>4-Way Handshake (Graceful Half-Close Teardown, <code>unit-5CN.pdf</code> pp. 13, 29):</strong> Because TCP is full-duplex, closing A→B leaves B→A open until B also finishes:<br>1. Client sends <code>FIN=1</code> → waits in <code>FIN-WAIT-1</code>.<br>2. Server sends <code>ACK</code> (<code>CLOSE-WAIT</code>) while Client enters <code>FIN-WAIT-2</code> (B can still keep sending data!).<br>3. Server finishes and sends its own <code>FIN=1</code> → enters <code>LAST-ACK</code>.<br>4. Client sends final <code>ACK</code> and waits in <strong><code>TIME-WAIT</code> for <code>2 × MSL</code></strong> (Maximum Segment Lifetime, ~60–120 s) so any lost final ACK can be retried and stale old packets vanish before reusing the port."
      ],
      pptCorrection: {
        title: "Exam Clarification on TCP Reserved + Flags Bit Split (3+9 vs. 6+6)",
        html: "<p><code>unit-5CN (1).pdf</code> (Pages 19 &amp; 25–27) teaches the modern <strong>3-bit Reserved + 9-bit Control Flags</strong> layout (adding <code>NS</code>, <code>CWR</code>, and <code>ECE</code> for Explicit Congestion Notification). Classic textbooks (Tanenbaum/Forouzan quoting original RFC 793) write <strong>6-bit Reserved + 6-bit Flags</strong> (<code>URG, ACK, PSH, RST, SYN, FIN</code>). Note also that RFC 9293 later retired the experimental <code>NS</code> bit back to Reserved (giving <code>4 Reserved + 8 Flags</code>). In exams, state the 12 bits total = Reserved + Flags and highlight ECN's <code>CWR/ECE</code> alongside the 6 classic flags!</p>"
      },
      diagrams: [
        {
          title: "TCP Segment Header (20 Bytes Base + Options)",
          caption: "Bytes 0–19 form the mandatory 5-word TCP header (unit-5CN.pdf Page 19). Note Sequence/Ack track individual bytes, not segment counts.",
          svg: `<svg viewBox="0 0 760 310" role="img" aria-label="TCP 20-byte header layout with Source/Dest Ports, Sequence Number, Ack Number, Offset, 9 Flags, Window, Checksum, Urgent Pointer">
  <rect x="0" y="0" width="760" height="310" rx="14" fill="var(--svg-bg)"/>
  <text x="80" y="24" font-size="11" font-weight="700" fill="var(--svg-muted)">0</text>
  <text x="160" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">4</text>
  <text x="220" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">7</text>
  <text x="400" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">16</text>
  <text x="720" y="24" text-anchor="end" font-size="11" font-weight="700" fill="var(--svg-muted)">31 bits</text>

  <!-- Row 1 -->
  <rect x="80" y="34" width="320" height="42" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.5"/>
  <text x="240" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Source Port (16 bits)</text>
  <rect x="400" y="34" width="320" height="42" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.5"/>
  <text x="560" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Destination Port (16 bits)</text>

  <!-- Row 2 -->
  <rect x="80" y="80" width="640" height="42" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>
  <text x="400" y="100" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Sequence Number (32 bits)</text>
  <text x="400" y="115" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Byte index of first data byte (ISN when SYN=1)</text>

  <!-- Row 3 -->
  <rect x="80" y="126" width="640" height="42" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>
  <text x="400" y="146" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Acknowledgment Number (32 bits)</text>
  <text x="400" y="161" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Next byte sequence number expected (valid when ACK=1)</text>

  <!-- Row 4 -->
  <rect x="80" y="172" width="80" height="42" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/>
  <text x="120" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Offset</text>
  <text x="120" y="206" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">4b (5–15)</text>

  <rect x="160" y="172" width="60" height="42" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="190" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-muted)">Res</text>
  <text x="190" y="206" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">3b (0)</text>

  <rect x="220" y="172" width="180" height="42" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.5"/>
  <text x="310" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">9 Flags (unit-5CN)</text>
  <text x="310" y="205" text-anchor="middle" font-size="9" fill="var(--svg-purple-stroke)">NS CWR ECE | URG ACK PSH RST SYN FIN</text>

  <rect x="400" y="172" width="320" height="42" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/>
  <text x="560" y="191" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Window Size — rwnd (16 bits)</text>
  <text x="560" y="206" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Advertised free receiver buffer (bytes)</text>

  <!-- Row 5 -->
  <rect x="80" y="218" width="320" height="42" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.5"/>
  <text x="240" y="243" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">TCP Checksum (16b — Mandatory)</text>
  <rect x="400" y="218" width="320" height="42" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="560" y="243" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Urgent Pointer (16 bits)</text>

  <!-- Row 6 -->
  <rect x="80" y="264" width="640" height="34" fill="var(--svg-bg)" stroke="var(--svg-muted)" stroke-dasharray="5 3"/>
  <text x="400" y="285" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-muted)">Options (0–40 bytes: MSS, WScale, SACK, Timestamps) + Padding</text>
</svg>`
        },
        {
          title: "TCP 3-Way Handshake Setup & 4-Way FIN Teardown (unit-5CN.pdf Pages 13, 28–29)",
          caption: "Left: Synchronizing Initial Sequence Numbers (1000 & 5000). Right: Four-way half-close teardown ending with Client TIME-WAIT (2 × MSL).",
          svg: `<svg viewBox="0 0 760 250" role="img" aria-label="TCP 3-way SYN handshake and 4-way FIN teardown sequence diagrams">
  <rect x="0" y="0" width="760" height="250" rx="14" fill="var(--svg-bg)"/>

  <!-- Left: 3-Way Handshake -->
  <rect x="18" y="16" width="352" height="218" rx="12" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="194" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-blue-stroke)">3-Way Connection Setup</text>
  <line x1="76" y1="54" x2="76" y2="218" stroke="var(--svg-blue-stroke)" stroke-width="2.5"/>
  <text x="76" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Client</text>
  <line x1="312" y1="54" x2="312" y2="218" stroke="var(--svg-teal-stroke)" stroke-width="2.5"/>
  <text x="312" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Server</text>

  <line x1="76" y1="74" x2="306" y2="102" stroke="var(--svg-blue-stroke)" stroke-width="2" marker-end="url(#u5-arr4b)"/>
  <text x="194" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">1. SYN=1, Seq=1000</text>

  <line x1="312" y1="118" x2="82" y2="146" stroke="var(--svg-teal-stroke)" stroke-width="2" marker-end="url(#u5-arr4t)"/>
  <text x="194" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">2. SYN=1, ACK=1, Seq=5000, Ack=1001</text>

  <line x1="76" y1="162" x2="306" y2="188" stroke="var(--svg-blue-stroke)" stroke-width="2" marker-end="url(#u5-arr4b)"/>
  <text x="194" y="167" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">3. ACK=1, Seq=1001, Ack=5001</text>

  <rect x="114" y="198" width="160" height="24" rx="6" fill="var(--svg-teal-fill)"/>
  <text x="194" y="214" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-teal-stroke)">ESTABLISHED</text>

  <!-- Right: 4-Way FIN Teardown -->
  <rect x="390" y="16" width="352" height="218" rx="12" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="566" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-rose-stroke)">4-Way Graceful Close</text>
  <line x1="448" y1="54" x2="448" y2="218" stroke="var(--svg-blue-stroke)" stroke-width="2.5"/>
  <text x="448" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Client</text>
  <line x1="684" y1="54" x2="684" y2="218" stroke="var(--svg-teal-stroke)" stroke-width="2.5"/>
  <text x="684" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Server</text>

  <line x1="448" y1="68" x2="678" y2="90" stroke="var(--svg-rose-stroke)" stroke-width="2" marker-end="url(#u5-arr4r)"/>
  <text x="566" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">1. FIN (→ FIN-WAIT-1)</text>

  <line x1="684" y1="102" x2="454" y2="122" stroke="var(--svg-teal-stroke)" stroke-width="2" marker-end="url(#u5-arr4t)"/>
  <text x="566" y="106" text-anchor="middle" font-size="10.5" fill="var(--ink)">2. ACK (CLOSE-WAIT / FIN-WAIT-2)</text>

  <line x1="684" y1="140" x2="454" y2="160" stroke="var(--svg-rose-stroke)" stroke-width="2" marker-end="url(#u5-arr4r)"/>
  <text x="566" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">3. FIN (→ LAST-ACK)</text>

  <line x1="448" y1="172" x2="678" y2="192" stroke="var(--svg-blue-stroke)" stroke-width="2" marker-end="url(#u5-arr4b)"/>
  <text x="566" y="176" text-anchor="middle" font-size="10.5" fill="var(--ink)">4. ACK (TIME-WAIT 2×MSL → CLOSED)</text>

  <defs>
    <marker id="u5-arr4b" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-blue-stroke)"/></marker>
    <marker id="u5-arr4t" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-teal-stroke)"/></marker>
    <marker id="u5-arr4r" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-rose-stroke)"/></marker>
  </defs>
</svg>`
        }
      ],
      example: "<p><strong>Recorded Phone Call Analogy (`unit-5CN.pdf` p. 13):</strong> 'Hi, starting my counter at 1000' (<code>SYN</code>) → 'Heard 1000, expect 1001; my counter starts at 5000' (<code>SYN+ACK</code>) → 'Heard 5000, expect 5001' (<code>ACK</code>). During transfer, if Page 200 (100 lines long, 200–299) goes missing, the sender resends <code>Seq=200</code> and the receiver confirms <code>ACK=301</code> (next expected byte, wait—byte indices <code>200..299</code> lead to next expected byte <code>300</code>! Note: <code>unit-5CN.pdf</code> Page 13 diagram illustrates <code>Seq 200, len 100 → ACK 301</code> assuming 1-based byte numbering 201–300, whereas standard 0-indexed RFC 793 writes <code>Seq + len = 200 + 100 = 300</code>).</p>",
      numericals: [
        {
          question: "From unit-5CN.pdf Page 13 style trace: Client starts with SYN Seq=1000, Server replies SYN+ACK Seq=5000. After handshake finishes, Client sends two segments carrying 400 bytes and 600 bytes of HTTP data. Show the Seq and Ack numbers on both Client segments and the Server's cumulative ACK.",
          solution: "<p><strong>1. Handshake consumes 1 phantom byte per SYN:</strong> Client ISN 1000 → next byte <code>1001</code>; Server ISN 5000 → next expected <code>5001</code>.</p><p><strong>2. Client Segment 1 (400 bytes):</strong> <code>Seq = 1001</code>, <code>Ack = 5001</code> (carries bytes <code>1001..1400</code>).</p><p><strong>3. Client Segment 2 (600 bytes):</strong> <code>Seq = 1401</code>, <code>Ack = 5001</code> (carries bytes <code>1401..2000</code>).</p><p><strong>4. Server Cumulative ACK:</strong> Server has now received through byte <code>2000</code>, so it sends <code>Seq = 5001</code>, <strong><code>Ack = 2001</code></strong>.</p>"
        },
        {
          question: "Added by AI — Header Length Decoding: A captured TCP header starts with 13 bytes, and byte 12 (the Data Offset byte) is hex 0xA0. How many bytes are in the TCP header, and how many bytes are TCP Options?",
          solution: "<p>The high 4 bits of byte 12 hold <strong>Data Offset</strong>: <code>0xA = 10</code> (in 32-bit words).</p><p>Total TCP header length = <code>10 × 4 = 40 bytes</code>.</p><p>Options size = <code>40 − 20 (fixed header) = 20 bytes</code>.</p>"
        }
      ],
      keyPoints: [
        "TCP minimum header is 20 bytes (Data Offset = 5); maximum is 60 bytes (Data Offset = 15).",
        "SYN and FIN each consume 1 sequence number even when carrying zero data bytes; pure ACKs consume 0.",
        "4-way close is required because TCP connections are full-duplex—one side can close writing while still reading.",
        "TIME-WAIT (2 × MSL) ensures the final ACK reaches the server cleanly and old duplicate packets drain out."
      ],
      examQuestions: [
        { q: "Why does TCP use a 3-way handshake instead of a 2-way handshake?", a: "Both endpoints must independently synchronize their Initial Sequence Numbers (ISNs) and verify that the peer is alive and ready to receive before committing buffers; a 2-way handshake leaves old delayed connection requests ambiguous." },
        { q: "Why must the client stay in the TIME-WAIT state for 2 × MSL after sending the final ACK?", a: "First, if the final ACK is lost, the server retransmits its FIN and the client is still around to re-ACK it. Second, waiting 2 × MSL guarantees all delayed segments from this session expire before a new connection reuses the same port 4-tuple." }
      ]
    },
    {
      id: "u5-udp-header",
      sectionLabel: "UDP Protocol",
      title: "5. UDP Header Format, Characteristics & Applications",
      importance: "High",
      coverage: "Full",
      sources: "unit-5CN (1).pdf Pages 35–42",
      definition: "User Datagram Protocol (UDP) is a minimal, connectionless, unreliable Layer 4 protocol with a fixed 8-byte (64-bit) header containing only four 16-bit fields, trading guaranteed delivery and ordering for zero handshake latency and tiny overhead.",
      steps: [
        "<strong>Fixed 8-Byte (64-Bit) UDP Header (<code>unit-5CN.pdf</code> pp. 36–39):</strong> Unlike TCP's 20–60 byte header, UDP uses just four 16-bit fields:<br>1. <strong>Source Port (16 bits):</strong> Sender port; optional—may be set to <code>0</code> if no reply is expected.<br>2. <strong>Destination Port (16 bits):</strong> Target process port on the receiver.<br>3. <strong>Length (16 bits):</strong> Total size of <em>UDP Header (8 bytes) + Payload</em> in bytes. Minimum valid value = <strong>8 bytes</strong> (empty payload); maximum theoretical value = <code>65,535 bytes</code> (practical limit lower inside IPv4's 65,535-byte envelope).<br>4. <strong>Checksum (16 bits):</strong> Computed over the UDP header, payload, and IP pseudo-header. <em>Optional in IPv4</em> (<code>0</code> disables it), but <strong>mandatory in IPv6</strong> (since IPv6 removed its own L3 header checksum).",
        "<strong>Connectionless Message-Boundary Behavior:</strong> UDP preserves message boundaries (1 <code>sendto()</code> = 1 self-contained datagram), establishes no connection state, maintains no retransmission queue or flow/congestion control, and never stalls waiting for lost earlier packets (no head-of-line blocking).",
        "<strong>Why Applications Still Choose UDP (<code>unit-5CN.pdf</code> p. 42):</strong><br>• <strong>Live Streaming &amp; VoIP (e.g., live cricket match):</strong> Dropping one scratched video frame is vastly preferable to freezing the live broadcast for 500 ms waiting for a TCP retransmission.<br>• <strong>DNS Lookups:</strong> A single small UDP query + single reply avoids 3-way TCP handshake RTT overhead.<br>• <strong>DHCP &amp; SNMP &amp; Gaming &amp; QUIC (HTTP/3):</strong> Real-time multiplayer games and modern QUIC implement custom reliability/encryption directly in user space over UDP."
      ],
      diagrams: [
        {
          title: "UDP 8-Byte (64-Bit) Datagram Header (unit-5CN.pdf Page 36)",
          caption: "Only two 32-bit rows (8 bytes total). Minimum Length field = 8 (when payload is 0 bytes).",
          svg: `<svg viewBox="0 0 760 190" role="img" aria-label="UDP 8-byte header diagram with Source Port, Destination Port, Length, and Checksum">
  <rect x="0" y="0" width="760" height="190" rx="14" fill="var(--svg-bg)"/>
  <text x="80" y="24" font-size="11" font-weight="700" fill="var(--svg-muted)">0</text>
  <text x="400" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">16</text>
  <text x="720" y="24" text-anchor="end" font-size="11" font-weight="700" fill="var(--svg-muted)">31 bits</text>

  <text x="68" y="60" text-anchor="end" font-size="10.5" fill="var(--svg-muted)">0–3 B</text>
  <text x="68" y="106" text-anchor="end" font-size="10.5" fill="var(--svg-muted)">4–7 B</text>

  <rect x="80" y="34" width="320" height="44" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.6"/>
  <text x="240" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Source Port (16 bits)</text>
  <text x="240" y="70" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Optional (0 if no reply needed)</text>

  <rect x="400" y="34" width="320" height="44" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.6"/>
  <text x="560" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Destination Port (16 bits)</text>
  <text x="560" y="70" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Target receiver application</text>

  <rect x="80" y="82" width="320" height="44" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.6"/>
  <text x="240" y="102" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">UDP Length (16 bits)</text>
  <text x="240" y="118" text-anchor="middle" font-size="10" fill="var(--svg-muted)">8 bytes header + Data (min = 8)</text>

  <rect x="400" y="82" width="320" height="44" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.6"/>
  <text x="560" y="102" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">UDP Checksum (16 bits)</text>
  <text x="560" y="118" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Optional in IPv4; Mandatory in IPv6</text>

  <rect x="80" y="136" width="640" height="36" rx="8" fill="var(--svg-card)" stroke="var(--border)" stroke-dasharray="5 3"/>
  <text x="400" y="159" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-muted)">Application Payload (e.g., DNS Query, RTP Video Frame, DHCP Packet)</text>
</svg>`
        }
      ],
      example: "<p><strong>Live Cricket Match Streaming (<code>unit-5CN.pdf</code> p. 42):</strong> You are watching the final over live. One video packet from ball 4 drops due to Wi-Fi interference. If it used TCP, the video would freeze waiting to resend stale ball 4 while live ball 5 already happened. Using UDP, the app displays a tiny 1-frame glitch and plays live ball 5 on time.</p>",
      numericals: [
        {
          question: "From unit-5CN.pdf header decoding: The following hex dump shows a full 8-byte UDP header: CB 84 00 35 00 1C E2 17. Find (a) Source Port, (b) Destination Port and likely service, (c) Total UDP length, and (d) Payload data length.",
          solution: "<ul><li><strong>(a) Source Port:</strong> Bytes 0–1 = <code>0xCB84</code> = <code>12×4096 + 11×256 + 8×16 + 4 = 52,100</code> (an ephemeral client port!).</li><li><strong>(b) Destination Port:</strong> Bytes 2–3 = <code>0x0035</code> = <code>3×16 + 5 = 53</code> → <strong>DNS Server</strong>!</li><li><strong>(c) Total UDP Length:</strong> Bytes 4–5 = <code>0x001C</code> = <code>1×16 + 12 = 28 bytes</code>.</li><li><strong>(d) Payload Length:</strong> <code>28 − 8 (UDP header) = 20 bytes</code> of DNS message payload.</li></ul>"
        }
      ],
      tables: [
        {
          title: "TCP vs. UDP Head-to-Head Comparison (Exam Favorite)",
          headers: ["Feature", "TCP", "UDP"],
          rows: [
            ["Connection Type", "Connection-oriented (3-way handshake)", "Connectionless (no setup/teardown)"],
            ["Header Size", "20 to 60 bytes (variable)", "8 bytes (fixed)"],
            ["Reliability & Ordering", "Reliable, ordered, duplicate-free byte stream", "Unreliable, unordered datagrams"],
            ["Flow & Congestion Control", "Yes (rwnd + Slow Start/AIMD cwnd)", "None built-in"],
            ["Checksum", "Mandatory (IPv4 & IPv6)", "Optional in IPv4; mandatory in IPv6"],
            ["Speed / Overhead", "Higher overhead & latency", "Ultra-fast, minimal overhead"],
            ["Typical Protocols", "HTTP, HTTPS, FTP, SMTP, SSH", "DNS, DHCP, VoIP/RTP, Gaming, QUIC"]
          ]
        }
      ],
      keyPoints: [
        "UDP header is always 8 bytes: Source Port (16b), Dest Port (16b), Length (16b), Checksum (16b).",
        "UDP Length counts Header + Data, so its minimum legal value is 8.",
        "UDP checksum is optional in IPv4 (0 disables) but mandatory in IPv6.",
        "Choose UDP whenever timeliness beats retransmitting stale data (voice, video, DNS, DHCP)."
      ],
      examQuestions: [
        { q: "List the 4 fields of a UDP header with their sizes and state the minimum UDP Length value.", a: "Source Port (16 bits), Destination Port (16 bits), UDP Length (16 bits), and Checksum (16 bits)—totaling 8 bytes. Minimum Length = 8 bytes (header with 0 bytes of payload)." },
        { q: "Why is UDP preferred over TCP for DNS lookups and live audio/video calls?", a: "For tiny DNS lookups, TCP's 3-way handshake triples round-trip delay; for live audio/video, TCP retransmissions and congestion backoffs stall playback waiting for already-stale frames, whereas UDP keeps real-time jitter minimal." }
      ]
    },
    {
      id: "u5-net-congestion",
      sectionLabel: "Congestion & QoS",
      title: "6. Network-Assisted Congestion Control, Policies & QoS",
      importance: "High",
      coverage: "Full",
      sources: "unit-5CN (1).pdf Pages 43–69",
      definition: "Network congestion occurs when incoming packet demand exceeds router buffer or link capacity, multiplying queuing delay and packet drops until throughput collapses; Open-Loop prevention policies, Closed-Loop network feedback, and QoS traffic shaping/scheduling keep queues healthy.",
      steps: [
        "<strong>Traffic Descriptors &amp; Three Congestion Regimes (<code>unit-5CN.pdf</code> pp. 44–47):</strong> Traffic is characterized by <em>Average Data Rate</em>, <em>Peak Data Rate</em>, and <em>Maximum Burst Size</em>. As offered load rises:<br>1. <em>Normal Load:</em> Delay low, throughput scales linearly.<br>2. <em>Heavy Load:</em> Queues fill, queuing delay soars, some timeouts trigger retries.<br>3. <em>Buffer Overflow / Collapse:</em> Routers drop overflowing packets, retransmissions multiply offered load, and effective goodput crashes toward zero.",
        "<strong>Open-Loop Congestion Control (Prevention Before Sending, pp. 48–54):</strong><br>• <strong>Retransmission Policy:</strong> Smart timers avoid premature resends.<br>• <strong>Window Policy:</strong> Prefer Selective Repeat over Go-Back-N so 1 drop doesn't force resending N packets.<br>• <strong>Acknowledgment Policy:</strong> Cumulative ACKs save bandwidth.<br>• <strong>Discarding Policy:</strong> Drop less-important frames (e.g., non-critical audio padding) before critical frames.<br>• <strong>Admission Control:</strong> Refuse new virtual circuits if switches cannot guarantee resources.",
        "<strong>Closed-Loop Congestion Control (Feedback &amp; Removal, pp. 55–59):</strong><br>• <strong>Backpressure:</strong> Congested router tells upstream router to slow down, propagating node-by-node back toward the source.<br>• <strong>Choke Packet:</strong> Congested router directly mails a control warning (like ICMP Source Quench) straight to the source IP.<br>• <strong>Implicit Signaling:</strong> Source deduces congestion on its own from packet timeouts or sudden RTT spikes (TCP's default mode).<br>• <strong>Explicit Signaling:</strong> Routers set bits inside passing data packets—<strong>BECN</strong> (Backward ECN, flagged on packets heading toward source) or <strong>FECN</strong> (Forward ECN, flagged onward to receiver who echoes it back, as in modern IP ECN + TCP <code>ECE/CWR</code>).",
        "<strong>QoS Packet Scheduling &amp; Traffic Shaping (<code>unit-5CN.pdf</code> pp. 60–69):</strong><br>• <strong>Scheduling:</strong> <em>FIFO</em> (first-come, vulnerable to burst hogs), <em>Priority Queuing</em> (serves strict high-priority first, risks starving low priority), and <em>Weighted Fair Queuing (WFQ)</em> (rotates queues proportionally by weight without starvation).<br>• <strong>Leaky Bucket:</strong> Holds bursty arriving packets in a finite bucket and drains them at a <em>strictly constant rate</em>; packets arriving when full are discarded.<br>• <strong>Token Bucket:</strong> Generates tokens at constant rate <code>r</code> into a token bucket of capacity <code>B</code>. Unlike Leaky Bucket, idle periods save tokens up to <code>B</code>, permitting controlled bursts! <em>Traffic Shaping</em> delays excess traffic safely in buffers, whereas <em>Traffic Policing</em> immediately drops or marks excess traffic exceeding agreed contracts."
      ],
      diagrams: [
        {
          title: "Leaky Bucket (Constant Rate) vs. Token Bucket (Burst Capable) (unit-5CN.pdf pp. 65–69)",
          caption: "Leaky Bucket forces smooth fixed output regardless of idle periods. Token Bucket lets saved tokens release controlled bursts up to peak capacity.",
          svg: `<svg viewBox="0 0 760 235" role="img" aria-label="Leaky Bucket constant smoothing versus Token Bucket burst shaping">
  <rect x="0" y="0" width="760" height="235" rx="14" fill="var(--svg-bg)"/>

  <!-- Left: Leaky Bucket -->
  <rect x="18" y="18" width="352" height="199" rx="12" fill="var(--svg-card)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
  <text x="194" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-blue-stroke)">Leaky Bucket Shaping</text>
  <text x="194" y="64" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Bursty input (e.g., 12 pkts/s bursts)</text>
  <line x1="194" y1="70" x2="194" y2="88" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#u5-arr5)"/>

  <path d="M124,94 L140,162 L248,162 L264,94" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2.2"/>
  <text x="194" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Finite Packet Bucket</text>
  <text x="194" y="145" text-anchor="middle" font-size="10" fill="var(--svg-rose-stroke)">Full → Drop Overflow</text>

  <line x1="194" y1="162" x2="194" y2="184" stroke="var(--svg-teal-stroke)" stroke-width="2.5" marker-end="url(#u5-arr5t)"/>
  <text x="194" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-teal-stroke)">Strict Constant Output Rate (e.g., 3 pkts/s)</text>

  <!-- Right: Token Bucket -->
  <rect x="390" y="18" width="352" height="199" rx="12" fill="var(--svg-card)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
  <text x="566" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-amber-stroke)">Token Bucket Shaping</text>
  <text x="566" y="64" text-anchor="middle" font-size="10.5" fill="var(--ink)">Tokens added at rate r (max depth B)</text>
  <line x1="566" y1="70" x2="566" y2="88" stroke="var(--svg-amber-stroke)" stroke-width="2" marker-end="url(#u5-arr5a)"/>

  <rect x="466" y="94" width="200" height="68" rx="10" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2"/>
  <circle cx="515" cy="118" r="10" fill="var(--svg-card)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/>
  <text x="515" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">T</text>
  <circle cx="545" cy="118" r="10" fill="var(--svg-card)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/>
  <text x="545" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">T</text>
  <circle cx="575" cy="118" r="10" fill="var(--svg-card)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/>
  <text x="575" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">T</text>
  <circle cx="605" cy="118" r="10" fill="var(--svg-card)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/>
  <text x="605" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">T</text>
  <text x="566" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">1 token consumed per packet/byte</text>

  <text x="566" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-teal-stroke)">Allows short bursts if tokens saved!</text>
  <text x="566" y="202" text-anchor="middle" font-size="10" fill="var(--svg-muted)">No tokens → Queue (Shaping) or Drop (Policing)</text>

  <defs>
    <marker id="u5-arr5" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-stroke)"/></marker>
    <marker id="u5-arr5t" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-teal-stroke)"/></marker>
    <marker id="u5-arr5a" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-amber-stroke)"/></marker>
  </defs>
</svg>`
        }
      ],
      example: "<p><strong>Highway Toll Plaza Analogy (<code>unit-5CN.pdf</code> pp. 65, 69):</strong> A Leaky Bucket is a single-lane ramp metered by a green light flashing strictly once every 3 seconds—cars leave smoothly even if 20 arrived at once. Traffic Policing (PPT p. 69) is an ISP contract saying <em>'Agreed = 10 Mbps'</em>; when a user blasts 20 Mbps, the extra 10 Mbps is immediately dropped or downgraded.</p>",
      numericals: [
        {
          question: "From unit-5CN.pdf Page 65 (Leaky Bucket): A host has a Leaky Bucket of capacity 10 packets and constant output drain rate of 2 packets/sec. At t = 0 the bucket is empty, and a burst of 12 packets arrives instantly. What happens to the burst, and how long until the bucket empties?",
          solution: "<p><strong>At t = 0:</strong> Bucket holds a maximum of <strong>10 packets</strong>; therefore <code>12 − 10 = 2 packets</code> overflow immediately and are <strong>dropped</strong>.</p><p><strong>Drain time:</strong> The 10 buffered packets drain steadily at <code>2 packets/sec</code>, emptying completely after <strong><code>10 / 2 = 5 seconds</code></strong>.</p>"
        },
        {
          question: "Added by AI — Token Bucket Max Burst Time: A Token Bucket has capacity C = 500 KB, token arrival rate r = 200 KB/s, and is full when an application begins transmitting at its maximum interface speed M = 1000 KB/s. How long can the full-speed burst last, and how many bytes are sent during that burst?",
          solution: "<p>Using the standard Token Bucket maximum burst duration formula <code>S = C / (M − r)</code>:</p><ul><li><code>S = 500 KB / (1000 − 200) KB/s = 500 / 800 = 0.625 seconds</code>.</li><li><strong>Total data transmitted during burst:</strong> <code>M × S = 1000 KB/s × 0.625 s = 625 KB</code> (500 KB from saved bucket + 125 KB arriving while draining!).</li></ul>"
        }
      ],
      tables: [
        {
          title: "QoS Scheduling & Traffic Shaping Comparison",
          headers: ["Mechanism", "How It Works", "Key Strength / Trade-off"],
          rows: [
            ["FIFO Scheduling", "Transmits packets strictly in arrival order", "Simple, but bursty flows delay small VoIP packets"],
            ["Priority Queuing", "Drains high-priority queue before touching lower ones", "Great for voice, but risks starving low-priority traffic"],
            ["Weighted Fair Queuing (WFQ)", "Rotates queues proportionally to assigned weights", "No starvation + guaranteed bandwidth shares"],
            ["Leaky Bucket", "Queues bursts, drains at fixed rate", "Smooths bursts strictly; idle time cannot be saved"],
            ["Token Bucket", "Accumulates tokens up to capacity B", "Allows bounded bursts at full rate using saved credit"]
          ]
        }
      ],
      keyPoints: [
        "Open-loop prevents congestion beforehand; Closed-loop detects and relieves active congestion.",
        "Explicit congestion feedback uses BECN (backward toward source) or FECN (forward toward destination); Implicit feedback watches timeouts/loss.",
        "Leaky Bucket eliminates bursts completely; Token Bucket permits bursts capped by bucket size and max interface speed.",
        "Shaping buffers excess traffic cleanly; Policing drops or marks excess traffic immediately."
      ],
      examQuestions: [
        { q: "Distinguish between Leaky Bucket and Token Bucket algorithms.", a: "Leaky Bucket enforces a strictly constant output transmission rate regardless of how idle the link was beforehand. Token Bucket accumulates credits (tokens) during idle intervals up to bucket capacity B, allowing the host to send short controlled bursts faster than the average rate." },
        { q: "How does Traffic Shaping differ from Traffic Policing?", a: "Traffic Shaping buffers excess packets in a queue to delay and smooth them into the agreed rate, whereas Traffic Policing immediately drops or remarks out-of-contract packets without buffering." }
      ]
    },
    {
      id: "u5-tcp-congestion",
      sectionLabel: "TCP Congestion Window",
      title: "7. TCP Congestion Control: Slow Start, AIMD, Tahoe & Reno",
      importance: "High",
      coverage: "Missing",
      sources: "Added by AI (missing from unit-5CN (1).pdf)",
      definition: "TCP Congestion Control dynamically adjusts a sender-side Congestion Window (cwnd) using Slow Start exponential probing, Additive-Increase Multiplicative-Decrease (AIMD) linear growth, and loss-triggered backoff (Tahoe vs. Reno Fast Recovery) so flows share bottleneck links fairly without collapsing the network.",
      steps: [
        "<strong>Added by AI — The Effective Sending Window Rule:</strong> A TCP sender tracks two separate windows: the receiver's advertised buffer <strong><code>rwnd</code></strong> (Flow Control) and the sender's estimated network capacity <strong><code>cwnd</code></strong> (Congestion Control). At any instant, unacknowledged data in flight cannot exceed <strong><code>Effective Window = min(rwnd, cwnd)</code></strong>.",
        "<strong>Phase 1 — Slow Start (Exponential Growth while <code>cwnd &lt; ssthresh</code>):</strong> Despite its name, Slow Start ramps rapidly! Starting at an initial <code>cwnd</code> (e.g., 1 MSS in classic exams; 10 MSS in modern Linux), every new ACK received increases <code>cwnd</code> by <code>+1 MSS</code>. Sending 1 segment yields 1 ACK (<code>cwnd=2</code>); 2 ACKs give <code>cwnd=4</code>; 4 ACKs give <code>cwnd=8</code>—<strong>doubling every RTT</strong> until reaching the Slow Start Threshold (<code>ssthresh</code>) or hitting loss.",
        "<strong>Phase 2 — Congestion Avoidance / AIMD (Linear Growth once <code>cwnd ≥ ssthresh</code>):</strong> When <code>cwnd</code> crosses <code>ssthresh</code>, TCP shifts to cautious linear probing: every ACK adds <code>MSS × (MSS / cwnd)</code>, which sums to <strong><code>+1 MSS</code> per full RTT</strong> (Additive Increase).",
        "<strong>Phase 3 — Reacting to Mild vs. Severe Congestion (Tahoe vs. Reno):</strong><br>• <strong>Severe Loss — RTO Timeout:</strong> Network dropped everything; no ACKs are arriving. Both <strong>TCP Tahoe</strong> and <strong>TCP Reno</strong> set <code>ssthresh = max(cwnd / 2, 2 MSS)</code> and crash <strong><code>cwnd = 1 MSS</code></strong> back into Slow Start.<br>• <strong>Mild Loss — 3 Duplicate ACKs (Fast Retransmit):</strong> Three identical duplicate ACKs prove later segments are still reaching the destination, so only one packet was lost!<br>&nbsp;&nbsp– <strong>TCP Tahoe:</strong> Treats 3 duplicate ACKs identically to a timeout → resets <code>cwnd = 1 MSS</code> (Slow Start).<br>&nbsp;&nbsp– <strong>TCP Reno (Fast Recovery):</strong> Retransmits the missing segment immediately without waiting for timeout, sets <code>ssthresh = cwnd / 2</code>, and sets <strong><code>cwnd = ssthresh (+ 3 MSS inflation)</code></strong>—staying in Congestion Avoidance instead of dropping all the way to 1!"
      ],
      aiExpansion: {
        label: "Added by AI — Essential Exam Topic",
        html: "<p>Even though <code>unit-5CN (1).pdf</code> only covers network-level QoS and Leaky/Token buckets, Slow Start, AIMD, <code>ssthresh</code>, and the Tahoe-vs-Reno numerical sawtooth trace are among the most frequently asked CSE306 Unit V End-Term exam questions.</p>"
      },
      diagrams: [
        {
          title: "TCP Tahoe vs. TCP Reno Sawtooth Behavior (cwnd vs. Transmission Rounds)",
          caption: "Both grow exponentially (Slow Start) until ssthresh, then linearly (+1 MSS/RTT). At 3 duplicate ACKs, Reno halves cwnd cleanly (Fast Recovery), whereas Tahoe plunges to 1 MSS.",
          svg: `<svg viewBox="0 0 760 250" role="img" aria-label="TCP Tahoe vs TCP Reno congestion window sawtooth graph showing Slow Start, Congestion Avoidance, 3 duplicate ACKs, and timeout">
  <rect x="0" y="0" width="760" height="250" rx="14" fill="var(--svg-bg)"/>

  <!-- Axes -->
  <line x1="72" y1="205" x2="720" y2="205" stroke="var(--ink)" stroke-width="2"/>
  <line x1="72" y1="25" x2="72" y2="205" stroke="var(--ink)" stroke-width="2"/>
  <text x="396" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Transmission Rounds (RTTs)</text>
  <text x="26" y="115" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)" transform="rotate(-90 26 115)">cwnd (MSS)</text>

  <!-- Initial ssthresh line -->
  <line x1="72" y1="120" x2="360" y2="120" stroke="var(--svg-amber-stroke)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="155" y="112" font-size="10.5" font-weight="700" fill="var(--svg-amber-stroke)">initial ssthresh = 8</text>

  <!-- Slow Start (rounds 1..4) 1->2->4->8 -->
  <polyline points="85,192 135,178 185,155 235,120" fill="none" stroke="var(--svg-blue-stroke)" stroke-width="3"/>
  <!-- Congestion Avoidance 8..12 -->
  <polyline points="235,120 355,68" fill="none" stroke="var(--svg-blue-stroke)" stroke-width="3"/>
  <text x="155" y="175" font-size="10" font-weight="700" fill="var(--svg-blue-stroke)">Slow Start (×2)</text>
  <text x="295" y="75" font-size="10" font-weight="700" fill="var(--svg-blue-stroke)">AIMD (+1)</text>

  <!-- Event 1: 3 Duplicate ACKs at cwnd=12 -->
  <circle cx="355" cy="68" r="5" fill="var(--svg-rose-stroke)"/>
  <text x="355" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--svg-rose-stroke)">3 Dup ACKs (cwnd=12)</text>

  <!-- Reno Fast Recovery (drops to 6, then linear to 10) -->
  <line x1="355" y1="68" x2="355" y2="138" stroke="var(--svg-teal-stroke)" stroke-width="2.5" stroke-dasharray="4 3"/>
  <polyline points="355,138 510,88" fill="none" stroke="var(--svg-teal-stroke)" stroke-width="3"/>
  <text x="455" y="96" font-size="10.5" font-weight="800" fill="var(--svg-teal-stroke)">TCP Reno (cwnd → 6)</text>

  <!-- Tahoe drop at same event (drops to 1, slow start to 6) -->
  <line x1="355" y1="138" x2="355" y2="192" stroke="var(--svg-purple-stroke)" stroke-width="2" stroke-dasharray="4 3"/>
  <polyline points="355,192 405,176 445,156 480,138 510,126" fill="none" stroke="var(--svg-purple-stroke)" stroke-width="2.5"/>
  <text x="435" y="188" font-size="10" font-weight="700" fill="var(--svg-purple-stroke)">TCP Tahoe (cwnd → 1)</text>

  <!-- Event 2: Timeout at Reno cwnd=10 -> both drop to 1 -->
  <circle cx="510" cy="88" r="5" fill="var(--svg-rose-stroke)"/>
  <text x="530" y="68" font-size="10.5" font-weight="800" fill="var(--svg-rose-stroke)">Timeout (cwnd=10 → ssthresh=5)</text>
  <line x1="510" y1="88" x2="510" y2="192" stroke="var(--svg-rose-stroke)" stroke-width="2.2" stroke-dasharray="4 3"/>
  <polyline points="510,192 560,178 605,156 645,144 695,128" fill="none" stroke="var(--svg-blue-stroke)" stroke-width="3"/>
  <text x="635" y="176" font-size="10" font-weight="700" fill="var(--ink)">Both reset cwnd=1 on Timeout</text>
</svg>`
        }
      ],
      example: "<p><strong>Highway Speed-Testing Analogy:</strong> Starting out in Slow Start, you double your speed each minute (10 → 20 → 40 → 80 km/h) until hitting the caution sign (<code>ssthresh = 80</code>). Then you edge up gently (+5 km/h per minute). If one car taps its brakes ahead (3 duplicate ACKs), Reno cuts speed in half (to 40) and cruises smoothly; if traffic stops dead (Timeout), everyone drops to 1st gear (<code>cwnd = 1</code>).</p>",
      numericals: [
        {
          question: "Added by AI — Classic Exam Trace (Tahoe vs. Reno): MSS = 1 KB, initial ssthresh = 8 KB, initial cwnd = 1 KB. Assume a 3-duplicate-ACK loss occurs at Transmission Round 6, and a Timeout occurs at Round 9. Trace cwnd (in KB) from Round 1 to Round 11 under (a) TCP Tahoe and (b) TCP Reno (ignoring +3 inflation).",
          solution: "<p><strong>Rounds 1–6 (identical for both):</strong></p><ul><li>Round 1: <code>1 KB</code> (Slow Start) → Round 2: <code>2 KB</code> → Round 3: <code>4 KB</code> → Round 4: <code>8 KB</code> (hits <code>ssthresh=8</code>, switch to AIMD!)</li><li>Round 5: <code>9 KB</code> → Round 6: <code>10 KB</code> → <strong>3 Dup ACKs detected!</strong> New <code>ssthresh = 10 / 2 = 5 KB</code>.</li></ul><p><strong>(a) TCP Tahoe (Rounds 7–11):</strong></p><ul><li>Round 7: <code>cwnd = 1 KB</code> (resets!) → Round 8: <code>2 KB</code> → Round 9: <code>4 KB</code> → <strong>Timeout!</strong> <code>ssthresh = max(4/2, 2) = 2 KB</code> → Round 10: <code>1 KB</code> → Round 11: <code>2 KB</code>.</li></ul><p><strong>(b) TCP Reno (Rounds 7–11):</strong></p><ul><li>Round 7: <strong><code>cwnd = ssthresh = 5 KB</code></strong> (Fast Recovery, stays linear!) → Round 8: <code>6 KB</code> → Round 9: <code>7 KB</code> → <strong>Timeout!</strong> <code>ssthresh = floor(7/2) = 3 KB</code> (or 3.5 KB) → Round 10: <code>1 KB</code> → Round 11: <code>2 KB</code>.</li></ul>"
        }
      ],
      tables: [
        {
          title: "TCP Tahoe vs. TCP Reno Reaction Summary",
          headers: ["Loss Trigger", "TCP Tahoe Action", "TCP Reno Action"],
          rows: [
            ["3 Duplicate ACKs (Mild)", "ssthresh = cwnd/2; cwnd = 1 MSS (Slow Start)", "Fast Retransmit + Fast Recovery: ssthresh = cwnd/2; cwnd = ssthresh"],
            ["RTO Timeout (Severe)", "ssthresh = cwnd/2; cwnd = 1 MSS (Slow Start)", "ssthresh = cwnd/2; cwnd = 1 MSS (Slow Start)"]
          ]
        }
      ],
      keyPoints: [
        "Effective TCP Window = min(rwnd, cwnd).",
        "Slow Start doubles cwnd per RTT until cwnd ≥ ssthresh; Congestion Avoidance (AIMD) adds +1 MSS per RTT.",
        "Timeout resets cwnd to 1 MSS in BOTH Tahoe and Reno.",
        "Only 3 Duplicate ACKs trigger Reno's Fast Recovery (halving cwnd cleanly instead of resetting to 1)."
      ],
      examQuestions: [
        { q: "Compare how TCP Tahoe and TCP Reno respond to 3 duplicate ACKs.", a: "Both set ssthresh = cwnd / 2 and retransmit the missing segment immediately. TCP Tahoe resets cwnd all the way down to 1 MSS and restarts Slow Start, whereas TCP Reno enters Fast Recovery by setting cwnd = ssthresh (plus 3 MSS) and continues linearly." },
        { q: "Why does TCP double cwnd during Slow Start instead of increasing linearly from the beginning?", a: "Ramping linearly from 1 MSS on a high-bandwidth connection would waste many RTTs under-utilizing available capacity. Doubling every RTT discovers available link bandwidth logarithmically fast until reaching ssthresh." }
      ]
    }
  ]
};
