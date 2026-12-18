window.CSE306_UNITS = window.CSE306_UNITS || {};

window.CSE306_UNITS[3] = {
  unitNumber: 3,
  title: "Unit III: MAC Sublayer & Network Layer IP Addressing",
  subtitle: "Multiple Access Protocols (ALOHA, CSMA, CSMA/CD, CSMA/CA, Controlled Access, Channelization), Ethernet (IEEE 802.3), Classful & Classless (CIDR) IPv4 Addressing, and Subnetting (FLSM & VLSM).",
  ready: true,
  courseOutcome: "CO3 — Utilize IP addressing in network setup and use of multiple access protocols in network",
  topics: [
    {
      id: "u3-mac-protocols",
      sectionLabel: "MAC Sublayer",
      title: "1. Multiple Access Protocols (ALOHA, CSMA, CSMA/CD & Channel Sharing)",
      importance: "High",
      coverage: "Full",
      sources: "MAC.pptx (S1–41, including speaker notes)",
      definition:
        "Multiple Access Control (MAC) protocols coordinate how multiple devices share a single broadcast/shared communication channel without talking over each other—like managing 70 students sharing 1 microphone—divided into Random Access, Controlled Access, and Channelization.",
      steps: [
        "<strong>1. LLC vs. MAC Sublayers (MAC.pptx Slides 3–5):</strong> IEEE divides the Data Link Layer into two sublayers:<br>• <strong>Logical Link Control (LLC — Upper):</strong> Interfaces with the Network layer, identifies upper protocols (IPv4, IPv6), handles flow control and error detection (not correction).<br>• <strong>Media Access Control (MAC — Lower):</strong> Controls access to the shared physical medium, prevents/handles collisions, and identifies LAN devices with 48-bit MAC addresses.",
        "<strong>2. Random Access Protocols — ALOHA (Slides 7–19):</strong> No station is superior and no central controller grants permission; stations compete and wait a random <em>backoff time</em> if frames collide.<br>• <strong>Pure ALOHA:</strong> A station transmits immediately whenever it has a frame. Because frames can overlap partially at either end, the <strong>vulnerable time = <code>2 × T_fr</code></strong>. Backoff: increment attempt counter <code>K</code> (abort if <code>K &gt; K_max = 15</code>), pick random <code>R ∈ [0, 2^K − 1]</code>, wait <code>T_B = R × T_p</code> (or <code>R × T_fr</code>). Throughput: <code>S = G × e^(−2G)</code>, giving maximum efficiency <strong><code>S_max = 0.184 (18.4%)</code> at <code>G = 0.5</code></strong>.<br>• <strong>Slotted ALOHA:</strong> Time is divided into synchronized equal slots of 1 frame duration <code>T_fr</code>. A station can start sending <em>only at a slot boundary</em>. Frames either collide completely or don't collide at all, cutting the vulnerable period in half (<code>2T → T</code>). Throughput: <code>S = G × e^(−G)</code>, doubling maximum efficiency to <strong><code>S_max = 0.368 (36.8%)</code> at <code>G = 1</code></strong>.",
        "<strong>3. CSMA — Carrier Sense Multiple Access (Slides 20–27):</strong> 'Look before you cross'—sense the channel first; if idle transmit, if busy defer. <em>Why can collisions STILL occur in CSMA?</em> Because signals take non-zero <strong>propagation delay</strong> to travel across a wire (Slide 24 hallway analogy): Station B senses idle simply because A's signal hasn't reached B yet!<br>Three persistence strategies when a station wants to send:<br>• <strong>1-Persistent CSMA:</strong> Continuously senses when busy and grabs the channel immediately (probability 1) the instant it goes idle. Low delay, but multiple waiting stations pounce simultaneously → high collisions.<br>• <strong>Non-Persistent CSMA:</strong> If busy, stops listening and waits a <em>random</em> time before sensing again. Far fewer collisions, but wastes idle channel capacity and increases delay.<br>• <strong>p-Persistent CSMA:</strong> For slotted channels. When idle at a slot boundary, transmits with probability <code>p</code> and defers to the next slot with probability <code>(1 − p)</code> (e.g., <code>p = 0.7</code> means 70% chance to send now, 30% wait)—balancing collisions vs. delay.",
        "<strong>4. CSMA/CD — Collision Detection (Slides 22, 28):</strong> Used in classic shared wired Ethernet. A station senses <em>before</em> and <em>while</em> transmitting. The moment a collision is detected (energy/voltage spike), it <strong>immediately aborts transmission</strong> (saving wasted time!), sends a brief <strong>jamming signal</strong> so all stations know a collision occurred, increments <code>K</code> (abort if <code>K &gt; 15</code>), and runs <strong>Binary Exponential Backoff</strong> (pick random <code>R ∈ [0, 2^K − 1]</code>, wait <code>T_B</code>) before retrying.",
        "<strong>5. CSMA/CA — Collision Avoidance (Slides 22, 29):</strong> Used in wireless LANs (Wi-Fi) where stations cannot easily hear collisions while transmitting. When the channel goes idle, the station waits an <strong>Interframe Space (IFS)</strong>, checks it is still idle, picks a random <code>R ∈ [0, 2^K − 1]</code> inside the Contention Window, counts down <code>R</code> idle slots (pausing if busy), transmits, and waits for an ACK.",
        "<strong>6. Controlled Access Protocols (Slides 30–36):</strong> Eliminate collisions completely using turns:<br>• <strong>Reservation (Slot Booking):</strong> Stations reserve future data slots in a reservation frame beforehand (like railway seat booking).<br>• <strong>Polling:</strong> One master controller asks each station in turn ('calling roll numbers'). Simple, collision-free, but wastes time polling idle nodes and creates a single point of failure.<br>• <strong>Token Passing:</strong> A special permission frame ('token' / passing the mic) circulates in a fixed order; only the token holder transmits. Fair and collision-free, though many stations add delay and a lost token halts communication.",
        "<strong>7. Channelization (Slides 37–41):</strong> Shares the channel continuously by splitting a resource:<br>• <strong>FDMA:</strong> Splits bandwidth into distinct frequency bands (e.g., 100, 110, 120 MHz radio stations).<br>• <strong>TDMA:</strong> Splits time into repeating cyclic slots on the same frequency.<br>• <strong>CDMA:</strong> All users share the <em>same</em> time and <em>same</em> frequency simultaneously using unique orthogonal codes."
      ],
      aiExpansion: {
        label: "Added by AI — CSMA/CD Minimum Frame Size Requirement",
        html: `<p>For a sender using CSMA/CD to guarantee it detects a collision <em>before</em> finishing a frame, the frame transmission time <code>T_fr</code> must be at least twice the worst-case one-way propagation delay <code>T_p</code> (so a colliding signal from the farthest node returns before the last bit leaves):</p>
        <div class="formula-pill">T_fr ≥ 2 × T_p &nbsp;⟹&nbsp; Minimum Frame Size L_min = 2 × Bandwidth × T_p = 2 × BW × (d / v)</div>
        <p>This is why classic 10-Mbps IEEE 802.3 Ethernet (max span ~2500 m with repeaters, RTT ≈ 51.2 μs) enforces a <strong>minimum frame size of 512 bits (64 bytes)</strong>!</p>`
      },
      diagrams: [
        {
          title: "ALOHA Throughput Curve (Slides 17, 19) & CSMA/CD Operation (Slides 24, 28)",
          caption: "Left: Slotted ALOHA doubles peak throughput (36.8% vs 18.4%). Right: Why propagation delay causes collisions and how CSMA/CD handles them.",
          svg: `<svg viewBox="0 0 760 245" width="760" height="245" role="img" aria-label="ALOHA throughput comparison and CSMA/CD propagation delay collision">
            <rect x="0" y="0" width="760" height="245" rx="12" fill="var(--svg-bg)"/>

            <!-- Left: ALOHA S vs G -->
            <rect x="14" y="14" width="346" height="217" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="187" y="36" text-anchor="middle" font-size="12.5" font-weight="750" fill="var(--ink)">ALOHA Throughput S vs. Load G</text>
            <line x1="54" y1="194" x2="334" y2="194" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <line x1="54" y1="56" x2="54" y2="194" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <text x="194" y="216" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Offered Load G (frames / frame time)</text>
            <text x="30" y="128" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)" transform="rotate(-90 30 128)">Throughput S</text>

            <!-- Slotted ALOHA curve peak at G=1 (x=154, y=74) -->
            <path d="M54,194 Q112,70 154,74 T324,180" fill="none" stroke="var(--svg-teal-stroke)" stroke-width="3"/>
            <circle cx="154" cy="74" r="4.5" fill="var(--svg-teal-stroke)"/>
            <text x="218" y="72" font-size="10.5" font-weight="750" fill="var(--svg-teal-stroke)">Slotted: S_max = 0.368 (G=1)</text>

            <!-- Pure ALOHA curve peak at G=0.5 (x=104, y=134) -->
            <path d="M54,194 Q82,130 104,134 T324,191" fill="none" stroke="var(--svg-rose-stroke)" stroke-width="2.8"/>
            <circle cx="104" cy="134" r="4.5" fill="var(--svg-rose-stroke)"/>
            <text x="196" y="138" font-size="10.5" font-weight="750" fill="var(--svg-rose-stroke)">Pure: S_max = 0.184 (G=0.5)</text>

            <!-- Right: CSMA/CD Propagation Collision -->
            <rect x="376" y="14" width="370" height="217" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="561" y="36" text-anchor="middle" font-size="12.5" font-weight="750" fill="var(--ink)">CSMA/CD: Collision Detection &amp; Backoff</text>
            <line x1="418" y1="54" x2="418" y2="206" stroke="var(--svg-stroke)" stroke-width="2"/>
            <line x1="704" y1="54" x2="704" y2="206" stroke="var(--svg-stroke)" stroke-width="2"/>
            <text x="418" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Station A</text>
            <text x="704" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Station B</text>

            <text x="470" y="70" font-size="10" fill="var(--svg-blue-stroke)" font-weight="700">t0: A senses idle, starts sending</text>
            <line x1="418" y1="76" x2="704" y2="128" stroke="var(--svg-blue-stroke)" stroke-width="2.2"/>
            <text x="640" y="92" text-anchor="middle" font-size="10" fill="var(--svg-amber-stroke)" font-weight="700">t1: B still senses idle!</text>
            <line x1="704" y1="98" x2="418" y2="150" stroke="var(--svg-amber-stroke)" stroke-width="2.2"/>

            <circle cx="561" cy="113" r="10" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="2"/>
            <text x="561" y="117" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-rose-stroke)">!</text>
            <text x="561" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-rose-stroke)">Collision! Both abort + send Jam Signal</text>
            <rect x="440" y="182" width="242" height="32" rx="6" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1"/>
            <text x="561" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Wait random R ∈ [0, 2^K−1] × Slot, retry</text>
          </svg>`
        }
      ],
      example:
        "<p><strong>Classroom Microphone Analogy (MAC.pptx Slides 1, 11, 13, 30):</strong><br>• <em>Pure ALOHA:</em> 70 students shout answers whenever they want → chaos.<br>• <em>Slotted ALOHA:</em> Teacher claps every 2 seconds and says 'start speaking ONLY on the clap' → half as many overlaps.<br>• <em>CSMA:</em> Listen if someone is already speaking before you talk.<br>• <em>CSMA/CD:</em> If two people start talking simultaneously across a big room, both stop mid-sentence and wait a random count.<br>• <em>Polling / Token Passing:</em> Teacher calls roll numbers one by one, or only the student holding the mic may speak.</p>",
      numericals: [
        {
          question: "Numerical 1 (Pure vs. Slotted ALOHA Throughput): A shared 10-Mbps channel transmits 1000-bit frames. Find the maximum throughput in frames/sec and bps for (a) Pure ALOHA (at G = 0.5) and (b) Slotted ALOHA (at G = 1). Also find Pure ALOHA throughput when G = 1.",
          solution:
            "<span class='formula-pill'>Pure: S = G · e^(−2G) &nbsp;|&nbsp; Slotted: S = G · e^(−G)</span><br>• Channel frame capacity = <code>10,000,000 / 1000 = 10,000 frames/s</code>.<br>• <strong>(a) Pure ALOHA (G = 0.5):</strong> <code>S = 0.5 × e^(−1) = 0.184</code> → <code>18.4% × 10,000 = 1,840 frames/s = 1.84 Mbps</code>.<br>• <strong>(b) Slotted ALOHA (G = 1):</strong> <code>S = 1 × e^(−1) = 0.368</code> → <code>36.8% × 10,000 = 3,680 frames/s = 3.68 Mbps</code>.<br>• <strong>Pure ALOHA at G = 1:</strong> <code>S = 1 × e^(−2) = 0.135</code> (13.5%, showing overload collapses Pure ALOHA!)."
        },
        {
          question: "Numerical 2 (Added by AI — CSMA/CD Minimum Frame Size): A CSMA/CD network runs at 10 Mbps over a 2 km cable with propagation speed 2 × 10⁸ m/s. What is the minimum frame size in bits and bytes?",
          solution:
            "• One-way propagation delay: <code>Tp = Distance / Speed = 2000 / (2 × 10⁸) = 10⁻⁵ s = 10 μs</code>.<br>• Minimum transmission time: <code>T_fr ≥ 2 × Tp = 20 μs</code>.<br>• Minimum frame size: <code>L_min = BW × 2Tp = 10⁷ bps × 20 × 10⁻⁶ s = 200 bits = 25 bytes</code>."
        }
      ],
      tables: [
        {
          title: "Channelization Comparison: FDMA vs. TDMA vs. CDMA (MAC.pptx Slide 41)",
          headers: ["Method", "Separated By", "Transmit at Same Time?", "Simple Example", "Exam Memory Cue"],
          rows: [
            ["FDMA", "Frequency bands", "Yes (different frequencies)", "Different FM radio stations", "F = Frequency"],
            ["TDMA", "Time slots", "No (rotating time turns)", "One mic, fixed turns", "T = Time"],
            ["CDMA", "Unique orthogonal codes", "Yes (same time & frequency)", "Different code patterns", "C = Code"]
          ]
        },
        {
          title: "CSMA Persistence Strategies Comparison (MAC.pptx Slides 20–27)",
          headers: ["Method", "Behavior When Channel Is Busy", "Probability When Idle", "Trade-Off"],
          rows: [
            ["1-Persistent", "Senses continuously until idle", "1.0 (transmits immediately)", "Lowest wait, highest collision risk"],
            ["Non-Persistent", "Waits random time, then senses again", "1.0 when sensed idle", "Fewer collisions, wastes idle channel time"],
            ["p-Persistent", "Senses continuously until idle slot", "p (defers with 1 − p)", "Tunable balance between delay and collisions"]
          ]
        }
      ],
      keyPoints: [
        "Pure ALOHA: vulnerable time 2T, S = G e^(−2G), max S = 0.184 at G = 0.5.",
        "Slotted ALOHA: vulnerable time T, S = G e^(−G), max S = 0.368 at G = 1.",
        "CSMA still suffers collisions due to non-zero propagation delay; CSMA/CD detects them, sends a jamming signal, and runs Binary Exponential Backoff (K_max = 15).",
        "CSMA/CA is used in wireless networks (waits IFS + random contention window slots)."
      ],
      examQuestions: [
        {
          q: "Q1. Why do collisions still occur in CSMA even though every station senses the channel before transmitting?",
          a: "Because electromagnetic signals take non-zero propagation time to cross the medium. Station B can sense the channel as idle even after Station A has started transmitting, because A's signal has not reached B yet—so both transmit and collide."
        },
        {
          q: "Q2. Compare Pure ALOHA and Slotted ALOHA in terms of synchronization, vulnerable period, and maximum efficiency.",
          a: "Pure ALOHA needs no clock synchronization, has a vulnerable time of 2T, and achieves max throughput 18.4% (at G=0.5). Slotted ALOHA synchronizes transmissions to equal time slots, halves the vulnerable time to T, and doubles max throughput to 36.8% (at G=1)."
        },
        {
          q: "Q3. Contrast 1-Persistent, Non-Persistent, and p-Persistent CSMA.",
          a: "1-Persistent continuously listens when busy and transmits immediately (p=1) when idle (fast, high collisions). Non-Persistent backs off for a random interval when busy before sensing again (fewer collisions, higher delay). p-Persistent transmits at an idle slot with probability p and defers with 1−p."
        }
      ]
    },

    {
      id: "u3-ethernet",
      sectionLabel: "MAC Sublayer",
      title: "2. Ethernet Protocol (IEEE 802.3)",
      importance: "Medium",
      coverage: "Partial",
      sources: "MAC.pptx (S42–48, speaker notes on S43–45) · Plus Added by AI (IEEE 802.3 Frame Format)",
      definition:
        "Ethernet (standardized under IEEE 802.3) is the dominant wired Local Area Network (LAN) technology that encapsulates packets into Ethernet frames and delivers them locally using 48-bit MAC addresses over twisted-pair, fiber-optic, or coaxial cables.",
      steps: [
        "<strong>1. Core Ethernet Specifications (MAC.pptx Slides 42–44):</strong><br>• <strong>Standard:</strong> <code>IEEE 802.3</code>.<br>• <strong>Media:</strong> Twisted-pair (UTP/STP), fiber-optic, and (historically) coaxial cable.<br>• <strong>MAC Address (Slide 44):</strong> Every Ethernet interface has a hardware-assigned <strong>48-bit (6-byte)</strong> address written as 6 hex pairs (e.g., <code>00:1A:2B:3C:4D:5E</code>). <em>Exam reminder from Slide 44 speaker note:</em> Do not confuse <strong>48-bit MAC addresses</strong> (Data Link layer) with <strong>32-bit IPv4 addresses</strong> (Network layer)!",
        "<strong>2. Historical Shared Ethernet vs. Modern Switched Ethernet (Slide 43 &amp; Note):</strong><br>• <em>Outdated misconception to avoid:</em> Classic shared-medium half-duplex Ethernet (coax bus / passive hubs) required <strong>CSMA/CD</strong> because all hosts shared one collision domain.<br>• <em>Modern Ethernet:</em> Uses point-to-point <strong>full-duplex switched links</strong>. Because each switch link has separate send/receive pairs and its own dedicated collision domain, <strong>collisions normally do not occur</strong> and CSMA/CD is not needed.",
        "<strong>3. How Switched Ethernet Works in 6 Steps (Slides 45–48):</strong><br>1. <em>Data Creation:</em> An application creates data.<br>2. <em>Encapsulation:</em> Data Link Layer wraps Network packet inside an Ethernet frame.<br>3. <em>MAC Addressing:</em> Frame carries Source MAC and Destination MAC.<br>4. <em>Transmission:</em> Frame travels over the cable to the switch.<br>5. <em>Switch Learning &amp; Lookup:</em> Switch inspects the <em>Source MAC</em> to record <code>MAC → Port</code> in its MAC address table, then checks the <em>Destination MAC</em>.<br>6. <em>Directed Delivery:</em> Switch forwards the frame <strong>only</strong> out the port connected to the destination (instead of flooding every port like a hub)."
      ],
      aiExpansion: {
        label: "Added by AI — IEEE 802.3 Frame Format & Ethernet Generations",
        html: `<p><code>MAC.pptx</code> omits the detailed fields inside an IEEE 802.3 Ethernet frame and speed generations—both frequently appear in exams:</p>
        <ul>
          <li><strong>Preamble (7 bytes):</strong> Alternating <code>10101010...</code> bits to synchronize the receiver's clock.</li>
          <li><strong>SFD — Start Frame Delimiter (1 byte):</strong> Pattern <code>10101011</code> marking the exact start of the frame.</li>
          <li><strong>Destination MAC (6 bytes) &amp; Source MAC (6 bytes):</strong> 48-bit hardware addresses (<code>FF:FF:FF:FF:FF:FF</code> = broadcast).</li>
          <li><strong>Length / EtherType (2 bytes):</strong> Values <code>≤ 1500</code> give payload length (802.3); values <code>≥ 0x0600</code> identify upper protocol (e.g., <code>0x0800</code> = IPv4, <code>0x0806</code> = ARP, <code>0x86DD</code> = IPv6).</li>
          <li><strong>Data / Payload (46 to 1500 bytes):</strong> Network layer packet. If shorter than 46 bytes, padding is added so the total frame reaches at least <strong>64 bytes</strong>!</li>
          <li><strong>FCS / CRC-32 (4 bytes):</strong> 32-bit Cyclic Redundancy Check for error detection. (Total frame excluding Preamble/SFD = <strong>64 to 1518 bytes</strong>).</li>
        </ul>`
      },
      diagrams: [
        {
          title: "IEEE 802.3 Ethernet Frame Structure (Added by AI) & Switched Delivery (MAC.pptx S45)",
          caption: "Standard 64–1518 byte Ethernet frame layout (excluding 8-byte Preamble + SFD) and switch MAC-table forwarding.",
          svg: `<svg viewBox="0 0 760 205" width="760" height="205" role="img" aria-label="IEEE 802.3 Ethernet frame fields and switch forwarding">
            <rect x="0" y="0" width="760" height="205" rx="12" fill="var(--svg-bg)"/>
            <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">IEEE 802.3 Ethernet Frame Format</text>

            <g font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink)">
              <rect x="18" y="42" width="76" height="48" rx="4" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
              <text x="56" y="63">Preamble</text><text x="56" y="80" font-size="10" fill="var(--svg-muted)">7 Bytes</text>

              <rect x="96" y="42" width="52" height="48" rx="4" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
              <text x="122" y="63">SFD</text><text x="122" y="80" font-size="10" fill="var(--svg-muted)">1 Byte</text>

              <rect x="150" y="42" width="102" height="48" rx="4" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
              <text x="201" y="63">Dest MAC</text><text x="201" y="80" font-size="10" fill="var(--svg-stroke)">6 Bytes</text>

              <rect x="254" y="42" width="102" height="48" rx="4" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
              <text x="305" y="63">Source MAC</text><text x="305" y="80" font-size="10" fill="var(--svg-stroke)">6 Bytes</text>

              <rect x="358" y="42" width="84" height="48" rx="4" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
              <text x="400" y="63">Type / Len</text><text x="400" y="80" font-size="10" fill="var(--svg-stroke)">2 Bytes</text>

              <rect x="444" y="42" width="212" height="48" rx="4" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
              <text x="550" y="63">Payload (Data + Padding)</text><text x="550" y="80" font-size="10" fill="var(--svg-stroke)">46 – 1500 Bytes</text>

              <rect x="658" y="42" width="84" height="48" rx="4" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.8"/>
              <text x="700" y="63">CRC / FCS</text><text x="700" y="80" font-size="10" fill="var(--svg-stroke)">4 Bytes</text>
            </g>

            <!-- Span brackets -->
            <line x1="150" y1="106" x2="742" y2="106" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <text x="446" y="124" text-anchor="middle" font-size="11.5" font-weight="750" fill="var(--ink)">Frame Size = 64 Bytes (min) to 1518 Bytes (max) — Overhead = 18 Bytes</text>

            <!-- Switch MAC Table mini box -->
            <rect x="18" y="142" width="724" height="48" rx="8" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.4"/>
            <text x="380" y="162" text-anchor="middle" font-size="11.5" font-weight="750" fill="var(--ink)">Switch Learning Rule (Slide 45): Inspects Source MAC → saves (MAC, Port) in MAC Table</text>
            <text x="380" y="179" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Checks Dest MAC → forwards ONLY out target port (if unknown/broadcast, floods all other ports)</text>
          </svg>`
        }
      ],
      example:
        "<p><strong>Real-Life Office Switch:</strong> When PC1 (<code>AA:..:01</code> on Port 1) sends a frame to PC3 (<code>CC:..:03</code> on Port 3), the switch records <code>AA:..:01 → Port 1</code> and forwards the frame exclusively out Port 3—so PC2 and PC4 never see it and can transmit simultaneously in full-duplex without collisions.</p>",
      tables: [
        {
          title: "Ethernet Generations (Added by AI)",
          headers: ["Standard", "Common Name", "Speed", "Typical Medium / Duplex"],
          rows: [
            ["IEEE 802.3", "Standard Ethernet (10BASE-T / 10BASE2)", "10 Mbps", "Coax / Cat 3 UTP (Half-duplex CSMA/CD)"],
            ["IEEE 802.3u", "Fast Ethernet (100BASE-TX)", "100 Mbps", "Cat 5 UTP / Fiber (Switched Full-duplex)"],
            ["IEEE 802.3ab / z", "Gigabit Ethernet (1000BASE-T)", "1 Gbps", "Cat 5e/6 UTP (4 pairs) or Fiber"],
            ["IEEE 802.3ae", "10 Gigabit Ethernet (10GBASE)", "10 Gbps", "Cat 6A UTP or Fiber (Full-duplex only)"]
          ]
        }
      ],
      keyPoints: [
        "Ethernet is IEEE 802.3 and uses 48-bit (6-byte) hexadecimal MAC addresses.",
        "Old shared Ethernet used half-duplex + CSMA/CD; modern switched Ethernet is full-duplex with separate collision domains.",
        "Ethernet frame size (excluding 8B Preamble/SFD) is 64 bytes minimum to 1518 bytes maximum (46–1500B payload + 18B header/FCS)."
      ],
      examQuestions: [
        {
          q: "Q1. Why does modern switched Ethernet rarely use CSMA/CD?",
          a: "Because each device connects via a dedicated full-duplex twisted-pair or fiber link to a switch port. Every port forms its own collision domain with separate transmit and receive paths, so collisions cannot occur."
        },
        {
          q: "Q2. State the size of an Ethernet MAC address and list the main fields of an IEEE 802.3 frame.",
          a: "A MAC address is 48 bits (6 bytes). The IEEE 802.3 frame contains Preamble (7B), SFD (1B), Destination MAC (6B), Source MAC (6B), Length/Type (2B), Data + Padding (46–1500B), and CRC/FCS (4B)."
        }
      ]
    },

    {
      id: "u3-ip-addressing",
      sectionLabel: "Network Layer: IP Addressing",
      title: "3. IP Addressing — Classful & Classless (CIDR)",
      importance: "High",
      coverage: "Full",
      sources: "Network layer.pptx (S1–14) · Lecture5-6-7.pdf (pp. 36–38)",
      definition:
        "An IPv4 address is a unique 32-bit logical identifier written as four 8-bit octets (0–255) separated by dots, divided into a Network ID and Host ID using either fixed class boundaries (Classful) or a flexible /prefix length (Classless / CIDR).",
      steps: [
        "<strong>1. IPv4 Structure (Network layer.pptx Slides 2–4):</strong> IPv4 uses 32 bits = 4 octets of 8 bits each (e.g., <code>192.168.10.25</code> = <code>11000000.10101000.00001010.00011001</code>). Each address splits into a <strong>Network ID</strong> (identifies the network) and a <strong>Host ID</strong> (identifies a device on that network).",
        "<strong>2. Classful Addressing — Classes A to E (Slides 5–10):</strong><br>• <strong>Class A (First bit <code>0</code>):</strong> Octet 1 = <code>1–126</code>, Default Mask <code>255.0.0.0</code> (8-bit Net / 24-bit Host). Networks = <code>2⁷ − 2 = 126</code>; Hosts/network = <code>2²⁴ − 2 = 16,777,214</code> (large orgs).<br>• <strong>Class B (First bits <code>10</code>):</strong> Octet 1 = <code>128–191</code>, Default Mask <code>255.255.0.0</code> (16b Net / 16b Host). Networks = <code>2¹⁴ = 16,384</code>; Hosts/network = <code>2¹⁶ − 2 = 65,534</code> (medium orgs).<br>• <strong>Class C (First bits <code>110</code>):</strong> Octet 1 = <code>192–223</code>, Default Mask <code>255.255.255.0</code> (24b Net / 8b Host). Networks = <code>2²¹ = 2,097,152</code>; Hosts/network = <code>2⁸ − 2 = 254</code> (small orgs).<br>• <strong>Class D (First bits <code>1110</code>):</strong> <code>224.0.0.0 – 239.255.255.255</code> → <strong>Multicasting</strong> (no Net/Host split).<br>• <strong>Class E (First bits <code>1111</code>):</strong> <code>240.0.0.0 – 255.255.255.255</code> → <strong>Research &amp; Experimental</strong>.",
        "<strong>3. Why Classful Failed &amp; Classless CIDR (Slides 11–14):</strong> Classful addressing wasted millions of IPs (an org needing 500 hosts couldn't fit in Class C's 254, so it got a Class B with 65,534!). <strong>CIDR (Classless Inter-Domain Routing)</strong> drops rigid classes and writes <code>IP / PrefixLength</code> (e.g., <code>192.168.1.0/24</code>):<br>• First <code>n</code> bits = Network ID; remaining <code>32 − n</code> bits = Host ID.<br>• <strong>Usable Hosts Formula:</strong> <code>2^(host bits) − 2</code> (subtracting 1 reserved Network Address and 1 reserved Broadcast Address).<br>• <strong>CIDR Advantages (S14):</strong> Efficient IP utilization, less wastage, flexible block sizes, supports subnetting and route aggregation (supernetting)."
      ],
      aiExpansion: {
        label: "Added by AI — Reserved Loopback, Private IPv4 (RFC 1918) & Route Aggregation",
        html: `<ul>
          <li><strong>Why Class A stops at 126 instead of 127:</strong> <code>0.0.0.0/8</code> is reserved for 'this network' / default route, and <code>127.0.0.0/8</code> (e.g., <code>127.0.0.1</code>) is reserved for <strong>loopback testing</strong>—that's why Class A has <code>2⁷ − 2 = 126</code> usable networks!</li>
          <li><strong>Private IPv4 Ranges (RFC 1918 — non-routable on public Internet, used with NAT):</strong><br>
          – Class A Private: <code>10.0.0.0 – 10.255.255.255</code> (<code>10.0.0.0/8</code>)<br>
          – Class B Private: <code>172.16.0.0 – 172.31.255.255</code> (<code>172.16.0.0/12</code>)<br>
          – Class C Private: <code>192.168.0.0 – 192.168.255.255</code> (<code>192.168.0.0/16</code>)</li>
          <li><strong>Supernetting / Route Aggregation:</strong> Combining contiguous smaller blocks (e.g., four <code>/24</code> networks: <code>198.16.0.0/24</code> through <code>198.16.3.0/24</code>) into one summarized entry <code>198.16.0.0/22</code> shrinks global BGP routing tables!</li>
        </ul>`
      },
      diagrams: [
        {
          title: "Classful Leading-Bit Structure & CIDR /n Prefix Division (Network layer.pptx S3–12)",
          caption: "Class boundaries are fixed by leading bits; CIDR lets the prefix boundary /n sit at any bit from 0 to 32.",
          svg: `<svg viewBox="0 0 760 225" width="760" height="225" role="img" aria-label="IPv4 Classful A-E bit map and CIDR prefix division">
            <rect x="0" y="0" width="760" height="225" rx="12" fill="var(--svg-bg)"/>
            <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">32-Bit IPv4 Address: Classful vs. Classless (CIDR)</text>

            <g font-family="monospace" font-size="11.5" font-weight="700" fill="var(--ink)">
              <text x="30" y="56">Class A (1–126)</text>
              <rect x="175" y="40" width="34" height="24" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)"/><text x="192" y="56" text-anchor="middle">0</text>
              <rect x="209" y="40" width="110" height="24" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)"/><text x="264" y="56" text-anchor="middle">Net (7b)</text>
              <rect x="319" y="40" width="415" height="24" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)"/><text x="526" y="56" text-anchor="middle">Host ID (24 bits) → /8</text>

              <text x="30" y="88">Class B (128–191)</text>
              <rect x="175" y="72" width="46" height="24" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)"/><text x="198" y="88" text-anchor="middle">10</text>
              <rect x="221" y="72" width="228" height="24" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)"/><text x="335" y="88" text-anchor="middle">Net (14b)</text>
              <rect x="449" y="72" width="285" height="24" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)"/><text x="591" y="88" text-anchor="middle">Host ID (16 bits) → /16</text>

              <text x="30" y="120">Class C (192–223)</text>
              <rect x="175" y="104" width="56" height="24" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)"/><text x="203" y="120" text-anchor="middle">110</text>
              <rect x="231" y="104" width="352" height="24" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)"/><text x="407" y="120" text-anchor="middle">Net (21b)</text>
              <rect x="583" y="104" width="151" height="24" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)"/><text x="658" y="120" text-anchor="middle">Host (8b) /24</text>

              <text x="30" y="152">Class D / E (224–255)</text>
              <rect x="175" y="136" width="76" height="24" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)"/><text x="213" y="152" text-anchor="middle">1110/1111</text>
              <rect x="251" y="136" width="483" height="24" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)"/><text x="492" y="152" text-anchor="middle">Multicast (D: 224–239) / Experimental (E: 240–255)</text>

              <text x="30" y="194" fill="var(--svg-rose-stroke)">CIDR (/n)</text>
              <rect x="175" y="176" width="380" height="28" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/><text x="365" y="194" text-anchor="middle">Network Prefix = n bits</text>
              <rect x="555" y="176" width="179" height="28" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2"/><text x="644" y="194" text-anchor="middle">Host = (32 − n) bits</text>
            </g>
          </svg>`
        }
      ],
      example:
        "<p><strong>Apartment Building Analogy:</strong> In an IPv4 address like <code>192.168.10.25/24</code>, the Network ID (<code>192.168.10</code>) is like the street and building number, while the Host ID (<code>25</code>) is the flat number inside that building. Every computer in the same building shares the same Network ID so routers know which building to deliver to first.</p>",
      numericals: [
        {
          question: "Numerical 1 (Classful Identification — Network layer.pptx S6–8): For IP addresses (a) 23.45.100.20, (b) 172.16.25.100, and (c) 192.168.10.20, identify the Class, Default Mask, Network ID, and Host ID.",
          solution:
            "• <strong>(a) 23.45.100.20:</strong> First octet 23 ∈ [1–126] → <strong>Class A</strong>, Mask <code>255.0.0.0</code>, Net ID = <code>23</code>, Host ID = <code>45.100.20</code>.<br>• <strong>(b) 172.16.25.100:</strong> First octet 172 ∈ [128–191] → <strong>Class B</strong>, Mask <code>255.255.0.0</code>, Net ID = <code>172.16</code>, Host ID = <code>25.100</code>.<br>• <strong>(c) 192.168.10.20:</strong> First octet 192 ∈ [192–223] → <strong>Class C</strong>, Mask <code>255.255.255.0</code>, Net ID = <code>192.168.10</code>, Host ID = <code>20</code>."
        },
        {
          question: "Numerical 2 (CIDR Block Analysis — Added by AI): Given a host IP 192.168.5.77/27, find: (a) Subnet Mask, (b) Total & Usable IP addresses, (c) Network Address, (d) Broadcast Address, and (e) Usable Host Range.",
          solution:
            "• <strong>(a) Subnet Mask:</strong> 27 ones followed by 5 zeros = <code>11111111.11111111.11111111.11100000</code> = <strong><code>255.255.255.224</code></strong>.<br>• <strong>(b) Address Count:</strong> Host bits = <code>32 − 27 = 5</code> → Total IPs = <code>2⁵ = 32</code> (block size = 32), Usable Hosts = <code>32 − 2 = 30</code>.<br>• <strong>(c) Network Address:</strong> Multiples of 32 in 4th octet: 0, 32, 64, 96... Since 77 lies in [64, 95], Network Address = <strong><code>192.168.5.64</code></strong>.<br>• <strong>(d) Broadcast Address:</strong> Last address of block = <strong><code>192.168.5.95</code></strong>.<br>• <strong>(e) Usable Range:</strong> <strong><code>192.168.5.65</code> to <code>192.168.5.94</code></strong>."
        }
      ],
      tables: [
        {
          title: "Summary of Classful IPv4 Addressing (Network layer.pptx Slide 10)",
          headers: ["Class", "First Bit(s)", "First Octet Range", "Default Mask", "Networks / Hosts per Net", "Purpose"],
          rows: [
            ["A", "0", "1 – 126", "255.0.0.0 (/8)", "126 nets / 16,777,214 hosts", "Large organizations"],
            ["B", "10", "128 – 191", "255.255.0.0 (/16)", "16,384 nets / 65,534 hosts", "Medium organizations"],
            ["C", "110", "192 – 223", "255.255.255.0 (/24)", "2,097,152 nets / 254 hosts", "Small networks / LANs"],
            ["D", "1110", "224 – 239", "N/A", "N/A", "Multicasting"],
            ["E", "1111", "240 – 255", "N/A", "N/A", "Research / Experimental"]
          ]
        }
      ],
      keyPoints: [
        "IPv4 addresses are 32 bits (4 octets, each 0–255); 127.x.x.x is reserved for loopback.",
        "CIDR writes IP/prefix; Host bits = 32 − prefix; Usable hosts = 2^(32−prefix) − 2.",
        "The first IP in any block is the Network Address; the last IP (all host bits = 1) is the Direct Broadcast Address."
      ],
      examQuestions: [
        {
          q: "Q1. Why do we subtract 2 when calculating usable host addresses in an IPv4 subnet (2^h − 2)?",
          a: "Because two addresses in every subnet are reserved: the first address (all host bits = 0) identifies the Network/Subnet itself, and the last address (all host bits = 1) is the Direct Broadcast Address for that subnet."
        },
        {
          q: "Q2. How many usable hosts can a /22 CIDR network support, and what is its subnet mask?",
          a: "Host bits = 32 − 22 = 10. Usable hosts = 2¹⁰ − 2 = 1024 − 2 = 1022 hosts. Subnet mask = 255.255.252.0."
        }
      ]
    },

    {
      id: "u3-subnetting",
      sectionLabel: "Network Layer: IP Addressing",
      title: "4. Subnetting Examples (FLSM & VLSM)",
      importance: "High",
      coverage: "Partial",
      sources: "Network layer.pptx (S15–21) · Plus Added by AI (Multi-subnet FLSM & True VLSM)",
      definition:
        "Subnetting divides one large IP network into multiple smaller sub-networks (subnets) by borrowing bits from the Host ID portion to form a Subnet ID—either with equal-sized masks (FLSM) or tailored unequal masks (VLSM) to reduce IP wastage.",
      steps: [
        "<strong>1. Why Subnet? (Network layer.pptx Slides 15–16):</strong> Instead of putting 4 college departments (CS, ECE, Mechanical, Civil) in one giant broadcast domain—causing heavy traffic, congestion, and poor security—subnetting isolates departments, eases administration, and improves security.",
        "<strong>2. How Subnetting Works (S16, S19):</strong> You <strong>borrow <code>k</code> bits from the Host ID</strong> to create <code>2^k</code> subnets. Each subnet has its own unique Subnet ID, leaving <code>h − k</code> host bits per subnet.",
        "<strong>3. Fixed Length Subnetting (FLSM) vs. Variable Length Subnetting (VLSM) (S17–18):</strong><br>• <strong>FLSM (Fixed Length Subnet Mask):</strong> All subnets are the <em>exact same size</em>, hold equal numbers of hosts, and share the <em>same subnet mask</em>.<br>• <strong>VLSM (Variable Length Subnet Mask):</strong> Subnets have <em>different sizes</em>, unequal host capacities, and <em>different subnet masks</em>—ideal when one department needs 100 hosts while a router-to-router link only needs 2!",
        "<strong>4. PPT Worked Example (`200.1.2.0` → 2 Subnets, Slides 18–21):</strong> Class C network <code>200.1.2.0/24</code> (8 host bits). Borrow <strong>1 bit</strong> (<code>2¹ = 2</code> subnets), leaving 7 host bits:<br>• Borrowed bit = <code>0</code> → <strong>Subnet 1:</strong> <code>200.1.2.00000000 = 200.1.2.0/25</code>, Range <code>[200.1.2.0 – 200.1.2.127]</code>, Usable = <code>2⁷ − 2 = 126</code> hosts, Direct Broadcast = <code>200.1.2.127</code>.<br>• Borrowed bit = <code>1</code> → <strong>Subnet 2:</strong> <code>200.1.2.10000000 = 200.1.2.128/25</code>, Range <code>[200.1.2.128 – 200.1.2.255]</code>, Usable = <code>126</code> hosts, Direct Broadcast = <code>200.1.2.255</code>.<br>• <em>Note:</em> Limited Broadcast for any local subnet is <code>255.255.255.255</code>."
      ],
      pptCorrection: {
        title: "Network layer.pptx Slides 18–21 Mislabeled VLSM Heading",
        html: `<p>Slide 18 defines <em>Variable Length Subnetting (VLSM)</em> ("subnets are not of same size / do not have equal number of hosts / do not have same subnet mask"), and then immediately runs the <code>200.1.2.0</code> two-equal-<code>/25</code>-subnets example across Slides 18–21. Because both subnets have 128 addresses and identical <code>/25</code> masks (<code>255.255.255.128</code>), that example is actually <strong>Fixed Length Subnetting (FLSM)</strong>! A genuine unequal-size VLSM worked numerical is provided below.</p>`
      },
      aiExpansion: {
        label: "Added by AI — Golden Rule for True VLSM Design",
        html: `<p>When solving <strong>VLSM</strong> questions in exams or labs (like your CSE306 RIPv2/static VLSM practicals): <strong>Always sort required subnets from LARGEST host count to SMALLEST</strong> before assigning address blocks! Assigning a small subnet first fragments the address space and causes blocks to overlap or fail to align on power-of-2 boundaries.</p>`
      },
      diagrams: [
        {
          title: "FLSM (Equal /25 Split from PPT) vs. True VLSM (/25, /26, /27, /30) (Added by AI)",
          caption: "FLSM cuts 256 addresses into equal chunks; VLSM carves custom power-of-2 blocks without wasting IPs.",
          svg: `<svg viewBox="0 0 760 220" width="760" height="220" role="img" aria-label="FLSM equal subnetting vs VLSM variable length subnetting">
            <rect x="0" y="0" width="760" height="220" rx="12" fill="var(--svg-bg)"/>

            <!-- FLSM -->
            <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">1. FLSM: 200.1.2.0/24 Split Into 2 Equal /25 Subnets (PPT Slides 19–21)</text>
            <rect x="24" y="38" width="356" height="44" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
            <text x="202" y="57" text-anchor="middle" font-size="12" font-weight="750" fill="var(--ink)">Subnet 1: 200.1.2.0/25 (Bit = 0)</text>
            <text x="202" y="74" text-anchor="middle" font-size="10.5" fill="var(--svg-stroke)">.0 – .127 (126 hosts · Mask 255.255.255.128)</text>

            <rect x="380" y="38" width="356" height="44" rx="6" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
            <text x="558" y="57" text-anchor="middle" font-size="12" font-weight="750" fill="var(--ink)">Subnet 2: 200.1.2.128/25 (Bit = 1)</text>
            <text x="558" y="74" text-anchor="middle" font-size="10.5" fill="var(--svg-stroke)">.128 – .255 (126 hosts · Mask 255.255.255.128)</text>

            <!-- VLSM -->
            <text x="380" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">2. True VLSM (Added by AI): 192.168.1.0/24 for 100, 50, 25, and 2 Hosts</text>
            <rect x="24" y="130" width="356" height="54" rx="6" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
            <text x="202" y="152" text-anchor="middle" font-size="12" font-weight="750" fill="var(--ink)">Dept A (100): /25</text>
            <text x="202" y="170" text-anchor="middle" font-size="10.5" fill="var(--svg-stroke)">.0 – .127 (126 usable)</text>

            <rect x="380" y="130" width="178" height="54" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
            <text x="469" y="152" text-anchor="middle" font-size="11.5" font-weight="750" fill="var(--ink)">Dept B (50): /26</text>
            <text x="469" y="170" text-anchor="middle" font-size="10" fill="var(--svg-stroke)">.128 – .191 (62)</text>

            <rect x="558" y="130" width="94" height="54" rx="6" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
            <text x="605" y="152" text-anchor="middle" font-size="11" font-weight="750" fill="var(--ink)">C (25): /27</text>
            <text x="605" y="170" text-anchor="middle" font-size="9.5" fill="var(--svg-stroke)">.192–.223</text>

            <rect x="652" y="130" width="30" height="54" rx="4" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.8"/>
            <text x="667" y="154" text-anchor="middle" font-size="9" font-weight="750" fill="var(--ink)">WAN</text>
            <text x="667" y="168" text-anchor="middle" font-size="8.5" fill="var(--svg-stroke)">/30</text>

            <rect x="682" y="130" width="54" height="54" rx="4" fill="var(--svg-card)" stroke="var(--border-strong)" stroke-dasharray="4 3"/>
            <text x="709" y="160" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Free</text>
            <text x="380" y="205" text-anchor="middle" font-size="10.5" font-weight="650" fill="var(--svg-muted)">VLSM saves .228–.255 for future expansion instead of wasting whole /25 blocks!</text>
          </svg>`
        }
      ],
      example:
        "<p><strong>College Departments Example (Slide 15 expanded):</strong> A college building receives <code>192.168.10.0/24</code> and needs 4 subnets (CS, ECE, Mechanical, Civil). Borrowing 2 host bits creates <code>2² = 4</code> equal <code>/26</code> subnets of 64 total (62 usable) IPs each—keeping each department's traffic isolated!</p>",
      numericals: [
        {
          question: "Numerical 1 (Multi-Subnet FLSM — Added by AI): Divide 192.168.10.0/24 into 4 equal subnets (CS, ECE, Mech, Civil). List the Subnet ID, Subnet Mask, Usable Host Range, and Broadcast Address for all 4 subnets.",
          solution:
            "Need 4 subnets → <code>2^k ≥ 4</code> → borrow <strong>k = 2 bits</strong>. New prefix = <code>24 + 2 = /26</code>. Mask = <code>255.255.255.192</code>. Block size = <code>2⁶ = 64</code> (62 usable hosts each).<br>• <strong>Subnet 1 (CS):</strong> Net <code>192.168.10.0/26</code> | Usable <code>.1 – .62</code> | Broadcast <code>.63</code><br>• <strong>Subnet 2 (ECE):</strong> Net <code>192.168.10.64/26</code> | Usable <code>.65 – .126</code> | Broadcast <code>.127</code><br>• <strong>Subnet 3 (Mech):</strong> Net <code>192.168.10.128/26</code> | Usable <code>.129 – .190</code> | Broadcast <code>.191</code><br>• <strong>Subnet 4 (Civil):</strong> Net <code>192.168.10.192/26</code> | Usable <code>.193 – .254</code> | Broadcast <code>.255</code>"
        },
        {
          question: "Numerical 2 (True Unequal-Size VLSM — Added by AI): Allocate subnets from 192.168.1.0/24 for: Dept A = 100 hosts, Dept B = 50 hosts, Dept C = 25 hosts, and a Router point-to-point link = 2 hosts.",
          solution:
            "Sorted largest to smallest: <strong>100 → 50 → 25 → 2</strong>.<br>1. <strong>Dept A (100 hosts):</strong> Need <code>2^h − 2 ≥ 100</code> → <code>h = 7</code> (126 hosts). Prefix = <code>32 − 7 = /25</code> (Mask <code>255.255.255.128</code>). Block: <strong><code>192.168.1.0/25</code></strong> (<code>.1–.126</code>, Bcast <code>.127</code>).<br>2. <strong>Dept B (50 hosts):</strong> Need <code>h = 6</code> (62 hosts). Prefix = <code>/26</code> (Mask <code>255.255.255.192</code>). Block: <strong><code>192.168.1.128/26</code></strong> (<code>.129–.190</code>, Bcast <code>.191</code>).<br>3. <strong>Dept C (25 hosts):</strong> Need <code>h = 5</code> (30 hosts). Prefix = <code>/27</code> (Mask <code>255.255.255.224</code>). Block: <strong><code>192.168.1.192/27</code></strong> (<code>.193–.222</code>, Bcast <code>.223</code>).<br>4. <strong>Router Link (2 hosts):</strong> Need <code>h = 2</code> (2 hosts). Prefix = <code>/30</code> (Mask <code>255.255.255.252</code>). Block: <strong><code>192.168.1.224/30</code></strong> (<code>.225–.226</code>, Bcast <code>.227</code>).<br><em>Remaining <code>.228–.255</code> stays unallocated for future growth!</em>"
        }
      ],
      tables: [
        {
          title: "FLSM vs. VLSM Comparison (Network layer.pptx Slides 17–18 + Added by AI)",
          headers: ["Feature", "FLSM (Fixed Length)", "VLSM (Variable Length)"],
          rows: [
            ["Subnet Sizes", "All subnets have equal size", "Subnets vary in size to match demand"],
            ["Subnet Mask", "Single mask for all subnets", "Different masks (/25, /26, /27, /30) per subnet"],
            ["Address Waste", "High when subnet requirements differ", "Minimal wastage (tightly fitted)"],
            ["Routing Protocol Support", "Works with Classful (RIPv1) & Classless", "Requires Classless routing (RIPv2, OSPF, EIGRP)"]
          ]
        }
      ],
      keyPoints: [
        "Borrowing k host bits creates 2^k subnets; leaving h host bits gives 2^h − 2 usable hosts per subnet.",
        "Direct broadcast targets a specific subnet (all subnet host bits = 1); Limited broadcast is 255.255.255.255.",
        "In VLSM, always allocate the largest host requirement first down to the smallest."
      ],
      examQuestions: [
        {
          q: "Q1. Compare FLSM and VLSM, and state why VLSM is preferred in modern networks.",
          a: "FLSM divides a network into equal-sized subnets sharing one mask, which wastes IP addresses when departments vary in size. VLSM assigns differently sized subnets and masks to each requirement (largest first), minimizing IP address waste."
        },
        {
          q: "Q2. How many host bits must be borrowed from 192.168.5.0/24 to create at least 6 subnets, and how many usable hosts remain in each subnet?",
          a: "Since 2² = 4 < 6 and 2³ = 8 ≥ 6, borrow 3 bits (giving /27, mask 255.255.255.224). That leaves 8 − 3 = 5 host bits, so 2⁵ − 2 = 30 usable hosts per subnet."
        }
      ]
    }
  ]
};
