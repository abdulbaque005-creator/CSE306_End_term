window.CSE306_UNITS = window.CSE306_UNITS || {};

window.CSE306_UNITS[1] = {
  unitNumber: 1,
  title: "Unit I: Introduction & Network Models",
  subtitle: "Foundations of Computer Networks, Network Types, Topologies, Connecting Devices (Hub, Switch, Router), Network Software Architecture, the 7-Layer OSI Model, and the TCP/IP Protocol Suite.",
  ready: true,
  courseOutcome: "CO1 — Define network topologies, models, and functionalities of different layers",
  topics: [
    {
      id: "u1-intro",
      sectionLabel: "Introduction",
      title: "1. Introduction to Computer Networks & Data Flow",
      importance: "Medium",
      coverage: "Full",
      sources: "Lecture1.pptx (S1–9, notes on S9) · Lecture2-3.pdf (pp. 13–14) · Basics for Data Communications.pptx (S2)",
      definition:
        "A computer network is a collection of interconnected autonomous devices (computers, phones, printers, servers) linked by wired or wireless media so they can share resources, exchange data, and communicate using agreed rules called protocols.",
      steps: [
        "<strong>Why we build networks:</strong> Instead of copying files onto USB drives or giving every computer its own printer, a network enables <em>resource sharing</em> (printers, storage, servers), fast <em>information exchange</em> (email, messaging, web), <em>cloud computing</em>, <em>IoT</em> (smart devices like Alexa), and collaborative work.",
        "<strong>Data must become electromagnetic signals:</strong> As noted in <em>Basics for Data Communications (Slide 2)</em>, computers store bits inside memory, but to travel over a wire or through the air, data must first be converted into electrical or electromagnetic signals.",
        "<strong>5 Components of a Data Communication System (Lecture1.pptx, Slide 7):</strong><br>1. <em>Message</em> — the actual information being sent (text, numbers, image, audio, video).<br>2. <em>Sender</em> — the device that creates and sends the message (laptop, phone, server).<br>3. <em>Receiver</em> — the device that accepts the message.<br>4. <em>Transmission Medium</em> — the physical path between sender and receiver (copper twisted-pair cable, fiber optic cable, or radio waves in air).<br>5. <em>Protocol</em> — a shared set of rules (Rule 1, Rule 2, ..., Rule n) that both sender and receiver follow. Without a protocol, two connected devices might send bits without understanding each other—like two people speaking different languages.",
        "<strong>Data Flow / Communication Modes (Lecture1.pptx, Slides 8–9):</strong> Data can flow across a link in three ways:<br>• <strong>Simplex:</strong> Communication is strictly <em>unidirectional</em> (one-way only). One station always transmits and the other only listens (e.g., mainframe to monitor, radio/TV broadcast, fire alarm siren, lighthouse).<br>• <strong>Half-Duplex:</strong> Both stations can transmit and receive, <em>but not at the same time</em>. When one talks, the other must wait (e.g., walkie-talkie, old shared coax Ethernet). The entire channel capacity is used in one direction at a time.<br>• <strong>Full-Duplex:</strong> Both stations can transmit and receive <em>simultaneously</em> (e.g., telephone call, modern switched Ethernet). Either the link holds two separate physical paths, or its capacity is shared between both directions.",
        "<strong>What is an Internetwork vs. The Internet? (Lecture2-3.pdf, pp. 13–14):</strong> Lowercase <em>an internet</em> (internetwork) means two or more networks connected together. Uppercase <em>The Internet</em> is the worldwide global system of interconnected networks organized hierarchically through local ISPs, Regional ISPs, and National ISPs peering at Network Access Points (NAPs / Internet Exchange Points)."
      ],
      diagrams: [
        {
          title: "Five Components of a Data Communication System (Lecture1.pptx, Slide 7)",
          caption: "Both Sender and Receiver must agree on the same Protocol rules while sending the Message over a Transmission Medium.",
          svg: `<svg viewBox="0 0 760 210" width="760" height="210" role="img" aria-label="Five components of data communication: Sender, Receiver, Message, Medium, Protocol">
            <rect x="0" y="0" width="760" height="210" rx="12" fill="var(--svg-bg)"/>
            <rect x="34" y="24" width="130" height="72" rx="8" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
            <text x="99" y="47" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Protocol</text>
            <text x="99" y="66" text-anchor="middle" font-size="11" fill="var(--svg-stroke)">Rule 1: Format</text>
            <text x="99" y="82" text-anchor="middle" font-size="11" fill="var(--svg-stroke)">Rule 2: Timing</text>

            <rect x="596" y="24" width="130" height="72" rx="8" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
            <text x="661" y="47" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Protocol</text>
            <text x="661" y="66" text-anchor="middle" font-size="11" fill="var(--svg-stroke)">Rule 1: Format</text>
            <text x="661" y="82" text-anchor="middle" font-size="11" fill="var(--svg-stroke)">Rule 2: Timing</text>

            <line x1="164" y1="60" x2="596" y2="60" stroke="var(--svg-muted)" stroke-width="1.5" stroke-dasharray="6 5"/>
            <text x="380" y="50" text-anchor="middle" font-size="11" font-weight="600" fill="var(--svg-muted)">Agreed Communication Rules</text>

            <rect x="34" y="132" width="130" height="48" rx="8" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="2"/>
            <text x="99" y="161" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Sender</text>

            <rect x="596" y="132" width="130" height="48" rx="8" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="2"/>
            <text x="661" y="161" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Receiver</text>

            <line x1="164" y1="156" x2="596" y2="156" stroke="var(--svg-rose-stroke)" stroke-width="4"/>
            <text x="380" y="180" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-rose-stroke)">Transmission Medium (Cable or Air)</text>

            <rect x="315" y="96" width="130" height="42" rx="8" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2"/>
            <text x="380" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Message</text>
            <line x1="255" y1="117" x2="315" y2="117" stroke="var(--svg-amber-stroke)" stroke-width="2.5"/>
            <line x1="445" y1="117" x2="492" y2="117" stroke="var(--svg-amber-stroke)" stroke-width="2.5"/>
            <polygon points="490,111 504,117 490,123" fill="var(--svg-amber-stroke)"/>
          </svg>`
        },
        {
          title: "Data Flow Modes: Simplex, Half-Duplex, and Full-Duplex (Lecture1.pptx, Slide 8)",
          caption: "Direction of data movement between two communicating devices.",
          svg: `<svg viewBox="0 0 760 225" width="760" height="225" role="img" aria-label="Simplex, Half-duplex, and Full-duplex diagrams">
            <rect x="0" y="0" width="760" height="225" rx="12" fill="var(--svg-bg)"/>
            <!-- Simplex -->
            <rect x="18" y="14" width="724" height="58" rx="8" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="34" y="47" font-size="12" font-weight="700" fill="var(--ink)">a. Simplex</text>
            <rect x="170" y="25" width="110" height="36" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
            <text x="225" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Mainframe</text>
            <rect x="590" y="25" width="110" height="36" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
            <text x="645" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Monitor</text>
            <line x1="280" y1="43" x2="578" y2="43" stroke="var(--svg-rose-stroke)" stroke-width="3"/>
            <polygon points="576,37 590,43 576,49" fill="var(--svg-rose-stroke)"/>
            <text x="435" y="34" text-anchor="middle" font-size="11" fill="var(--svg-muted)">Direction of data (one-way only)</text>

            <!-- Half-Duplex -->
            <rect x="18" y="84" width="724" height="62" rx="8" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="34" y="119" font-size="12" font-weight="700" fill="var(--ink)">b. Half-Duplex</text>
            <rect x="170" y="96" width="110" height="38" rx="6" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
            <text x="225" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Station A</text>
            <rect x="590" y="96" width="110" height="38" rx="6" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
            <text x="645" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Station B</text>
            <line x1="282" y1="106" x2="578" y2="106" stroke="var(--svg-teal-stroke)" stroke-width="2.5"/>
            <polygon points="576,101 588,106 576,111" fill="var(--svg-teal-stroke)"/>
            <text x="435" y="100" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">At time t1</text>
            <line x1="292" y1="125" x2="588" y2="125" stroke="var(--svg-amber-stroke)" stroke-width="2.5"/>
            <polygon points="294,120 282,125 294,130" fill="var(--svg-amber-stroke)"/>
            <text x="435" y="139" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">At time t2 (one at a time)</text>

            <!-- Full-Duplex -->
            <rect x="18" y="158" width="724" height="54" rx="8" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="34" y="189" font-size="12" font-weight="700" fill="var(--ink)">c. Full-Duplex</text>
            <rect x="170" y="167" width="110" height="36" rx="6" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.8"/>
            <text x="225" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Station A</text>
            <rect x="590" y="167" width="110" height="36" rx="6" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.8"/>
            <text x="645" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Station B</text>
            <line x1="292" y1="185" x2="578" y2="185" stroke="var(--svg-purple-stroke)" stroke-width="3"/>
            <polygon points="294,179 282,185 294,191" fill="var(--svg-purple-stroke)"/>
            <polygon points="576,179 588,185 576,191" fill="var(--svg-purple-stroke)"/>
            <text x="435" y="177" text-anchor="middle" font-size="11" fill="var(--svg-muted)">Both directions simultaneously all the time</text>
          </svg>`
        }
      ],
      example:
        "<p><strong>Everyday Applications &amp; Data Flow Riddle (Lecture1.pptx, Slides 4–9):</strong></p><p>• <em>Online Shopping &amp; Cloud Storage:</em> Your phone sends an order request and simultaneously receives live price updates (<strong>Full-Duplex</strong>).<br>• <em>Security Guard Walkie-Talkie:</em> One guard presses push-to-talk and finishes with 'Over' before the other speaks (<strong>Half-Duplex</strong>).<br>• <em>College Fire Alarm / FM Radio Broadcast:</em> Sound/packets beam one-way to all listeners without receiving replies back (<strong>Simplex</strong>).</p>",
      tables: [
        {
          title: "Comparison of Data Flow Modes",
          headers: ["Feature", "Simplex", "Half-Duplex", "Full-Duplex"],
          rows: [
            ["Direction of data", "Unidirectional (one-way only)", "Bidirectional, one direction at a time", "Bidirectional, both directions simultaneously"],
            ["Channel capacity use", "100% by the single sender", "100% by whichever device is transmitting", "Shared between both directions (or uses two separate paths)"],
            ["Simultaneous send & receive?", "No", "No (turn-taking required)", "Yes"],
            ["Real-life examples", "Keyboard to PC, Monitor, TV/Radio broadcast, Fire siren", "Walkie-talkie, CB radio, legacy shared-hub Ethernet", "Telephone call, modern switched Ethernet, video call"]
          ]
        }
      ],
      keyPoints: [
        "Every data communication system requires five parts: Message, Sender, Receiver, Transmission Medium, and Protocol.",
        "A protocol defines what is communicated, how it is formatted, and when it is sent.",
        "Simplex = 1-way; Half-Duplex = 2-way alternately; Full-Duplex = 2-way simultaneously.",
        "An internetwork ('internet') is two or more connected networks; 'The Internet' is the global hierarchical interconnection via Regional/National ISPs and NAPs."
      ],
      examQuestions: [
        {
          q: "Q1. List the five essential components of a data communication system and explain the role of a protocol.",
          a: "The five components are Message, Sender, Receiver, Transmission Medium, and Protocol. A protocol is a set of rules agreed upon by both sender and receiver that governs message format, timing, sequencing, and error handling so the two devices can understand each other."
        },
        {
          q: "Q2. Differentiate between Half-Duplex and Full-Duplex transmission with one example each.",
          a: "In Half-Duplex, both devices can send and receive, but only one at a time (e.g., walkie-talkie). In Full-Duplex, both devices can send and receive at the exact same time (e.g., a telephone conversation or modern switched Ethernet)."
        },
        {
          q: "Q3. What is the difference between 'an internet' and 'The Internet'?",
          a: "An internet (lowercase) is any interconnection of two or more networks. The Internet (uppercase) is the specific global network of networks structured around local, regional, and national ISPs linked at Network Access Points (NAPs)."
        }
      ]
    },

    {
      id: "u1-network-types",
      sectionLabel: "Introduction",
      title: "2. Networks and Types (PAN, LAN, WLAN, MAN, WAN, Home)",
      importance: "High",
      coverage: "Full",
      sources: "Lecture1.pptx (S10–20) · Lecture2-3.pdf (pp. 2–15)",
      definition:
        "Computer networks are classified primarily by their geographic span, ownership, and underlying transmission technology—ranging from a 1-meter Personal Area Network (PAN) around one person to a planetary Wide Area Network (WAN).",
      steps: [
        "<strong>1. Personal Area Network (PAN) (Lecture1.pptx S17–18; Lecture2-3.pdf pp. 3, 15):</strong> Covers about <code>1 m</code> (a desk or room). Connects personal devices like smartphones, laptops, wireless headphones, keyboards, mice, and printers using short-range, low-power links such as <strong>Bluetooth</strong> or <strong>USB</strong>.",
        "<strong>2. Local Area Network (LAN) (Lecture1.pptx S11–12; Lecture2-3.pdf pp. 4–5, 15):</strong> Covers <code>10 m – 1 km</code> (a room, building, or campus). Privately owned, offers high speed at low cost, and links computers, printers, and servers using switches/hubs and Ethernet (IEEE 802.3). <em>Note:</em> Modern LANs use switches (switched Ethernet) rather than old passive hubs.",
        "<strong>3. Wireless LAN (WLAN) (Lecture1.pptx S19–20; Lecture2-3.pdf pp. 4a, 10–11):</strong> A LAN that uses <strong>Wi-Fi (IEEE 802.11)</strong> radio waves via a wireless router or Access Point (AP) so users can move around freely within a home, office, or campus.",
        "<strong>4. Metropolitan Area Network (MAN) (Lecture1.pptx S13–14; Lecture2-3.pdf pp. 9, 15):</strong> Covers around <code>10 km</code> (a city or metropolitan region). Connects multiple LANs (e.g., hospital, university, school, and factory LANs) using high-speed fiber optics, cable TV networks, or telephone/DSL infrastructure, typically operated by ISPs or city organizations.",
        "<strong>5. Wide Area Network (WAN) (Lecture1.pptx S15–16; Lecture2-3.pdf pp. 6–8, 15):</strong> Spans <code>100 km – 1000+ km</code> (countries, continents, or the globe) using leased lines, undersea fiber, and satellites. <em>Lecture2-3.pdf (p. 7)</em> highlights two WAN styles:<br>• <strong>Point-to-Point WAN:</strong> Connects two communicating devices directly through a transmission medium (e.g., a dedicated leased link between two branch offices).<br>• <strong>Switched WAN:</strong> A backbone network containing multiple switches connecting many end networks (used inside large carrier networks and heterogeneous internetworks connecting multiple LANs and WANs).",
        "<strong>6. Home Networks (Lecture2-3.pdf, p. 12):</strong> Combine five everyday device categories on a small LAN/WLAN: Computers (PCs, shared peripherals), Entertainment (TV, media streaming), Telecomm (phones, intercom), Appliances (smart fridge, AC), and Telemetry (utility meters, alarms, baby monitors)."
      ],
      diagrams: [
        {
          title: "Network Types by Scale & Heterogeneous Internetwork (Lecture2-3.pdf, pp. 8, 15)",
          caption: "How PAN, LAN/WLAN, MAN, and WAN scale from 1 meter to global coverage, and how routers interconnect LANs and WANs.",
          svg: `<svg viewBox="0 0 760 240" width="760" height="240" role="img" aria-label="Network types hierarchy from PAN to LAN to MAN to WAN">
            <rect x="0" y="0" width="760" height="240" rx="12" fill="var(--svg-bg)"/>
            <!-- Scale bars -->
            <rect x="24" y="20" width="150" height="84" rx="10" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2"/>
            <text x="99" y="45" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">PAN</text>
            <text x="99" y="64" text-anchor="middle" font-size="11.5" fill="var(--svg-stroke)">~1 m (Room)</text>
            <text x="99" y="83" text-anchor="middle" font-size="11" fill="var(--svg-muted)">Bluetooth, USB</text>

            <rect x="196" y="20" width="166" height="84" rx="10" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
            <text x="279" y="45" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">LAN / WLAN</text>
            <text x="279" y="64" text-anchor="middle" font-size="11.5" fill="var(--svg-stroke)">10 m – 1 km (Building)</text>
            <text x="279" y="83" text-anchor="middle" font-size="11" fill="var(--svg-muted)">Ethernet 802.3 / Wi-Fi</text>

            <rect x="384" y="20" width="166" height="84" rx="10" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2"/>
            <text x="467" y="45" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">MAN</text>
            <text x="467" y="64" text-anchor="middle" font-size="11.5" fill="var(--svg-stroke)">~10 km (City)</text>
            <text x="467" y="83" text-anchor="middle" font-size="11" fill="var(--svg-muted)">City Fiber / Cable TV</text>

            <rect x="572" y="20" width="164" height="84" rx="10" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="2"/>
            <text x="654" y="45" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">WAN</text>
            <text x="654" y="64" text-anchor="middle" font-size="11.5" fill="var(--svg-stroke)">100+ km (Country/Global)</text>
            <text x="654" y="83" text-anchor="middle" font-size="11" fill="var(--svg-muted)">ISPs, Leased Lines, Sat</text>

            <!-- Connectors -->
            <line x1="174" y1="62" x2="196" y2="62" stroke="var(--svg-stroke)" stroke-width="2"/>
            <line x1="362" y1="62" x2="384" y2="62" stroke="var(--svg-stroke)" stroke-width="2"/>
            <line x1="550" y1="62" x2="572" y2="62" stroke="var(--svg-stroke)" stroke-width="2"/>

            <!-- Bottom WAN Styles -->
            <rect x="24" y="130" width="340" height="90" rx="10" fill="var(--svg-card)" stroke="var(--border-strong)" stroke-width="1.5"/>
            <text x="194" y="152" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Point-to-Point WAN</text>
            <rect x="52" y="168" width="66" height="32" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.5"/>
            <text x="85" y="189" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Host A</text>
            <rect x="270" y="168" width="66" height="32" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.5"/>
            <text x="303" y="189" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Host B</text>
            <line x1="118" y1="184" x2="270" y2="184" stroke="var(--svg-stroke)" stroke-width="2.5"/>
            <text x="194" y="177" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Dedicated Link</text>

            <rect x="396" y="130" width="340" height="90" rx="10" fill="var(--svg-card)" stroke="var(--border-strong)" stroke-width="1.5"/>
            <text x="566" y="152" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Switched WAN (Multi-Switch Backbone)</text>
            <circle cx="446" cy="184" r="14" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
            <text x="446" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">S1</text>
            <circle cx="526" cy="176" r="14" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
            <text x="526" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">S2</text>
            <circle cx="606" cy="192" r="14" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
            <text x="606" y="196" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">S3</text>
            <circle cx="686" cy="182" r="14" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
            <text x="686" y="186" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">S4</text>
            <line x1="460" y1="183" x2="512" y2="178" stroke="var(--svg-stroke)" stroke-width="2"/>
            <line x1="540" y1="178" x2="592" y2="190" stroke="var(--svg-stroke)" stroke-width="2"/>
            <line x1="620" y1="190" x2="672" y2="184" stroke="var(--svg-stroke)" stroke-width="2"/>
            <line x1="458" y1="190" x2="592" y2="194" stroke="var(--svg-muted)" stroke-width="1.5" stroke-dasharray="4 3"/>
          </svg>`
        }
      ],
      example:
        "<p><strong>Real-Life Campus Journey:</strong> Your wireless earbuds connect to your phone via Bluetooth (<strong>PAN</strong>). Your phone uploads a lab report via hostel Wi-Fi (<strong>WLAN</strong>) into the computer science lab's switched Ethernet (<strong>LAN</strong>). Your university links three city campuses through an ISP fiber ring (<strong>MAN</strong>), which routes out across national undersea fiber (<strong>WAN</strong>) to GitHub's cloud servers in another continent.</p>",
      tables: [
        {
          title: "Comparison of Network Types (Based on Lecture1.pptx & Lecture2-3.pdf)",
          headers: ["Type", "Distance / Scale", "Ownership", "Typical Speed & Latency", "Technologies & Examples"],
          rows: [
            ["PAN", "~1 m (Square meter / personal workspace)", "Single user", "Low–Moderate, very low power", "Bluetooth, USB, smartwatch + earbuds + phone"],
            ["LAN", "10 m – 1 km (Room, building, campus)", "Private (organization/home)", "Very high (100 Mbps – 10+ Gbps), lowest latency", "Switched Ethernet (IEEE 802.3), office/lab PCs & printers"],
            ["WLAN", "10 m – 100 m (Indoor/campus wireless)", "Private / public hotspot", "High (tens of Mbps – Gbps)", "Wi-Fi (IEEE 802.11), Access Points & laptops/phones"],
            ["MAN", "~10 km (City / metro area)", "ISP / consortium / public", "Moderate–High", "Metro fiber, Cable TV / DSL, linking city campuses & hospitals"],
            ["WAN", "100 km – 10,000 km (Country, continent, planet)", "ISPs / telecom carriers (public or leased)", "Lower per-user speed, higher propagation delay", "Leased lines, MPLS, satellites, global Internet"]
          ]
        }
      ],
      keyPoints: [
        "Broadcast/scale table (Lecture2-3.pdf p. 15): 1 m = PAN; 10 m–1 km = LAN; 10 km = MAN; 100–1000 km = WAN; 10,000 km = The Internet.",
        "LANs are privately owned and optimized for high local speed; WANs span cities/countries via ISPs and connect LANs/MANs.",
        "A Point-to-Point WAN links two devices directly, while a Switched WAN is a multi-switch network serving multiple end systems."
      ],
      examQuestions: [
        {
          q: "Q1. Compare LAN, MAN, and WAN across geographic range, ownership, speed, and examples.",
          a: "LAN covers 10 m–1 km (building/campus), is privately owned, and gives very high speed (Ethernet/Wi-Fi). MAN covers ~10 km (city), links multiple LANs via ISP fiber or cable TV at moderate-to-high speed. WAN covers 100–1000+ km (countries/continents), is operated by telecom carriers/ISPs, and has lower speed/higher delay (e.g., the Internet)."
        },
        {
          q: "Q2. Distinguish between a Point-to-Point WAN and a Switched WAN.",
          a: "A Point-to-Point WAN connects two communicating devices through a single dedicated link (such as a leased line between two offices), whereas a Switched WAN consists of multiple interconnected switches forming a backbone that routes traffic across many endpoints."
        }
      ]
    },

    {
      id: "u1-topologies",
      sectionLabel: "Introduction",
      title: "3. Network Hardware Architecture & Topologies",
      importance: "High",
      coverage: "Full",
      sources: "Lecture2-3.pdf (pp. 1, 16–45)",
      definition:
        "Network topology defines how the nodes of a network are arranged and connected. Physical topology is the actual geometric layout of cables and hardware, whereas logical topology is the path that signals or data actually travel through the network.",
      steps: [
        "<strong>Physical vs. Logical Topology (Lecture2-3.pdf, p. 16):</strong> Two networks can look identical in wiring (physical star) yet act differently inside (e.g., a physical star wired to a passive hub acts logically like a broadcast bus!).",
        "<strong>1. Mesh Topology (pp. 18–22):</strong> Every device has a dedicated point-to-point link to every other device. For <code>n</code> devices, each node requires <code>n - 1</code> I/O ports, and the full network requires <code>n(n - 1) / 2</code> duplex physical links.<br>• <em>Pros:</em> Dedicated links avoid congestion; highly robust (one broken link doesn't stop others); high privacy/security; easy fault isolation.<br>• <em>Cons:</em> Huge cabling bulk, expensive hardware, and <code>n - 1</code> ports per node.<br>• <em>Use:</em> Telephone regional offices and WAN backbones.",
        "<strong>2. Star Topology (pp. 23–27):</strong> Every device has a dedicated point-to-point link only to a central controller (<strong>Hub</strong> or <strong>Switch</strong>). Devices never talk directly—data goes through the hub/switch first.<br>• <em>Pros:</em> Much cheaper and less cable than mesh; easy to install, add/remove devices without disrupting others, and easy fault isolation.<br>• <em>Cons:</em> Single point of failure (if the central hub/switch dies, the whole network stops); still uses more cable than bus/ring.<br>• <em>Use:</em> High-speed modern LANs.",
        "<strong>3. Bus Topology (pp. 28–33):</strong> A multipoint topology using one long <strong>backbone cable</strong>. Devices attach via <strong>drop lines</strong> and <strong>taps</strong> (splitters). <strong>Terminators</strong> at both ends absorb signals so they don't bounce back and cause reflection interference. Only one device should transmit at a time to avoid collisions.<br>• <em>Pros:</em> Easiest and least expensive to install; minimum cable.<br>• <em>Cons:</em> Hard fault isolation; difficult to add devices; signal reflection degrades quality; a break in the main backbone stops the entire network.<br>• <em>Use:</em> Computer motherboard buses, legacy coaxial Ethernet.",
        "<strong>4. Ring Topology (pp. 34–37):</strong> Each device has a dedicated link only with its two immediate neighbors, forming a closed loop. Signals travel in one direction; every device contains a <strong>repeater</strong> that regenerates bits and passes them on. Adding or removing a device changes only two connections.<br>• <em>Pros:</em> Easy to install, reconfigure, and locate faults.<br>• <em>Cons:</em> Unidirectional traffic; a single break disables the entire ring (unless a dual counter-rotating ring is used).<br>• <em>Use:</em> Legacy campus Token Ring LANs (largely replaced by switched star Ethernet today).",
        "<strong>5. Tree Topology (pp. 38–39):</strong> Also called a <em>star-bus topology</em>—connects multiple star networks together in a hierarchy branching down from a root node/backbone.",
        "<strong>6. Hybrid Topology (pp. 40–42):</strong> Combines two or more topologies under one backbone (e.g., a central star hub feeding three separate bus segments, or a university connecting star, ring, and bus department networks along a main backbone).",
        "<strong>Choosing a Topology & Serial Backbone (pp. 43–45):</strong> Consider budget (bus is cheapest), cable length, future growth (star scales easiest), and cable type (twisted-pair works naturally with star). Hubs/switches can also be linked in a <em>daisy chain</em> (serial backbone), though there is a limit to how many hubs can be chained."
      ],
      diagrams: [
        {
          title: "Six Physical Network Topologies (Lecture2-3.pdf, pp. 17–42)",
          caption: "Visual architecture of Mesh, Star, Bus, Ring, Tree, and Hybrid topologies.",
          svg: `<svg viewBox="0 0 760 400" width="760" height="400" role="img" aria-label="Six network topologies: Mesh, Star, Bus, Ring, Tree, Hybrid">
            <rect x="0" y="0" width="760" height="400" rx="12" fill="var(--svg-bg)"/>

            <!-- 1. MESH -->
            <rect x="16" y="16" width="232" height="176" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="132" y="38" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)">1. Mesh (n = 5, Links = 10)</text>
            <g stroke="var(--svg-blue-stroke)" stroke-width="1.6">
              <line x1="132" y1="62" x2="188" y2="96"/><line x1="132" y1="62" x2="168" y2="156"/>
              <line x1="132" y1="62" x2="96" y2="156"/><line x1="132" y1="62" x2="76" y2="96"/>
              <line x1="188" y1="96" x2="168" y2="156"/><line x1="188" y1="96" x2="96" y2="156"/>
              <line x1="188" y1="96" x2="76" y2="96"/><line x1="168" y1="156" x2="96" y2="156"/>
              <line x1="168" y1="156" x2="76" y2="96"/><line x1="96" y1="156" x2="76" y2="96"/>
            </g>
            <g fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2">
              <circle cx="132" cy="62" r="10"/><circle cx="188" cy="96" r="10"/>
              <circle cx="168" cy="156" r="10"/><circle cx="96" cy="156" r="10"/><circle cx="76" cy="96" r="10"/>
            </g>

            <!-- 2. STAR -->
            <rect x="264" y="16" width="232" height="176" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="380" y="38" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)">2. Star (Central Hub/Switch)</text>
            <g stroke="var(--svg-teal-stroke)" stroke-width="2">
              <line x1="380" y1="112" x2="314" y2="68"/><line x1="380" y1="112" x2="446" y2="68"/>
              <line x1="380" y1="112" x2="314" y2="158"/><line x1="380" y1="112" x2="446" y2="158"/>
            </g>
            <rect x="352" y="96" width="56" height="32" rx="6" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2"/>
            <text x="380" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Hub</text>
            <g fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2">
              <circle cx="314" cy="68" r="10"/><circle cx="446" cy="68" r="10"/>
              <circle cx="314" cy="158" r="10"/><circle cx="446" cy="158" r="10"/>
            </g>

            <!-- 3. BUS -->
            <rect x="512" y="16" width="232" height="176" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="628" y="38" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)">3. Bus (Backbone + Taps)</text>
            <line x1="538" y1="126" x2="718" y2="126" stroke="var(--svg-stroke)" stroke-width="4"/>
            <rect x="530" y="116" width="10" height="20" rx="2" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.5"/>
            <rect x="716" y="116" width="10" height="20" rx="2" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.5"/>
            <text x="628" y="175" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Terminators at both ends</text>
            <g stroke="var(--svg-stroke)" stroke-width="2">
              <line x1="572" y1="84" x2="572" y2="126"/><line x1="628" y1="84" x2="628" y2="126"/><line x1="684" y1="84" x2="684" y2="126"/>
            </g>
            <g fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="2">
              <rect x="558" y="64" width="28" height="22" rx="4"/>
              <rect x="614" y="64" width="28" height="22" rx="4"/>
              <rect x="670" y="64" width="28" height="22" rx="4"/>
            </g>
            <g fill="var(--svg-rose-stroke)">
              <circle cx="572" cy="126" r="4"/><circle cx="628" cy="126" r="4"/><circle cx="684" cy="126" r="4"/>
            </g>
            <text x="628" y="148" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Taps &amp; Drop Lines</text>

            <!-- 4. RING -->
            <rect x="16" y="208" width="232" height="176" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="132" y="230" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)">4. Ring (Unidirectional)</text>
            <circle cx="132" cy="306" r="50" fill="none" stroke="var(--svg-amber-stroke)" stroke-width="2.5"/>
            <polygon points="132,250 142,256 132,262" fill="var(--svg-amber-stroke)"/>
            <polygon points="132,350 122,356 132,362" fill="var(--svg-amber-stroke)"/>
            <g fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2">
              <rect x="70" y="294" width="24" height="24" rx="5"/>
              <rect x="170" y="294" width="24" height="24" rx="5"/>
              <rect x="120" y="246" width="24" height="24" rx="5"/>
              <rect x="120" y="344" width="24" height="24" rx="5"/>
            </g>
            <g font-size="10" font-weight="700" text-anchor="middle" fill="var(--ink)">
              <text x="82" y="310">R</text><text x="182" y="310">R</text>
              <text x="132" y="262">R</text><text x="132" y="360">R</text>
            </g>

            <!-- 5. TREE -->
            <rect x="264" y="208" width="232" height="176" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="380" y="230" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)">5. Tree (Star-Bus Hierarchy)</text>
            <g stroke="var(--svg-blue-stroke)" stroke-width="2">
              <line x1="380" y1="262" x2="324" y2="306"/><line x1="380" y1="262" x2="436" y2="306"/>
              <line x1="324" y1="306" x2="296" y2="352"/><line x1="324" y1="306" x2="352" y2="352"/>
              <line x1="436" y1="306" x2="408" y2="352"/><line x1="436" y1="306" x2="464" y2="352"/>
            </g>
            <g fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2">
              <circle cx="380" cy="262" r="10"/><circle cx="324" cy="306" r="9"/><circle cx="436" cy="306" r="9"/>
              <circle cx="296" cy="352" r="8"/><circle cx="352" cy="352" r="8"/>
              <circle cx="408" cy="352" r="8"/><circle cx="464" cy="352" r="8"/>
            </g>

            <!-- 6. HYBRID -->
            <rect x="512" y="208" width="232" height="176" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="628" y="230" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)">6. Hybrid (Star + Bus/Ring)</text>
            <line x1="566" y1="262" x2="566" y2="356" stroke="var(--svg-stroke)" stroke-width="3"/>
            <rect x="546" y="294" width="40" height="24" rx="5" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
            <text x="566" y="310" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Hub</text>
            <!-- Branch 1 bus -->
            <line x1="586" y1="274" x2="718" y2="274" stroke="var(--svg-teal-stroke)" stroke-width="2.5"/>
            <circle cx="628" cy="274" r="6" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
            <circle cx="670" cy="274" r="6" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
            <circle cx="712" cy="274" r="6" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
            <!-- Branch 2 ring -->
            <line x1="586" y1="310" x2="646" y2="338" stroke="var(--svg-purple-stroke)" stroke-width="2"/>
            <circle cx="680" cy="338" r="24" fill="none" stroke="var(--svg-purple-stroke)" stroke-width="2"/>
            <circle cx="656" cy="338" r="5" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.5"/>
            <circle cx="704" cy="338" r="5" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.5"/>
            <circle cx="680" cy="314" r="5" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.5"/>
          </svg>`
        }
      ],
      example:
        "<p><strong>Real-Life Topologies:</strong> A modern college computer lab uses <strong>Star</strong> topology (each PC plugs into a central Ethernet switch, so unplugging one PC never affects others). Multiple lab stars connect to a core building switch in a <strong>Tree / Hybrid</strong> layout. Meanwhile, regional telecom towers use <strong>Mesh</strong> links so a single cut fiber never isolates a city.</p>",
      numericals: [
        {
          question: "Numerical 1 (Mesh Links & I/O Ports): A company wants to connect 6 branch offices in a full mesh topology using full-duplex links. (a) How many physical cables are needed? (b) How many I/O ports does each office router require? (c) What if there are 10 offices?",
          solution:
            "<span class='formula-pill'>Duplex links = n(n − 1) / 2 &nbsp;|&nbsp; Ports per device = n − 1</span><br>• For <strong>n = 6</strong>:<br>&nbsp;&nbsp;(a) Links = 6 × (6 − 1) / 2 = (6 × 5) / 2 = <strong>15 cables</strong>.<br>&nbsp;&nbsp;(b) I/O ports per device = 6 − 1 = <strong>5 ports</strong>.<br>• For <strong>n = 10</strong>:<br>&nbsp;&nbsp;Links = 10 × 9 / 2 = <strong>45 cables</strong>, and each router needs <strong>9 ports</strong>. (Notice how fast cabling grows—only 4 extra nodes triples the links from 15 to 45!)"
        },
        {
          question: "Numerical 2 (Topology Cable Comparison): Compare the number of point-to-point links needed for 8 devices in Mesh, Star, and Ring topologies.",
          solution:
            "• <strong>Full Mesh:</strong> 8(8 − 1) / 2 = <strong>28 links</strong> (7 ports per device).<br>• <strong>Star:</strong> <strong>8 links</strong> (1 cable from each device to the central hub/switch).<br>• <strong>Ring:</strong> <strong>8 links</strong> (each node connects to 2 neighbors around the closed loop)."
        }
      ],
      tables: [
        {
          title: "Topology Comparison Table",
          headers: ["Topology", "Links for n Nodes", "Single Point of Failure?", "Fault Isolation", "Cost & Cabling", "Common Use"],
          rows: [
            ["Mesh", "n(n − 1) / 2 duplex", "No (very robust)", "Easy (dedicated links)", "Very high", "WAN backbones, telephone offices"],
            ["Star", "n links (to central hub/switch)", "Yes (central hub/switch)", "Very easy", "Moderate", "Modern wired LANs"],
            ["Bus", "1 backbone + n drop lines", "Yes (backbone cable break)", "Difficult", "Lowest", "Legacy coax LANs, motherboards"],
            ["Ring", "n links (closed loop)", "Yes (unless dual ring)", "Easy", "Low–Moderate", "Legacy Token Ring, SONET/SDH fiber rings"],
            ["Tree", "Hierarchical star links", "Root/upper switches affect subtrees", "Moderate–Easy", "Moderate", "Multi-floor / campus networks"],
            ["Hybrid", "Depends on combined sub-topologies", "Depends on backbone", "Moderate", "Moderate–High", "Large enterprise & campus networks"]
          ]
        }
      ],
      keyPoints: [
        "Physical topology = cable layout; Logical topology = how signals/data actually flow.",
        "Full Mesh needs n(n − 1)/2 duplex links and (n − 1) I/O ports per device.",
        "Bus cables must have terminators at both ends to absorb signals and prevent reflection.",
        "Ring nodes include repeaters; Star relies on a central Hub/Switch (single point of failure)."
      ],
      examQuestions: [
        {
          q: "Q1. Calculate the number of cables and ports per device required for a full-mesh network of 7 computers.",
          a: "Number of duplex cables = n(n − 1)/2 = 7 × 6 / 2 = 21 cables. Each computer requires n − 1 = 6 I/O ports."
        },
        {
          q: "Q2. Why does a Bus topology require terminators at both ends of the backbone?",
          a: "Terminators absorb the electrical signal when it reaches the ends of the cable so it does not reflect back onto the backbone and collide with or corrupt other transmissions."
        },
        {
          q: "Q3. Why is Star topology preferred over Mesh and Bus in modern LANs?",
          a: "Star uses far less cabling and fewer ports than Mesh (n links vs. n(n−1)/2), while offering much easier fault isolation and scalability than Bus—a single damaged drop cable only affects one PC instead of crashing the whole LAN."
        }
      ]
    },

    {
      id: "u1-devices",
      sectionLabel: "Introduction",
      title: "4. Network Devices: Hub, Switch & Routers",
      importance: "High",
      coverage: "Partial",
      sources: "Lecture2-3.pdf (pp. 46–53) · MAC.pptx (S45) · unit-4CN.pptx (S2–3) · Plus Added by AI expansion",
      definition:
        "Connecting devices link segments or separate networks together at specific OSI layers: Repeaters and Hubs work at Layer 1 (Physical), Bridges and Switches work at Layer 2 (Data Link), and Routers work at Layer 3 (Network).",
      steps: [
        "<strong>OSI Layer Hierarchy of Devices (Lecture2-3.pdf, pp. 46–49):</strong><br>• <strong>Repeater / Hub (Layer 1):</strong> Sees only raw bits (electrical/optical signals).<br>• <strong>Bridge / 2-Layer Switch (Layers 1–2):</strong> Reads Data Link frames and MAC addresses.<br>• <strong>Router / 3-Layer Switch (Layers 1–3):</strong> Reads Network layer packets and IP addresses to connect independent networks.",
        "<strong>Repeater & Hub (Lecture2-3.pdf, pp. 47, 51):</strong> A repeater regenerates weak signals to extend cable length; a <strong>Hub</strong> is essentially a multiport repeater. When a bit arrives on one port, the hub copies and <strong>broadcasts it out to all other ports</strong> with zero filtering capability. Because everyone shares the same medium, collisions increase as more PCs connect.",
        "<strong>Switch (and Bridge) (Lecture2-3.pdf p. 52; MAC.pptx S45):</strong> A Switch is an intelligent Layer-2 device. Unlike a hub, it inspects the incoming Ethernet frame's <strong>Source MAC address</strong> to <em>learn</em> which device sits on which port (building a <strong>MAC address table</strong>) and checks the <strong>Destination MAC address</strong> to forward frames <em>only</em> out the target port.",
        "<strong>Router (Lecture2-3.pdf pp. 48–50, 53; unit-4CN.pptx S2–3):</strong> A Router connects <em>different</em> networks (e.g., your home LAN to your ISP, or two corporate subnets) to create an internetwork. It examines the destination <strong>IP address</strong>, looks up its routing table, selects the best path, and forwards the packet hop-by-hop toward the destination."
      ],
      aiExpansion: {
        label: "Added by AI — Collision Domains, Broadcast Domains & Device Internals",
        html: `<p>The PPTs show the layer diagram and short bullet lists for Hub, Switch, and Router. For exams and Cisco Packet Tracer labs, make sure you also know how they differ on <strong>domains</strong> and <strong>cabling</strong>:</p>
        <ul>
          <li><strong>Active vs. Passive Hub:</strong> A <em>passive hub</em> simply splits signals electrically without power; an <em>active hub</em> acts as a multiport repeater that amplifies/regenerates bits.</li>
          <li><strong>Collision Domain vs. Broadcast Domain:</strong>
            <ul>
              <li><strong>Hub:</strong> All ports belong to <strong>1 collision domain</strong> and <strong>1 broadcast domain</strong> (half-duplex; only one device can transmit safely at a time).</li>
              <li><strong>Switch:</strong> Each switch port is its <strong>own separate collision domain</strong> (modern switches run full-duplex, so collisions are virtually eliminated!), yet all ports still share <strong>1 broadcast domain</strong> (a broadcast frame like ARP goes to all ports in the VLAN).</li>
              <li><strong>Router:</strong> Each router interface separates <strong>both collision domains and broadcast domains</strong>—routers do not forward Layer-2 broadcasts between different networks.</li>
            </ul>
          </li>
          <li><strong>Lab Tip (Straight-Through vs. Cross-Over Cables):</strong> In traditional Ethernet cabling (listed in your CSE306 Practicals), use a <em>straight-through</em> cable between different device types (PC ↔ Switch, Switch ↔ Router) and a <em>crossover</em> cable between like devices (PC ↔ PC, Switch ↔ Switch, Router ↔ Router), though modern Gigabit interfaces use Auto-MDIX.</li>
        </ul>`
      },
      diagrams: [
        {
          title: "OSI Layer Scope of Connecting Devices (Lecture2-3.pdf, p. 46) & Domain Segmentation (Added by AI)",
          caption: "Higher-layer devices include all lower-layer functions and break up collision/broadcast domains.",
          svg: `<svg viewBox="0 0 760 250" width="760" height="250" role="img" aria-label="Connecting devices OSI layers and collision vs broadcast domains">
            <rect x="0" y="0" width="760" height="250" rx="12" fill="var(--svg-bg)"/>

            <!-- Left host stack -->
            <rect x="28" y="42" width="108" height="44" rx="4" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
            <text x="82" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Network (L3)</text>
            <rect x="28" y="86" width="108" height="44" rx="4" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
            <text x="82" y="113" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Data Link (L2)</text>
            <rect x="28" y="130" width="108" height="44" rx="4" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <text x="82" y="157" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Physical (L1)</text>

            <!-- Nested Device Box (Lecture2-3 p.46) -->
            <rect x="176" y="42" width="408" height="132" rx="8" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2"/>
            <text x="380" y="68" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ink)">Router (or 3-Layer Switch) — L1 + L2 + L3</text>

            <rect x="240" y="86" width="280" height="88" rx="6" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2"/>
            <text x="380" y="112" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)">Bridge / 2-Layer Switch — L1 + L2</text>

            <rect x="304" y="130" width="152" height="44" rx="5" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="2"/>
            <text x="380" y="156" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Repeater / Hub — L1</text>

            <!-- Right host stack -->
            <rect x="624" y="42" width="108" height="44" rx="4" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
            <text x="678" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Network (L3)</text>
            <rect x="624" y="86" width="108" height="44" rx="4" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
            <text x="678" y="113" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Data Link (L2)</text>
            <rect x="624" y="130" width="108" height="44" rx="4" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <text x="678" y="157" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Physical (L1)</text>

            <!-- Summary strip -->
            <rect x="28" y="192" width="704" height="42" rx="8" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="380" y="217" text-anchor="middle" font-size="12" font-weight="650" fill="var(--ink)">Hub: 1 Collision / 1 Broadcast Domain  •  Switch: Per-Port Collision / 1 Broadcast Domain  •  Router: Per-Port Collision &amp; Broadcast Domains</text>
          </svg>`
        }
      ],
      example:
        "<p><strong>Classroom vs. Post Office Analogy:</strong> A <strong>Hub</strong> is a loudspeaker in a room—every word goes to everyone, and two people speaking at once collide. A <strong>Switch</strong> is an office intercom operator—they know which extension number (MAC address) belongs to each desk and send the call only to that desk. A <strong>Router</strong> is a city postal sorting center—it reads the city/ZIP code (IP address) to decide which highway (network link) takes the letter to another city.</p>",
      numericals: [
        {
          question: "Numerical (Added by AI — Counting Collision & Broadcast Domains): A network has 1 Router with 2 Ethernet interfaces. Interface 1 connects to a 4-port Switch (with 3 PCs attached). Interface 2 connects to a 4-port Hub (with 3 PCs attached). How many total collision domains and broadcast domains exist?",
          solution:
            "• <strong>Broadcast Domains:</strong> Each router interface defines a separate broadcast domain. Since the router has 2 active LAN interfaces, there are <strong>2 broadcast domains</strong> (one on the Switch side, one on the Hub side).<br>• <strong>Collision Domains:</strong><br>&nbsp;&nbsp;– On the Switch side: each active port on the switch is its own collision domain (3 PC links + 1 Switch-to-Router link = <strong>4 collision domains</strong>).<br>&nbsp;&nbsp;– On the Hub side: the entire hub plus its link to the router forms <strong>1 shared collision domain</strong>.<br>&nbsp;&nbsp;– Total = 4 + 1 = <strong>5 collision domains</strong> and <strong>2 broadcast domains</strong>."
        }
      ],
      tables: [
        {
          title: "Hub vs. Bridge vs. Switch vs. Router (Added by AI + PPTs)",
          headers: ["Feature", "Repeater / Hub", "Bridge", "Switch (L2)", "Router (L3)"],
          rows: [
            ["OSI Layer", "Layer 1 (Physical)", "Layer 2 (Data Link)", "Layer 2 (Data Link)", "Layer 3 (Network)"],
            ["Address Used", "None (forwards raw bits)", "48-bit MAC address", "48-bit MAC address", "32-bit IPv4 / 128-bit IPv6"],
            ["Forwarding Method", "Broadcasts to all ports (no filtering)", "Software MAC table (2–few ports)", "Hardware ASIC MAC table (many ports)", "Routing table + longest-prefix IP match"],
            ["Collision Domains", "1 shared domain", "Per port", "Per port (full-duplex = collision-free)", "Per interface"],
            ["Broadcast Domains", "1 shared domain", "1 shared domain", "1 shared domain (unless VLANs)", "Separate broadcast domain per interface"],
            ["Primary Role", "Connect devices in same LAN segment", "Segment two LAN portions", "Connect devices inside a LAN efficiently", "Connect different networks / internetworks"]
          ]
        }
      ],
      keyPoints: [
        "Hub = Layer 1, broadcasts every bit to all ports, 1 collision domain.",
        "Switch = Layer 2, learns MAC addresses from incoming source MACs and forwards frames only to the target port.",
        "Router = Layer 3, connects distinct networks using IP addresses and breaks up broadcast domains."
      ],
      examQuestions: [
        {
          q: "Q1. Why does a Switch produce fewer collisions than a Hub?",
          a: "A Hub repeats incoming bits to every port, placing all connected devices into one shared collision domain. A Switch learns MAC addresses and isolates each port into its own separate collision domain, allowing simultaneous full-duplex frames without colliding."
        },
        {
          q: "Q2. Explain how a Router differs from a Switch in terms of OSI layer, address used, and scope.",
          a: "A Switch works at Layer 2 using 48-bit MAC addresses to forward frames inside a single local network (1 broadcast domain). A Router works at Layer 3 using IP addresses to route packets between different networks and separates broadcast domains."
        }
      ]
    },

    {
      id: "u1-software-arch",
      sectionLabel: "Introduction",
      title: "5. Network Software Architecture, Layers & Protocols",
      importance: "High",
      coverage: "Full",
      sources: "Lecture4.pdf (pp. 1–13) · Lecture5-6-7.pdf (p. 39)",
      definition:
        "Network software is organized as a stack of layers (protocol hierarchy) where each layer offers specific services to the layer above it through an interface, while communicating logically with its matching peer layer on another machine using a protocol.",
      steps: [
        "<strong>1. Protocol Hierarchies, Peers & Interfaces (Lecture4.pdf, pp. 3–6; Lecture5-6-7.pdf p. 39):</strong><br>• <strong>Peers:</strong> Corresponding entities at the same layer on different machines (software processes, hardware devices, or people).<br>• <strong>Protocol:</strong> The horizontal agreement between peer entities on how to communicate (e.g., Layer <em>k</em> on Host A talks to Layer <em>k</em> on Host B).<br>• <strong>Interface:</strong> The vertical boundary between adjacent layers on the <em>same</em> machine (e.g., Layer 4 to Layer 3), defining parameters and expected results.<br>• <strong>Network Architecture:</strong> A complete set of layers and protocols. A list of protocols used by one system (one per layer) is a <strong>protocol stack</strong>.",
        "<strong>2. Philosopher–Translator–Secretary Analogy (Lecture4.pdf, p. 5):</strong> Imagine two philosophers (Layer 3): one speaks English &amp; French, the other speaks Chinese &amp; French—wait, in Tanenbaum's slide diagram (p. 5), Philosopher A speaks English ('I like rabbits') and Philosopher B speaks French ('J'aime bien les lapins'). Neither understands the other, so each passes the message down to a Translator (Layer 2) who agrees on a common language—Dutch ('Ik vind konijnen leuk')—and adds a language header ('L: Dutch'). The Translator passes it down to a Secretary (Layer 1) who agrees on a physical transmission medium (Fax #) and sends it over the wire!",
        "<strong>3. Design Issues for the Layers (Lecture4.pdf, p. 7):</strong> Every layer designer must address:<br>• <em>Addressing/Naming</em> (identifying sender &amp; receiver processes/hosts)<br>• <em>Error Control</em> (detecting/correcting corrupted bits or lost frames)<br>• <em>Flow Control</em> (preventing a fast sender from drowning a slow receiver, plus managing congestion)<br>• <em>Statistical Multiplexing</em> (sharing links dynamically)<br>• <em>Routing</em> (choosing paths across multiple links)<br>• <em>Scalability</em>, <em>QoS</em> (real-time voice/video needs), <em>Reliability</em>, and <em>Security</em>.",
        "<strong>4. Connection-Oriented vs. Connectionless Services (Lecture4.pdf, pp. 8–10):</strong><br>• <strong>Connection-Oriented:</strong> Modeled after the <em>telephone system</em>—establish a connection first, send data in order, then release it. Can be a <em>reliable message stream</em> (boundaries preserved, e.g., sequence of pages), a <em>reliable byte stream</em> (no message boundaries, e.g., remote login / TCP), or an <em>unreliable connection</em> (digitized voice).<br>• <strong>Connectionless:</strong> Modeled after the <em>postal system</em>—each packet carries the full destination address and is routed independently (also mentions <em>store-and-forward</em> vs. <em>cut-through</em> switching). Subtypes include <em>unreliable datagram</em> (UDP / electronic junk mail), <em>acknowledged datagram</em> (registered mail), and <em>request-reply</em> (database query).",
        "<strong>5. Service Primitives (Lecture4.pdf, pp. 11–12):</strong> A service is formally accessed via primitive operations (system calls) between an application process and the OS protocol stack. Five classic primitives for a simple connection-oriented service:<br>1. <code>LISTEN</code> (server blocks waiting for incoming connection)<br>2. <code>CONNECT</code> (client initiates connection; sends Connect request packet)<br>3. <code>RECEIVE</code> (blocks waiting for an incoming message)<br>4. <code>SEND</code> (sends a message to the peer)<br>5. <code>DISCONNECT</code> (terminates the connection).",
        "<strong>6. Services vs. Protocols Relationship (Lecture4.pdf, p. 13):</strong> A <strong>service</strong> is a set of operations that Layer <em>k</em> provides to Layer <em>k + 1</em> (defines <em>what</em> the layer does, not how). A <strong>protocol</strong> is a set of rules governing message format and meaning exchanged by peer entities at Layer <em>k</em> (the layer's own internal business). Layer <em>k</em> may change its protocol completely—as long as it keeps providing the same service to Layer <em>k + 1</em>!"
      ],
      diagrams: [
        {
          title: "Services vs. Protocols & Client–Server Service Primitives (Lecture4.pdf, pp. 12–13)",
          caption: "Left: Vertical service interface vs. horizontal peer protocol. Right: 6-packet client-server exchange using primitives.",
          svg: `<svg viewBox="0 0 760 265" width="760" height="265" role="img" aria-label="Services vs Protocols relationship and 6-step client server service primitives">
            <rect x="0" y="0" width="760" height="265" rx="12" fill="var(--svg-bg)"/>

            <!-- LEFT PANEL: Services vs Protocols -->
            <rect x="14" y="14" width="356" height="237" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="192" y="36" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)">Services vs. Protocols</text>

            <text x="82" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-muted)">Layer k + 1</text>
            <text x="302" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-muted)">Layer k + 1</text>

            <line x1="82" y1="74" x2="82" y2="112" stroke="var(--svg-teal-stroke)" stroke-width="2.2"/>
            <polygon points="77,80 82,70 87,80" fill="var(--svg-teal-stroke)"/>
            <polygon points="77,108 82,118 87,108" fill="var(--svg-teal-stroke)"/>
            <text x="136" y="96" font-size="10.5" font-weight="650" fill="var(--svg-teal-stroke)">Service (Vertical)</text>

            <line x1="302" y1="74" x2="302" y2="112" stroke="var(--svg-teal-stroke)" stroke-width="2.2"/>
            <polygon points="297,80 302,70 307,80" fill="var(--svg-teal-stroke)"/>
            <polygon points="297,108 302,118 307,108" fill="var(--svg-teal-stroke)"/>

            <rect x="42" y="120" width="80" height="38" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
            <text x="82" y="144" text-anchor="middle" font-size="12.5" font-weight="750" fill="var(--ink)">Layer k</text>
            <rect x="262" y="120" width="80" height="38" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
            <text x="302" y="144" text-anchor="middle" font-size="12.5" font-weight="750" fill="var(--ink)">Layer k</text>

            <line x1="126" y1="139" x2="258" y2="139" stroke="var(--svg-amber-stroke)" stroke-width="2.2" stroke-dasharray="5 4"/>
            <polygon points="130,134 122,139 130,144" fill="var(--svg-amber-stroke)"/>
            <polygon points="254,134 262,139 254,144" fill="var(--svg-amber-stroke)"/>
            <text x="192" y="130" text-anchor="middle" font-size="11" font-weight="750" fill="var(--svg-amber-stroke)">Protocol (Horizontal)</text>

            <line x1="82" y1="162" x2="82" y2="202" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <line x1="302" y1="162" x2="302" y2="202" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <text x="82" y="222" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-muted)">Layer k − 1</text>
            <text x="302" y="222" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-muted)">Layer k − 1</text>

            <!-- RIGHT PANEL: 6 packets -->
            <rect x="386" y="14" width="360" height="237" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="566" y="36" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)">Client–Server Connection Exchange</text>

            <rect x="404" y="54" width="84" height="176" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.6"/>
            <text x="446" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Client</text>
            <text x="446" y="218" text-anchor="middle" font-size="10" fill="var(--svg-muted)">OS / Stack</text>

            <rect x="644" y="54" width="84" height="176" rx="6" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.6"/>
            <text x="686" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Server</text>
            <text x="686" y="218" text-anchor="middle" font-size="10" fill="var(--svg-muted)">OS / Stack</text>

            <g font-size="10.5" font-weight="650" text-anchor="middle" fill="var(--ink)">
              <line x1="488" y1="88" x2="636" y2="88" stroke="var(--svg-stroke)" stroke-width="1.8"/><polygon points="635,84 644,88 635,92" fill="var(--svg-stroke)"/>
              <text x="566" y="83">(1) Connect request</text>

              <line x1="496" y1="112" x2="644" y2="112" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/><polygon points="497,108 488,112 497,116" fill="var(--svg-teal-stroke)"/>
              <text x="566" y="107">(2) ACK</text>

              <line x1="488" y1="138" x2="636" y2="138" stroke="var(--svg-stroke)" stroke-width="1.8"/><polygon points="635,134 644,138 635,142" fill="var(--svg-stroke)"/>
              <text x="566" y="133">(3) Request for data</text>

              <line x1="496" y1="162" x2="644" y2="162" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/><polygon points="497,158 488,162 497,166" fill="var(--svg-teal-stroke)"/>
              <text x="566" y="157">(4) Reply</text>

              <line x1="488" y1="188" x2="636" y2="188" stroke="var(--svg-rose-stroke)" stroke-width="1.8"/><polygon points="635,184 644,188 635,192" fill="var(--svg-rose-stroke)"/>
              <text x="566" y="183">(5) Disconnect</text>

              <line x1="496" y1="212" x2="644" y2="212" stroke="var(--svg-rose-stroke)" stroke-width="1.8"/><polygon points="497,208 488,212 497,216" fill="var(--svg-rose-stroke)"/>
              <text x="566" y="207">(6) Disconnect ACK</text>
            </g>
          </svg>`
        }
      ],
      example:
        "<p><strong>Restaurant Delivery vs. Phone Reservation:</strong> Ordering a single pizza online is <em>connectionless</em> (your address is on the receipt, and each rider routes independently). Calling a bank helpline where you greet, verify your identity, chat back and forth, and say goodbye is <em>connection-oriented</em> (<code>CONNECT</code> → <code>SEND/RECEIVE</code> → <code>DISCONNECT</code>). Meanwhile, upgrading your phone's Wi-Fi driver (changing a Layer-2 protocol) doesn't break your browser because the network service interface stays identical.</p>",
      tables: [
        {
          title: "Six Types of Connection-Oriented & Connectionless Services (Lecture4.pdf, p. 10)",
          headers: ["Category", "Service Type", "Behavior", "Textbook Example"],
          rows: [
            ["Connection-Oriented", "Reliable message stream", "Preserves message boundaries; guaranteed delivery", "Sequence of pages (e.g., book transfer)"],
            ["Connection-Oriented", "Reliable byte stream", "Continuous stream of bytes, no boundaries", "Remote login (SSH / TCP)"],
            ["Connection-Oriented", "Unreliable connection", "Connection established, no ACK/retransmit delay", "Digitized voice (VoIP)"],
            ["Connectionless", "Unreliable datagram", "Independent packets, no acknowledgment", "Electronic junk mail (UDP)"],
            ["Connectionless", "Acknowledged datagram", "Single packet sent independently with receipt ACK", "Registered mail"],
            ["Connectionless", "Request–reply", "Client sends one request, gets one reply", "Database / DNS query"]
          ]
        },
        {
          title: "Five Connection-Oriented Service Primitives (Lecture4.pdf, p. 11)",
          headers: ["Primitive", "Meaning"],
          rows: [
            ["LISTEN", "Block waiting for an incoming connection request (used by Server)"],
            ["CONNECT", "Establish a connection with a waiting peer (used by Client)"],
            ["RECEIVE", "Block waiting for an incoming message"],
            ["SEND", "Send a message to the peer"],
            ["DISCONNECT", "Terminate an existing connection"]
          ]
        }
      ],
      keyPoints: [
        "Service = vertical contract ('what' a layer offers to the layer above); Protocol = horizontal rulebook ('how' peers communicate).",
        "Interfaces sit vertically between adjacent layers on the same machine.",
        "Connection-oriented services act like the telephone system; connectionless datagrams act like the postal system.",
        "5 Service Primitives: LISTEN, CONNECT, RECEIVE, SEND, DISCONNECT."
      ],
      examQuestions: [
        {
          q: "Q1. Distinguish clearly between a Service, a Protocol, and an Interface.",
          a: "A Service defines what operations a layer provides to the layer above it (vertical). An Interface tells the upper layer how to access those operations (parameters and expected results). A Protocol is the horizontal set of rules that peer entities at the same layer on different machines use to communicate."
        },
        {
          q: "Q2. Name the five service primitives for a connection-oriented service and trace a simple client–server session.",
          a: "The five primitives are LISTEN, CONNECT, RECEIVE, SEND, and DISCONNECT. First, the server executes LISTEN and blocks. The client calls CONNECT, sending a connection request that the server acknowledges. Both use SEND and RECEIVE to exchange request and reply data, and finally DISCONNECT closes the session."
        }
      ]
    },

    {
      id: "u1-osi",
      sectionLabel: "Network Models",
      title: "6. The OSI Model (7 Layers & Encapsulation)",
      importance: "High",
      coverage: "Full",
      sources: "Lecture5-6-7.pdf (pp. 1–33) · Application layer.pptx (S1) · unit-5CN (1).pdf (p. 2)",
      definition:
        "The Open Systems Interconnection (OSI) model, introduced by ISO in the late 1970s, is a 7-layer reference framework that breaks network communication into manageable layers—from raw bits on wires (Layer 1) up to user applications (Layer 7).",
      steps: [
        "<strong>ISO vs. OSI (Lecture5-6-7.pdf, pp. 3–4):</strong> Remember the classic exam catchphrase: <em>'ISO is the organization; OSI is the model.'</em> (ISO = International Organization for Standardization, established 1947).",
        "<strong>Peer-to-Peer Interaction & Intermediate Nodes (p. 6):</strong> End devices (Device A &amp; Device B) implement all 7 layers, whereas intermediate routers/nodes only need Layers 1 to 3 (Physical, Data Link, Network). Layers 4–7 communicate logically end-to-end between the two host machines.",
        "<strong>Encapsulation &amp; Decapsulation (p. 7):</strong> As data travels down the sender's stack from Layer 7 to Layer 1, each layer adds its own header (<code>H7</code> down to <code>H2</code>). Notably, the <strong>Data Link Layer (Layer 2) adds BOTH a Header (<code>H2</code>) AND a Trailer (<code>T2</code>)</strong> (for error detection like CRC). Layer 1 turns the frame into physical bits (<code>010101...</code>). At the receiver, each layer strips off its matching header/trailer upward!",
        "<strong>Layer 1 — Physical Layer (pp. 9–11):</strong> Moves individual <em>bits</em> from one hop (node) to the next. Responsibilities: transmission media type, bit representation (encoding into voltages/light), data rate (bps), bit synchronization, line configuration (point-to-point/multipoint), physical topology, and transmission mode (simplex/half/full-duplex).",
        "<strong>Layer 2 — Data Link Layer (pp. 12–15):</strong> Moves <em>frames</em> hop-to-hop across a single link. Responsibilities: framing, physical addressing (MAC addresses), flow control, error control (detection/retransmission), and access control (who uses a shared link).",
        "<strong>Layer 3 — Network Layer (pp. 16–19):</strong> Delivers individual <em>packets</em> from the source host to the destination host across multiple networks (source-to-destination). Responsibilities: logical addressing (IP addresses) and routing.",
        "<strong>Layer 4 — Transport Layer (pp. 20–23):</strong> Delivers an entire message from one <em>process</em> to another (process-to-process). Responsibilities: service-point (port) addressing, segmentation and reassembly, connection control, end-to-end flow control, and error control.",
        "<strong>Layer 5 — Session Layer (pp. 24–26):</strong> Establishes, manages, and terminates sessions. Responsibilities: <em>dialog control</em> (whose turn to talk—half/full-duplex dialog) and <em>synchronization</em> (inserting checkpoints into long file transfers so only unconfirmed chunks resend after a crash).",
        "<strong>Layer 6 — Presentation Layer (pp. 27–29):</strong> Deals with syntax and semantics of exchanged information. Responsibilities: <em>translation</em> (converting between character encodings like ASCII/UTF-8), <em>encryption/decryption</em> (security/privacy), and <em>compression</em> (shrinking multimedia size).",
        "<strong>Layer 7 — Application Layer (pp. 30–32):</strong> Provides network services directly to users and software. Responsibilities: Network Virtual Terminal (remote login), File Transfer, Access, and Management (FTAM/FTP), Mail services (SMTP/POP3/IMAP), and Directory services (DNS)."
      ],
      diagrams: [
        {
          title: "OSI 7-Layer Encapsulation & Intermediate Node Interaction (Lecture5-6-7.pdf, pp. 5–7)",
          caption: "Data travels down Layer 7 → 1 adding H7..H2 and trailer T2, traverses Layer 1–3 intermediate routers, and decapsulates upward at Device B.",
          svg: `<svg viewBox="0 0 760 330" width="760" height="330" role="img" aria-label="OSI 7-layer stack, peer interaction, and encapsulation H7 to H2+T2">
            <rect x="0" y="0" width="760" height="330" rx="12" fill="var(--svg-bg)"/>

            <text x="112" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Host A (Sender)</text>
            <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Encapsulation (PDU Growth)</text>
            <text x="648" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Router (L1–L3 Only)</text>

            <!-- 7 OSI Layers Left -->
            <g font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink)">
              <rect x="24" y="38" width="176" height="30" rx="5" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.6"/><text x="112" y="57">7. Application</text>
              <rect x="24" y="72" width="176" height="30" rx="5" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.6"/><text x="112" y="91">6. Presentation</text>
              <rect x="24" y="106" width="176" height="30" rx="5" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.6"/><text x="112" y="125">5. Session</text>
              <rect x="24" y="140" width="176" height="30" rx="5" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.6"/><text x="112" y="159">4. Transport</text>
              <rect x="24" y="174" width="176" height="30" rx="5" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.6"/><text x="112" y="193">3. Network</text>
              <rect x="24" y="208" width="176" height="30" rx="5" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.6"/><text x="112" y="227">2. Data Link</text>
              <rect x="24" y="242" width="176" height="30" rx="5" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.6"/><text x="112" y="261">1. Physical</text>
            </g>

            <!-- Encapsulation stack middle -->
            <g font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--ink)">
              <rect x="330" y="42" width="32" height="22" rx="3" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.2"/><text x="346" y="57">H7</text>
              <rect x="364" y="42" width="110" height="22" rx="3" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.2"/><text x="419" y="57">Data (D7)</text>

              <rect x="312" y="76" width="32" height="22" rx="3" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.2"/><text x="328" y="91">H6</text>
              <rect x="346" y="76" width="128" height="22" rx="3" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.2"/><text x="410" y="91">D6</text>

              <rect x="294" y="110" width="32" height="22" rx="3" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.2"/><text x="310" y="125">H5</text>
              <rect x="328" y="110" width="146" height="22" rx="3" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.2"/><text x="401" y="125">D5</text>

              <rect x="276" y="144" width="32" height="22" rx="3" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.2"/><text x="292" y="159">H4</text>
              <rect x="310" y="144" width="164" height="22" rx="3" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.2"/><text x="392" y="159">Segment (D4)</text>

              <rect x="258" y="178" width="32" height="22" rx="3" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.2"/><text x="274" y="193">H3</text>
              <rect x="292" y="178" width="182" height="22" rx="3" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.2"/><text x="383" y="193">Packet (D3)</text>

              <rect x="240" y="212" width="32" height="22" rx="3" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.2"/><text x="256" y="227">H2</text>
              <rect x="274" y="212" width="200" height="22" rx="3" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.2"/><text x="374" y="227">Frame (D2)</text>
              <rect x="476" y="212" width="30" height="22" rx="3" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.2"/><text x="491" y="227">T2</text>

              <rect x="240" y="246" width="266" height="22" rx="3" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.4"/><text x="373" y="261" font-family="monospace">0101010110100101... (Bits)</text>
            </g>

            <!-- Router right (L1-3 only) -->
            <g font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink)">
              <rect x="560" y="174" width="176" height="30" rx="5" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.6"/><text x="648" y="193">3. Network</text>
              <rect x="560" y="208" width="176" height="30" rx="5" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.6"/><text x="648" y="227">2. Data Link</text>
              <rect x="560" y="242" width="176" height="30" rx="5" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.6"/><text x="648" y="261">1. Physical</text>
            </g>
            <text x="648" y="150" text-anchor="middle" font-size="11" fill="var(--svg-muted)">Intermediate nodes do not</text>
            <text x="648" y="164" text-anchor="middle" font-size="11" fill="var(--svg-muted)">process Layers 4–7</text>

            <!-- Physical Wire -->
            <path d="M112,272 L112,302 L648,302 L648,272" fill="none" stroke="var(--svg-rose-stroke)" stroke-width="3"/>
            <text x="380" y="320" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-rose-stroke)">Physical Transmission Medium (Hop-by-hop bit flow)</text>
          </svg>`
        }
      ],
      example:
        "<p><strong>Sending an International Letter (Lecture5-6-7.pdf, p. 2):</strong> You write a letter in your browser/app (<em>Layer 7</em>), encrypt &amp; zip it (<em>Layer 6</em>), save checkpoints for a big upload (<em>Layer 5</em>), split it into numbered pieces with port labels (<em>Layer 4</em>), put the global destination street/IP address on the packet (<em>Layer 3</em>), put it in a local van envelope with the next hub's MAC address and integrity seal (<em>Layer 2</em>), and drive it as physical trucks/bits on the road (<em>Layer 1</em>).</p>",
      tables: [
        {
          title: "Summary of the 7 OSI Layers (Lecture5-6-7.pdf, pp. 8–33)",
          headers: ["Layer #", "Layer Name", "Data Unit (PDU)", "Delivery Scope", "Core Functions"],
          rows: [
            ["7", "Application", "Data / Message", "User ↔ Network", "Mail services, FTAM/file transfer, Directory services, NVT"],
            ["6", "Presentation", "Data (formatted)", "End-to-end", "Translation, encryption/decryption, compression"],
            ["5", "Session", "Data / Synch stream", "End-to-end", "Dialog control (turn-taking), synchronization checkpoints"],
            ["4", "Transport", "Segment / Datagram", "Process-to-process", "Port addressing, segmentation & reassembly, connection/flow/error control"],
            ["3", "Network", "Packet", "Source-to-destination (host-to-host)", "Logical addressing (IP), routing across networks"],
            ["2", "Data Link", "Frame", "Hop-to-hop (node-to-node)", "Framing, physical (MAC) addressing, flow/error/access control; adds H2 & T2"],
            ["1", "Physical", "Bits", "Hop-to-hop", "Bit representation, media specs, bit rate, sync, topology, duplex mode"]
          ]
        }
      ],
      keyPoints: [
        "Mnemonic from Layer 1 up: 'Please Do Not Throw Sausage Pizza Away' (Physical, Data Link, Network, Transport, Session, Presentation, Application).",
        "Layer 2 (Data Link) is the only layer that adds both a Header (H2) and a Trailer (T2).",
        "Hop-to-hop = Physical & Data Link; Source-to-destination = Network; Process-to-process = Transport.",
        "Intermediate routers only run Layers 1–3; end systems run all 7 layers."
      ],
      examQuestions: [
        {
          q: "Q1. State the main functions of the Session and Presentation layers in the OSI model.",
          a: "Session Layer (Layer 5) performs dialog control (managing whose turn it is to transmit) and synchronization (inserting checkpoints into data streams). Presentation Layer (Layer 6) handles translation (character encoding), encryption/decryption, and data compression."
        },
        {
          q: "Q2. Distinguish between hop-to-hop delivery, source-to-destination delivery, and process-to-process delivery in the OSI model.",
          a: "Physical and Data Link layers handle hop-to-hop delivery between directly connected nodes. The Network layer handles source-to-destination delivery of packets from one host to another across multiple networks. The Transport layer handles process-to-process delivery to the exact running application on a host."
        },
        {
          q: "Q3. What happens during encapsulation in the OSI model?",
          a: "As data moves down from Layer 7 to Layer 1 at the sender, each layer wraps the data from the layer above with its own header (H7 down to H2), and Layer 2 also adds a trailer (T2) before Layer 1 transmits raw bits."
        }
      ]
    },

    {
      id: "u1-tcpip",
      sectionLabel: "Network Models",
      title: "7. TCP/IP Protocol Suite & Comparison with OSI",
      importance: "High",
      coverage: "Full",
      sources: "Lecture5-6-7.pdf (pp. 34–40)",
      definition:
        "The TCP/IP protocol suite is the practical layered architecture that powers the modern Internet. Originally defined with 4 layers (Host-to-Network, Internet, Transport, Application), it is also commonly drawn as 5 layers when compared directly with OSI.",
      steps: [
        "<strong>1. Original 4-Layer vs. 5-Layer TCP/IP Model (Lecture5-6-7.pdf, pp. 34–35):</strong><br>• <em>Original 4 layers:</em> (1) Host-to-Network (or Link/Network Access), (2) Internet, (3) Transport, (4) Application.<br>• <em>5-layer comparison view:</em> Splits Host-to-Network into Physical and Data Link, keeping Network (Internet), Transport, and Application (which absorbs OSI's Session, Presentation, and Application duties).",
        "<strong>2. Key Protocols at Each TCP/IP Layer (p. 35):</strong><br>• <strong>Application Layer:</strong> <code>SMTP</code>, <code>FTP</code>, <code>HTTP</code>, <code>DNS</code>, <code>SNMP</code>, <code>TELNET</code>.<br>• <strong>Transport Layer:</strong> <code>TCP</code>, <code>UDP</code>, <code>SCTP</code>.<br>• <strong>Network (Internet) Layer:</strong> <code>IP</code> (core protocol), assisted by <code>ICMP</code>, <code>IGMP</code>, <code>ARP</code>, and <code>RARP</code>.<br>• <strong>Data Link &amp; Physical Layers:</strong> Defined by the underlying physical networks (Ethernet, Wi-Fi, PPP, etc.—TCP/IP does not mandate a single specific physical/link protocol).",
        "<strong>3. Four Levels of Addressing in TCP/IP (pp. 36–38):</strong><br>1. <strong>Physical (MAC) Address</strong> — Data Link / Physical layers: Identifies a node locally inside a LAN (e.g., 48-bit hex <code>07:01:02:01:2C:4B</code>). Changes at every hop.<br>2. <strong>Logical (IP) Address</strong> — Network layer: Globally identifies a host across the internetwork (e.g., 32-bit IPv4 <code>192.168.1.20</code>). Stays constant end-to-end (unless translated by NAT).<br>3. <strong>Port Address</strong> — Transport layer: Identifies a specific process/application inside a host (16-bit number, e.g., <code>80</code> for HTTP, <code>443</code> for HTTPS).<br>4. <strong>Specific Address</strong> — Application layer: Human-friendly identifiers such as email addresses (<code>student@lpu.in</code>) or URLs/domain names (<code>www.google.com</code>).",
        "<strong>4. OSI vs. TCP/IP Reference Model Differences (pp. 39–40):</strong><br>• <em>Which came first?</em> OSI devised its reference model <strong>before</strong> inventing protocols (making it model-driven and unbiased, though harder to implement cleanly). TCP/IP built the <strong>protocols first</strong>, and the model simply described existing working protocols.<br>• <em>Layer count:</em> OSI has 7 layers; TCP/IP has 4 (or 5 in teaching view) because TCP/IP merges Session &amp; Presentation into Application.<br>• <em>Connection modes:</em> OSI supports both connection-oriented and connectionless in the Network layer, and connection-oriented in Transport. TCP/IP is strictly <strong>connectionless</strong> in the Network layer (IP) and supports <strong>both</strong> modes in the Transport layer (TCP = connection-oriented, UDP = connectionless)."
      ],
      diagrams: [
        {
          title: "OSI vs. TCP/IP Mapping & Four Addressing Levels (Lecture5-6-7.pdf, pp. 35, 38)",
          caption: "How OSI's 7 layers collapse into TCP/IP's 4/5 layers and which address belongs to each layer.",
          svg: `<svg viewBox="0 0 760 280" width="760" height="280" role="img" aria-label="OSI vs TCP/IP protocol mapping and 4 addressing levels">
            <rect x="0" y="0" width="760" height="280" rx="12" fill="var(--svg-bg)"/>
            <text x="105" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">OSI Model (7)</text>
            <text x="352" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">TCP/IP Suite &amp; Protocols (4 / 5)</text>
            <text x="642" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">TCP/IP Address Level</text>

            <!-- OSI stack -->
            <g font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink)">
              <rect x="24" y="38" width="162" height="28" rx="5" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/><text x="105" y="56">7. Application</text>
              <rect x="24" y="70" width="162" height="28" rx="5" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/><text x="105" y="88">6. Presentation</text>
              <rect x="24" y="102" width="162" height="28" rx="5" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/><text x="105" y="120">5. Session</text>
              <rect x="24" y="136" width="162" height="32" rx="5" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/><text x="105" y="156">4. Transport</text>
              <rect x="24" y="174" width="162" height="36" rx="5" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.5"/><text x="105" y="196">3. Network</text>
              <rect x="24" y="216" width="162" height="24" rx="5" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.5"/><text x="105" y="232">2. Data Link</text>
              <rect x="24" y="244" width="162" height="24" rx="5" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.5"/><text x="105" y="260">1. Physical</text>
            </g>

            <!-- TCP/IP stack -->
            <g text-anchor="middle" fill="var(--ink)">
              <rect x="210" y="38" width="284" height="92" rx="7" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.8"/>
              <text x="352" y="64" font-size="13" font-weight="800">Application Layer</text>
              <text x="352" y="88" font-size="11.5" font-weight="650" fill="var(--svg-stroke)">HTTP · DNS · SMTP · FTP · SNMP · TELNET</text>
              <text x="352" y="108" font-size="10.5" fill="var(--svg-muted)">(Combines OSI Layers 5, 6, and 7)</text>

              <rect x="210" y="136" width="284" height="32" rx="7" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
              <text x="352" y="156" font-size="12" font-weight="750">Transport: TCP · UDP · SCTP</text>

              <rect x="210" y="174" width="284" height="36" rx="7" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
              <text x="352" y="191" font-size="12" font-weight="750">Network / Internet: IP</text>
              <text x="352" y="205" font-size="10.5" fill="var(--svg-stroke)">ICMP · IGMP · ARP · RARP</text>

              <rect x="210" y="216" width="284" height="52" rx="7" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.8"/>
              <text x="352" y="238" font-size="12" font-weight="750">Host-to-Network (Data Link + Physical)</text>
              <text x="352" y="256" font-size="10.5" fill="var(--svg-stroke)">Underlying LAN/WAN protocols (Ethernet, Wi-Fi)</text>
            </g>

            <!-- Arrows + Addresses -->
            <g stroke="var(--svg-rose-stroke)" stroke-width="2">
              <line x1="496" y1="84" x2="538" y2="84"/><line x1="496" y1="152" x2="538" y2="152"/>
              <line x1="496" y1="192" x2="538" y2="192"/><line x1="496" y1="242" x2="538" y2="242"/>
            </g>
            <g font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--ink)">
              <rect x="544" y="64" width="196" height="40" rx="7" fill="var(--svg-card)" stroke="var(--svg-amber-stroke)" stroke-width="1.6"/>
              <text x="642" y="81">Specific Address</text>
              <text x="642" y="96" font-size="10" fill="var(--svg-muted)">e.g., www.google.com, user@mail</text>

              <rect x="544" y="132" width="196" height="40" rx="7" fill="var(--svg-card)" stroke="var(--svg-teal-stroke)" stroke-width="1.6"/>
              <text x="642" y="149">Port Address (16-bit)</text>
              <text x="642" y="164" font-size="10" fill="var(--svg-muted)">e.g., Port 80, 443, 53, 21</text>

              <rect x="544" y="175" width="196" height="36" rx="7" fill="var(--svg-card)" stroke="var(--svg-blue-stroke)" stroke-width="1.6"/>
              <text x="642" y="191">Logical Address (IP)</text>
              <text x="642" y="205" font-size="10" fill="var(--svg-muted)">e.g., 192.168.1.20 (32-bit IPv4)</text>

              <rect x="544" y="220" width="196" height="42" rx="7" fill="var(--svg-card)" stroke="var(--svg-purple-stroke)" stroke-width="1.6"/>
              <text x="642" y="238">Physical Address (MAC)</text>
              <text x="642" y="253" font-size="10" fill="var(--svg-muted)">e.g., 00:1A:2B:3C:4D:5E (48-bit)</text>
            </g>
          </svg>`
        }
      ],
      example:
        "<p><strong>Opening a Website Using All 4 Addresses:</strong> You type <code>https://example.com</code> (<strong>Specific address</strong>). DNS translates it into IP <code>93.184.216.34</code> (<strong>Logical address</strong>). Your browser chooses HTTPS <strong>Port</strong> <code>443</code> as destination and an ephemeral source port like <code>51420</code>. Finally, your laptop puts your Wi-Fi router's <strong>Physical MAC address</strong> on the Ethernet/Wi-Fi frame to send it across the first hop!</p>",
      numericals: [
        {
          question: "Worked Trace (Added by AI — How Physical vs. Logical Addresses Change Across Routers): Host A (IP: 10.0.0.5, MAC: AA:AA:AA:AA:AA:01, Port: 52000) sends a packet through Router R1 (Left MAC: BB:01, Right MAC: CC:01) to Web Server B (IP: 172.16.1.80, MAC: DD:DD:DD:DD:DD:02, Port: 443). Show the Source/Dest IP, Port, and MAC addresses on Hop 1 (A → R1) and Hop 2 (R1 → B).",
          solution:
            "• <strong>Hop 1 (Host A → Router R1):</strong><br>&nbsp;&nbsp;Source Port / Dest Port = <code>52000 → 443</code><br>&nbsp;&nbsp;Source IP / Dest IP = <code>10.0.0.5 → 172.16.1.80</code><br>&nbsp;&nbsp;Source MAC / Dest MAC = <code>AA:AA:AA:AA:AA:01 → BB:01</code> (R1's left interface)<br>• <strong>Hop 2 (Router R1 → Server B):</strong><br>&nbsp;&nbsp;Source Port / Dest Port = <code>52000 → 443</code> <em>(unchanged!)</em><br>&nbsp;&nbsp;Source IP / Dest IP = <code>10.0.0.5 → 172.16.1.80</code> <em>(unchanged!)</em><br>&nbsp;&nbsp;Source MAC / Dest MAC = <code>CC:01 → DD:DD:DD:DD:DD:02</code> <em>(rewritten at R1 for the next hop!)</em>"
        }
      ],
      tables: [
        {
          title: "OSI Model vs. TCP/IP Protocol Suite (Lecture5-6-7.pdf, pp. 34–40)",
          headers: ["Comparison Criterion", "OSI Reference Model", "TCP/IP Protocol Suite"],
          rows: [
            ["Number of layers", "7 layers", "4 original layers (often drawn as 5 layers in textbooks)"],
            ["Order of creation", "Model designed first, protocols came later", "Protocols built first; model written afterward to describe them"],
            ["Session & Presentation", "Separate explicit layers (Layers 5 and 6)", "Combined inside the Application layer"],
            ["Network layer modes", "Supports both connectionless and connection-oriented", "Supports only connectionless mode (IP)"],
            ["Transport layer modes", "Supports connection-oriented mode in classic OSI", "Supports both connection-oriented (TCP) and connectionless (UDP)"],
            ["Protocol independence", "Generic and unbiased toward any specific protocol", "Tightly tied to the IP/TCP/UDP protocol family"],
            ["Real-world adoption", "Used as a conceptual teaching & troubleshooting model", "Actual foundation of the global Internet"]
          ]
        }
      ],
      keyPoints: [
        "TCP/IP has 4 original layers (Host-to-Network, Internet, Transport, Application), mapped as 5 layers when separating Physical and Data Link.",
        "4 Addressing Levels: Specific (URL/email) → Port (16-bit) → Logical (IP) → Physical (48-bit MAC).",
        "Physical (MAC) addresses change at every router hop; Logical (IP) and Port addresses remain end-to-end.",
        "In TCP/IP, Network layer (IP) is connectionless, while Transport supports both TCP (connection-oriented) and UDP (connectionless)."
      ],
      examQuestions: [
        {
          q: "Q1. Compare the OSI model and the TCP/IP protocol suite on at least four points.",
          a: "(1) OSI has 7 layers while original TCP/IP has 4 (or 5 when Physical & Data Link are separated); (2) OSI's model came before its protocols, whereas TCP/IP's protocols came first; (3) TCP/IP combines OSI's Session and Presentation layers into the Application layer; (4) TCP/IP's Network layer is connectionless only (IP) while its Transport layer supports both modes (TCP & UDP), whereas OSI's Network layer supports both modes."
        },
        {
          q: "Q2. Name the four levels of addresses used in TCP/IP and match each to its layer.",
          a: "(1) Physical (MAC) address → Data Link / Physical layers; (2) Logical (IP) address → Network (Internet) layer; (3) Port address → Transport layer; (4) Specific address (domain name/email) → Application layer."
        }
      ]
    }
  ]
};
