window.CSE306_UNITS = window.CSE306_UNITS || {};

window.CSE306_UNITS[4] = {
  unitNumber: 4,
  title: "Unit IV: Network Layer — Routing, IP Headers & Addressing",
  subtitle: "Shortest path Dijkstra routing, Distance Vector (Bellman-Ford & RIP), Link State (OSPF), IPv4 & IPv6 packet headers, IPv6 addressing, and NAT/PAT.",
  ready: true,
  courseOutcome: "CO4 — Compute shortest routing paths, contrast distance-vector and link-state protocols, dissect IPv4/IPv6 headers, and solve IPv6 addressing and NAT translation problems.",
  topics: [
    {
      id: "u4-shortest-path",
      sectionLabel: "Routing Fundamentals",
      title: "1. Routing Overview & Shortest Path Routing (Dijkstra's Algorithm)",
      importance: "High",
      coverage: "Full",
      sources: "unit-4CN.pptx Slides 1–12",
      definition: "Routing is the Layer 3 (Network Layer) process of selecting an optimal hop-by-hop path for packets from a source network to a destination network across interconnected routers; Shortest Path Routing (Dijkstra's algorithm) models the network as a weighted graph and greedily builds a minimum-cost tree from a source node to every other node.",
      steps: [
        "<strong>Forwarding vs. Routing (Control vs. Data Plane):</strong> <em>Routing</em> is the network-wide control-plane task of building and maintaining routing tables across routers using algorithms and metrics. <em>Forwarding</em> is the local data-plane action inside a single router: reading the incoming packet's destination IP, matching the longest prefix in the routing table, and switching the packet out of the chosen exit interface.",
        "<strong>Routing Metrics (What 'Shortest' Means):</strong> As listed in <code>unit-4CN.pptx</code> (Slides 4–5), routers do not always measure distance in kilometres. Common routing metrics include <strong>Hop Count</strong> (number of intermediate routers), <strong>Bandwidth</strong> (link capacity, typically inverted so higher bandwidth = lower cost), <strong>Delay</strong> (latency across links), <strong>Administrative Cost</strong>, <strong>Reliability</strong> (bit-error/uptime history), and <strong>Congestion/Load</strong>.",
        "<strong>Intra-Domain (IGP) vs. Inter-Domain (EGP) Routing:</strong> An <strong>Autonomous System (AS)</strong> is a collection of networks under one administrative organization (e.g., an ISP or university). <em>Intra-domain (Interior Gateway Protocols, IGP)</em> route inside a single AS and include <strong>RIP</strong>, <strong>OSPF</strong>, <strong>EIGRP</strong>, and <strong>IS-IS</strong>. <em>Inter-domain (Exterior Gateway Protocols, EGP)</em> exchange reachability between different ASes across the global Internet using <strong>BGP (Border Gateway Protocol)</strong>.",
        "<strong>How Dijkstra's Shortest Path First (SPF) Algorithm Works:</strong> Represent routers as graph vertices and links as non-negative edge weights:<br>1. Assign tentative distance <code>0</code> to the source router and <code>∞</code> to all other routers; keep an unvisited set.<br>2. Pick the unvisited router <code>u</code> with the smallest tentative distance and mark it permanently visited (its shortest path is now final).<br>3. <em>Relax</em> every unvisited neighbour <code>v</code> of <code>u</code>: if <code>dist[u] + cost(u, v) &lt; dist[v]</code>, update <code>dist[v] = dist[u] + cost(u, v)</code> and set <code>predecessor[v] = u</code>.<br>4. Repeat Steps 2–3 until all destinations are visited or the target router is finalized."
      ],
      pptCorrection: {
        title: "Housekeeping Note on unit-4CN.pptx Speaker Notes",
        html: "<p>Slides 2, 6, 7, and 11 of <code>unit-4CN.pptx</code> contain leftover speaker notes about <em>error detection, parity bits, and CRC polynomials</em> copied from an earlier Data Link template. Those speaker notes belong to <strong>Unit II</strong> (Data Link Layer), not Unit IV Network Layer routing.</p>"
      },
      diagrams: [
        {
          title: "Dijkstra's Shortest Path Graph (from unit-4CN.pptx Slides 8–12)",
          caption: "Link weights A–B=2, A–C=4, B–C=1, B–D=5, C–D=2. Dijkstra discovers A→B→C→D with total cost 5, beating the direct B–D link (2+5=7) and A→C→D (4+2=6).",
          svg: `<svg viewBox="0 0 760 270" role="img" aria-label="Weighted 4-node network graph showing Dijkstra shortest path A to B to C to D cost 5">
  <rect x="0" y="0" width="760" height="270" rx="14" fill="var(--svg-bg)"/>
  <!-- Non-shortest edges -->
  <line x1="125" y1="135" x2="345" y2="205" stroke="var(--svg-muted)" stroke-width="2.5" stroke-dasharray="6 4"/>
  <line x1="345" y1="65" x2="575" y2="135" stroke="var(--svg-muted)" stroke-width="2.5" stroke-dasharray="6 4"/>
  <!-- Shortest path edges A -> B -> C -> D -->
  <line x1="125" y1="135" x2="345" y2="65" stroke="var(--svg-teal-stroke)" stroke-width="4"/>
  <line x1="345" y1="65" x2="345" y2="205" stroke="var(--svg-teal-stroke)" stroke-width="4"/>
  <line x1="345" y1="205" x2="575" y2="135" stroke="var(--svg-teal-stroke)" stroke-width="4"/>

  <!-- Edge weight badges -->
  <rect x="215" y="74" width="32" height="24" rx="6" fill="var(--svg-card)" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>
  <text x="231" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-teal-stroke)">2</text>

  <rect x="215" y="168" width="32" height="24" rx="6" fill="var(--svg-card)" stroke="var(--svg-muted)" stroke-width="1.5"/>
  <text x="231" y="184" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-muted)">4</text>

  <rect x="357" y="123" width="32" height="24" rx="6" fill="var(--svg-card)" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>
  <text x="373" y="139" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-teal-stroke)">1</text>

  <rect x="454" y="74" width="32" height="24" rx="6" fill="var(--svg-card)" stroke="var(--svg-muted)" stroke-width="1.5"/>
  <text x="470" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-muted)">5</text>

  <rect x="454" y="168" width="32" height="24" rx="6" fill="var(--svg-card)" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>
  <text x="470" y="184" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-teal-stroke)">2</text>

  <!-- Router nodes -->
  <circle cx="125" cy="135" r="30" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2.5"/>
  <text x="125" y="133" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">A</text>
  <text x="125" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-blue-stroke)">dist = 0</text>

  <circle cx="345" cy="65" r="30" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2.5"/>
  <text x="345" y="63" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">B</text>
  <text x="345" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-teal-stroke)">dist = 2</text>

  <circle cx="345" cy="205" r="30" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2.5"/>
  <text x="345" y="203" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">C</text>
  <text x="345" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-teal-stroke)">dist = 3</text>

  <circle cx="575" cy="135" r="30" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2.5"/>
  <text x="575" y="133" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">D</text>
  <text x="575" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber-stroke)">dist = 5</text>

  <!-- Summary Card -->
  <rect x="618" y="42" width="126" height="186" rx="10" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="681" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Final SPF From A</text>
  <text x="630" y="92" font-size="11" fill="var(--ink)">A → A : 0 (-)</text>
  <text x="630" y="116" font-size="11" fill="var(--ink)">A → B : 2 (A→B)</text>
  <text x="630" y="140" font-size="11" fill="var(--ink)">A → C : 3 (via B)</text>
  <text x="630" y="164" font-size="11" font-weight="700" fill="var(--svg-teal-stroke)">A → D : 5 (B→C→D)</text>
  <line x1="630" y1="180" x2="732" y2="180" stroke="var(--border)"/>
  <text x="681" y="198" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Dashed = unused</text>
  <text x="681" y="213" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Solid = SPF tree</text>
</svg>`
        }
      ],
      example: "<p><strong>Google Maps Highway Analogy:</strong> Driving straight down a congested city road (1 hop) can take 45 minutes, while taking two expressway bypass segments (2 hops) takes 18 minutes. Similarly, shortest-path routing with bandwidth/delay weights prefers <code>A → B → C → D</code> (3 hops, cost 5) over the fewer-hop <code>A → B → D</code> (2 hops, cost 7).</p>",
      numericals: [
        {
          question: "Trace Dijkstra's algorithm from source A on the unit-4CN.pptx graph: A-B=2, A-C=4, B-C=1, B-D=5, C-D=2. Find shortest distances and paths to all nodes.",
          solution: "<p><strong>Step 0 (Init):</strong> Visited = <code>{}</code>, Distances: <code>A=0, B=∞, C=∞, D=∞</code>.</p><p><strong>Step 1 (Pick A = 0):</strong> Mark <code>A</code> visited. Relax neighbours <code>B</code> and <code>C</code>: <code>dist[B] = min(∞, 0+2) = 2</code> (pred A); <code>dist[C] = min(∞, 0+4) = 4</code> (pred A).</p><p><strong>Step 2 (Pick B = 2):</strong> Smallest unvisited is <code>B(2)</code>. Mark <code>B</code> visited. Relax neighbours <code>C</code> and <code>D</code>:<br>• <code>dist[C] = min(4, 2+1) = 3</code> (improved! pred changes from A to B)<br>• <code>dist[D] = min(∞, 2+5) = 7</code> (pred B).</p><p><strong>Step 3 (Pick C = 3):</strong> Smallest unvisited is <code>C(3)</code>. Mark <code>C</code> visited. Relax unvisited neighbour <code>D</code>:<br>• <code>dist[D] = min(7, 3+2) = 5</code> (improved! pred changes from B to C).</p><p><strong>Step 4 (Pick D = 5):</strong> Mark <code>D</code> visited. All nodes settled.</p><p><strong>Final Answer:</strong> <code>A→B = 2</code> (<code>A→B</code>), <code>A→C = 3</code> (<code>A→B→C</code>), <code>A→D = 5</code> (<code>A→B→C→D</code>).</p>"
        },
        {
          question: "Added by AI — Exam Practice (6 Nodes): Undirected links are S-A=4, S-B=2, A-B=1, A-C=5, B-C=8, B-D=10, C-D=2, C-T=6, D-T=3. Find the shortest path from S to T using Dijkstra's algorithm.",
          solution: "<p><strong>Init:</strong> <code>S=0, A=∞, B=∞, C=∞, D=∞, T=∞</code>.</p><p><strong>1. Pick S(0):</strong> <code>A = 4(S), B = 2(S)</code>.</p><p><strong>2. Pick B(2):</strong> Relax A, C, D: <code>A = min(4, 2+1) = 3(B)</code>, <code>C = 2+8 = 10(B)</code>, <code>D = 2+10 = 12(B)</code>.</p><p><strong>3. Pick A(3):</strong> Relax C: <code>C = min(10, 3+5) = 8(A)</code>.</p><p><strong>4. Pick C(8):</strong> Relax D, T: <code>D = min(12, 8+2) = 10(C)</code>, <code>T = 8+6 = 14(C)</code>.</p><p><strong>5. Pick D(10):</strong> Relax T: <code>T = min(14, 10+3) = 13(D)</code>.</p><p><strong>6. Pick T(13):</strong> Done! Reconstruct via predecessors: <code>T ← D ← C ← A ← B ← S</code>, so shortest path is <strong><code>S → B → A → C → D → T</code> with total cost <code>2 + 1 + 5 + 2 + 3 = 13</code></strong>.</p>"
        }
      ],
      tables: [
        {
          title: "Intra-Domain (IGP) vs. Inter-Domain (EGP) Routing Protocols",
          headers: ["Category", "Protocols", "Scope", "Core Algorithm / Metric"],
          rows: [
            ["Intra-domain (IGP)", "RIP, OSPF, EIGRP, IS-IS", "Inside one Autonomous System (AS)", "RIP = Distance Vector (hops); OSPF/IS-IS = Link State (bandwidth cost)"],
            ["Inter-domain (EGP)", "BGP-4 (Border Gateway Protocol)", "Between different Autonomous Systems", "Path Vector (policy attributes, AS-PATH length, peering agreements)"]
          ]
        }
      ],
      keyPoints: [
        "Routing builds the map (control plane); forwarding moves each packet (data plane).",
        "Dijkstra requires non-negative link costs; negative edge weights can break its greedy finality assumption.",
        "Once Dijkstra marks a vertex visited, its shortest-path cost from the source never improves further.",
        "Always check whether a multi-hop path has lower total weight than a single direct high-cost link."
      ],
      examQuestions: [
        { q: "Differentiate between intra-domain and inter-domain routing protocols with two examples.", a: "Intra-domain (IGP) protocols route packets within a single Autonomous System (e.g., RIP, OSPF), optimizing metrics like hop count or link cost. Inter-domain (EGP) protocols route between different Autonomous Systems across the Internet (e.g., BGP), prioritizing routing policies and AS-PATH attributes." },
        { q: "Why does Dijkstra's algorithm fail if edges have negative weights?", a: "Dijkstra permanently settles the unvisited node with minimum distance assuming future paths can only add non-negative cost. A negative edge reachable later could yield a strictly shorter path to an already settled node." }
      ]
    },
    {
      id: "u4-distance-vector",
      sectionLabel: "Routing Algorithms",
      title: "2. Distance Vector Routing (Bellman-Ford & RIP)",
      importance: "High",
      coverage: "Partial",
      sources: "unit-4CN.pptx Slides 15–16 + Added by AI (Bellman-Ford, RIP, Count-to-Infinity, Split Horizon)",
      definition: "Distance Vector (DV) routing is a distributed routing algorithm in which each router maintains a vector (1D table) of minimum estimated distances to all destinations and periodically shares its entire vector only with its directly connected neighbours, updating routes via the Bellman-Ford equation.",
      steps: [
        "<strong>Step 1 — Local Initialization:</strong> Each router initially knows only the cost to itself (<code>0</code>) and the direct link costs to its immediate neighbours; all non-adjacent routers start with distance <code>∞</code>.",
        "<strong>Step 2 — Periodic Neighbour Exchange ('Routing by Rumor'):</strong> Every router sends a copy of its complete distance table to its immediate neighbours every periodic interval (e.g., every <strong>30 seconds</strong> in RIP) or upon a triggered change. Unlike Link-State routers, DV routers never flood topology maps to the whole network.",
        "<strong>Step 3 — Bellman-Ford Relaxation:</strong> When router <code>x</code> receives distance vector <code>D_v</code> from neighbour <code>v</code>, it updates its shortest estimated cost to every destination <code>y</code>:<br><code>D_x(y) = min over all neighbours v of { c(x, v) + D_v(y) }</code><br>If <code>v</code> offers a strictly lower total cost, <code>x</code> adopts <code>v</code> as its next hop for destination <code>y</code>.",
        "<strong>Added by AI — The Count-to-Infinity Problem & RIP Fixes:</strong> Because routers believe neighbours without knowing full paths, bad news (a link failure) travels slowly. If link <code>C–X</code> goes down while <code>B</code> thinks it can reach <code>X</code> in 2 hops (via <code>C</code>), <code>C</code> may wrongly accept <code>B</code>'s stale 2-hop advertisement and set its cost to 3; then <code>B</code> updates to 4, bouncing back and forth toward infinity!<br>Three classic mitigations stop or limit loops:<br>• <strong>Split Horizon:</strong> Never advertise a route back out of the same interface through which it was learned.<br>• <strong>Split Horizon with Poison Reverse:</strong> Advertise the route back to the neighbour you learned it from, but explicitly set its metric to <code>∞</code>.<br>• <strong>Define Infinity + Hold-Down Timers:</strong> Classic RIP sets <code>16 = ∞</code> (maximum usable path = 15 hops) and uses hold-down timers to ignore worse updates temporarily after a link fails."
      ],
      pptCorrection: {
        title: "PPT Error in unit-4CN.pptx Slides 15–16 (Incomplete Convergence to A→D = 6)",
        html: "<p>On <strong>Slide 16</strong> of <code>unit-4CN.pptx</code> (the 6-panel Distance Vector illustration using the graph <code>A-B=2, A-C=4, B-C=1, B-D=5, C-D=2</code>):</p><ul><li>In <strong>Panel 5</strong>, router <code>B</code> correctly discovers <code>B → D = 3</code> via <code>C</code> (<code>B-C=1</code> + <code>C-D=2</code>).</li><li>However, Panel 5 leaves <code>A</code>'s table at <code>D = 6 via C</code>, and <strong>Panel 6</strong> declares <em>\"Best route: A → C → D = 6\"</em>.</li><li><strong>Why that is wrong:</strong> In the very next DV round, <code>B</code> shares its updated vector <code>D_B(D) = 3</code> with <code>A</code>. Applying Bellman-Ford gives <code>c(A, B) + D_B(D) = 2 + 3 = 5 &lt; 6</code>. Thus Distance Vector must converge to the exact same shortest path as Dijkstra: <strong><code>A → B → C → D = 5</code></strong>.</li></ul>"
      },
      aiExpansion: {
        label: "Added by AI — RIPv2 Details & Poison Reverse Summary",
        html: "<p><strong>RIP (Routing Information Protocol):</strong> Uses UDP port <strong>520</strong>, sends full routing updates every <strong>30 s</strong>, invalidates a route if no update arrives within <strong>180 s</strong>, and flushes it at <strong>240 s</strong>. Because hop count stops at 15, RIP suits only small/medium networks and treats equal-bandwidth vs slow links identically.</p>"
      },
      diagrams: [
        {
          title: "Distance Vector Convergence (Corrected from unit-4CN.pptx S16) & Split Horizon",
          caption: "Left: Round-by-round Bellman-Ford convergence showing A improving D from 6 to 5 via B. Right: Split Horizon prevents C from echoing X's route back to B during failure.",
          svg: `<svg viewBox="0 0 760 265" role="img" aria-label="Distance vector Bellman-Ford convergence table and split horizon illustration">
  <rect x="0" y="0" width="760" height="265" rx="14" fill="var(--svg-bg)"/>
  <!-- Left Card: Corrected Convergence -->
  <rect x="18" y="18" width="415" height="229" rx="10" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="225" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Router A's Vector D_A(·) Across DV Rounds</text>

  <!-- Table headers -->
  <rect x="34" y="56" width="383" height="28" rx="6" fill="var(--svg-blue-fill)"/>
  <text x="90" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Round</text>
  <text x="195" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">D_A(B)</text>
  <text x="285" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">D_A(C)</text>
  <text x="370" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">D_A(D)</text>

  <text x="90" y="106" text-anchor="middle" font-size="11" fill="var(--ink)">t = 0 (Init)</text>
  <text x="195" y="106" text-anchor="middle" font-size="11" fill="var(--ink)">2 (direct)</text>
  <text x="285" y="106" text-anchor="middle" font-size="11" fill="var(--ink)">4 (direct)</text>
  <text x="370" y="106" text-anchor="middle" font-size="11" fill="var(--svg-muted)">∞</text>

  <line x1="34" y1="120" x2="417" y2="120" stroke="var(--border)"/>
  <text x="90" y="142" text-anchor="middle" font-size="11" fill="var(--ink)">t = 1 (from B,C)</text>
  <text x="195" y="142" text-anchor="middle" font-size="11" fill="var(--ink)">2 (direct)</text>
  <text x="285" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-teal-stroke)">3 (via B)</text>
  <text x="370" y="142" text-anchor="middle" font-size="11" fill="var(--svg-rose-stroke)">6 (via C)</text>

  <line x1="34" y1="156" x2="417" y2="156" stroke="var(--border)"/>
  <text x="90" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">t = 2 (B tells D=3)</text>
  <text x="195" y="178" text-anchor="middle" font-size="11" fill="var(--ink)">2 (direct)</text>
  <text x="285" y="178" text-anchor="middle" font-size="11" fill="var(--ink)">3 (via B)</text>
  <text x="370" y="178" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-teal-stroke)">5 (via B!)</text>

  <rect x="34" y="196" width="383" height="36" rx="8" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)"/>
  <text x="225" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">PPT Slide 16 stopped at t=1 (D=6). True DV converges at t=2 (D=5).</text>

  <!-- Right Card: Count-to-Infinity & Split Horizon -->
  <rect x="448" y="18" width="294" height="229" rx="10" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="595" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Split Horizon &amp; Poison Reverse</text>

  <circle cx="496" cy="110" r="22" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
  <text x="496" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">B</text>
  <circle cx="595" cy="110" r="22" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2"/>
  <text x="595" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">C</text>
  <circle cx="696" cy="110" r="22" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="2"/>
  <text x="696" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">X</text>

  <line x1="518" y1="110" x2="573" y2="110" stroke="var(--svg-stroke)" stroke-width="2.5"/>
  <text x="545" y="101" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">cost 1</text>

  <!-- Failed link C-X -->
  <line x1="617" y1="110" x2="674" y2="110" stroke="var(--svg-rose-stroke)" stroke-width="2.5" stroke-dasharray="4 3"/>
  <text x="645" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-rose-stroke)">✕ DOWN</text>

  <!-- Arrow C to B blocked / poisoned -->
  <path d="M585 138 Q545 170 508 138" fill="none" stroke="var(--svg-purple-stroke)" stroke-width="2" marker-end="url(#u4-arrow-dv)"/>
  <text x="595" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-purple-stroke)">C learned X via B earlier?</text>
  <text x="595" y="196" text-anchor="middle" font-size="10.5" fill="var(--ink)">• Split Horizon: C omits X to B</text>
  <text x="595" y="214" text-anchor="middle" font-size="10.5" fill="var(--ink)">• Poison Reverse: C tells B D(X) = ∞</text>
  <text x="595" y="232" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Stops B-C ping-pong loop (2→3→4→...)</text>

  <defs>
    <marker id="u4-arrow-dv" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-purple-stroke)"/>
    </marker>
  </defs>
</svg>`
        }
      ],
      example: "<p><strong>Highway Exit Sign Analogy:</strong> You stand at Junction A without a full map. Friend B texts you, \"From me, City D is 3 km away,\" and it takes 2 km to drive to B. Even without seeing the roads past B, you immediately know you can reach City D in <code>2 + 3 = 5</code> km via B.</p>",
      numericals: [
        {
          question: "Router X has direct links to neighbours Y (cost 2) and Z (cost 5). It receives distance vectors saying Y reaches destination N in 6 and Z reaches N in 2. Using Bellman-Ford, what is X's new distance and next hop to N?",
          solution: "<p>Evaluate every candidate neighbour using <code>c(X, v) + D_v(N)</code>:</p><ul><li>Via <code>Y</code>: <code>c(X, Y) + D_Y(N) = 2 + 6 = 8</code></li><li>Via <code>Z</code>: <code>c(X, Z) + D_Z(N) = 5 + 2 = 7</code></li></ul><p>Choose the minimum: <code>min(8, 7) = 7</code>. Router <strong>X sets D_X(N) = 7 with Next Hop = Z</strong>.</p>"
        },
        {
          question: "Added by AI — Count-to-Infinity Trace: In a linear 3-node topology A —1— B —1— C, initially B reaches C in 1 hop and A reaches C in 2 hops (via B). Link B–C fails. Trace the first 4 update rounds WITHOUT Split Horizon.",
          solution: "<p><strong>Before failure:</strong> <code>B→C = 1</code>, <code>A→C = 2 (via B)</code>.</p><p><strong>Round 1:</strong> Link <code>B–C</code> breaks. B looks for alternatives and hears A claiming <code>D_A(C) = 2</code>. Not knowing A's path goes through B itself, B updates <code>D_B(C) = 1 + 2 = 3 (via A)</code>.</p><p><strong>Round 2:</strong> A receives B's new vector <code>3</code>; since A's next hop for C is B, A must update to <code>1 + 3 = 4 (via B)</code>.</p><p><strong>Round 3:</strong> B receives <code>4</code> from A and updates to <code>1 + 4 = 5 (via A)</code>.</p><p><strong>Round 4:</strong> A updates to <code>6 (via B)</code>. This continues until the protocol's infinity threshold (<code>16</code> in RIP, taking minutes unless triggered updates + poison reverse intervene).</p>"
        }
      ],
      keyPoints: [
        "Distance Vector shares its full routing table ONLY with immediate neighbours ('tell your neighbours what you know about the world').",
        "Relies on the Bellman-Ford equation: D_x(y) = min_v { c(x,v) + D_v(y) }.",
        "Good news (lower costs) propagates quickly; bad news (link failures) suffers from slow convergence / Count-to-Infinity.",
        "Split Horizon with Poison Reverse eliminates 2-node routing loops, though 3+ node loops still need hold-down timers or infinity limits (RIP max = 15 hops)."
      ],
      examQuestions: [
        { q: "What is the Count-to-Infinity problem in Distance Vector routing, and how does Split Horizon help?", a: "When a link fails, two neighbours can mistakenly use each other's stale distance estimates to form a forwarding loop whose hop count increments endlessly toward infinity. Split Horizon prevents a router from advertising a route back on the interface from which it was learned, stopping two-node ping-pong loops." },
        { q: "Why does RIP define 16 as infinity?", a: "To put an upper bound on the Count-to-Infinity loop so unreachable destinations eventually converge, limiting RIP networks to a maximum diameter of 15 hops." }
      ]
    },
    {
      id: "u4-link-state",
      sectionLabel: "Routing Algorithms",
      title: "3. Link State Routing (OSPF) & DV vs. LS Comparison",
      importance: "High",
      coverage: "Partial",
      sources: "unit-4CN.pptx Slides 13–14 + Added by AI (LSA Flooding, LSDB Synchronization, DV vs LS Comparison)",
      definition: "Link State (LS) routing is a topology-aware algorithm in which every router measures its own directly attached link costs, floods that local link information across the entire routing domain via Link-State Advertisements (LSAs), assembles an identical complete map (LSDB), and independently runs Dijkstra's SPF algorithm.",
      steps: [
        "<strong>Step 1 — Discover Neighbours (Hello Protocol):</strong> When a router boots or brings up an interface, it sends small <code>Hello</code> packets on every link so directly attached neighbours learn each other's Router ID and verify bidirectional reachability.",
        "<strong>Step 2 — Measure Link Cost:</strong> Each router determines the cost to every active neighbour (in OSPF, typically inversely proportional to interface bandwidth: <code>Cost = Reference Bandwidth / Interface Bandwidth</code>, e.g., 100 Mbps / link speed; round-trip delay probes are also conceptually used).",
        "<strong>Step 3 — Construct &amp; Flood Link-State Advertisements (LSAs):</strong> Each router packages its Router ID, list of adjacent neighbours, link costs, and a monotonically increasing <strong>Sequence Number</strong> + <strong>Age timer</strong> into an LSA (also called LSP). Every router reliably floods incoming LSAs out of all interfaces except the arrival interface.",
        "<strong>Step 4 — Synchronize the Link-State Database (LSDB):</strong> Because every router receives every other router's LSAs and drops duplicates/older sequence numbers, every router inside the area converges to the <strong>exact same complete topology graph</strong>.",
        "<strong>Step 5 — Run Dijkstra Locally &amp; Populate Forwarding Table:</strong> Independently on its own synchronized LSDB, each router executes Dijkstra's Shortest Path First algorithm rooted at itself to compute loop-free shortest paths to every destination.",
        "<strong>Added by AI — Why OSPF Uses Areas (Hierarchy):</strong> Flooding every link flap across thousands of routers wastes CPU and bandwidth. OSPF divides large ASes into <strong>Areas</strong> connected via a central backbone (<strong>Area 0</strong>). Full LSA flooding and Dijkstra calculations stay confined inside each area, while Area Border Routers (ABRs) summarize prefixes between areas."
      ],
      aiExpansion: {
        label: "Added by AI — Why Link-State Avoids Count-to-Infinity",
        html: "<p>Because every router holds the full topology graph rather than second-hand neighbour distances, if link <code>C–X</code> goes down, <code>C</code> immediately floods an updated LSA without link <code>C–X</code>. Every router deletes that single edge from its LSDB and recomputes Dijkstra — converging in seconds with zero Count-to-Infinity loops.</p>"
      },
      diagrams: [
        {
          title: "Five-Step Link State Routing Pipeline (from unit-4CN.pptx Slide 14)",
          caption: "Unlike Distance Vector ('tell neighbours everything you know'), Link State is 'tell the whole world only about your direct neighbours' so every router computes its own SPF tree.",
          svg: `<svg viewBox="0 0 760 220" role="img" aria-label="5-step Link State OSPF pipeline: Hello, Measure Cost, Flood LSA, Build LSDB, Run Dijkstra">
  <rect x="0" y="0" width="760" height="220" rx="14" fill="var(--svg-bg)"/>

  <rect x="20" y="42" width="128" height="106" rx="10" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
  <text x="84" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-blue-stroke)">STEP 1</text>
  <text x="84" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Discover</text>
  <text x="84" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Neighbours</text>
  <text x="84" y="129" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Hello packets</text>

  <line x1="148" y1="95" x2="167" y2="95" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#u4-arrow-ls)"/>

  <rect x="170" y="42" width="128" height="106" rx="10" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2"/>
  <text x="234" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-teal-stroke)">STEP 2</text>
  <text x="234" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Measure Link</text>
  <text x="234" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Costs</text>
  <text x="234" y="129" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">BW / delay metric</text>

  <line x1="298" y1="95" x2="317" y2="95" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#u4-arrow-ls)"/>

  <rect x="320" y="42" width="128" height="106" rx="10" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2"/>
  <text x="384" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-amber-stroke)">STEP 3</text>
  <text x="384" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Flood LSA</text>
  <text x="384" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">to All Routers</text>
  <text x="384" y="129" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Seq # + Age timer</text>

  <line x1="448" y1="95" x2="467" y2="95" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#u4-arrow-ls)"/>

  <rect x="470" y="42" width="128" height="106" rx="10" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="2"/>
  <text x="534" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-purple-stroke)">STEP 4</text>
  <text x="534" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Build Full</text>
  <text x="534" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">LSDB Graph</text>
  <text x="534" y="129" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Identical map</text>

  <line x1="598" y1="95" x2="617" y2="95" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#u4-arrow-ls)"/>

  <rect x="620" y="42" width="120" height="106" rx="10" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="2"/>
  <text x="680" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-rose-stroke)">STEP 5</text>
  <text x="680" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Run Dijkstra</text>
  <text x="680" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Locally</text>
  <text x="680" y="129" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">SPF route table</text>

  <rect x="60" y="168" width="640" height="34" rx="8" fill="var(--svg-card)" stroke="var(--border)"/>
  <text x="380" y="189" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">Example Protocol: OSPF (Open Shortest Path First) — IP Protocol 89, fast convergence, Area 0 backbone</text>

  <defs>
    <marker id="u4-arrow-ls" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-stroke)"/>
    </marker>
  </defs>
</svg>`
        }
      ],
      example: "<p><strong>Shared Metro Map Analogy:</strong> Every metro station posts a notice listing only the tunnels directly connected to it and their travel times. Those notices are copied to every station booth so every station manager holds the complete city metro map and independently finds the fastest route.</p>",
      numericals: [
        {
          question: "Added by AI — OSPF Link Cost Calculation: Using OSPF's default Reference Bandwidth of 100 Mbps (10^8 bps), calculate the OSPF cost of a 100 Mbps FastEthernet link, a 10 Mbps Ethernet link, and a 1 Gbps GigabitEthernet link (cost = max(1, floor(RefBW / BW))).",
          solution: "<p><code>Cost = max(1, 100 Mbps / Interface BW)</code>:</p><ul><li><strong>10 Mbps link:</strong> <code>100 / 10 = 10</code></li><li><strong>100 Mbps link:</strong> <code>100 / 100 = 1</code></li><li><strong>1 Gbps link:</strong> <code>100 / 1000 = 0.1</code> → clamped to minimum integer <strong><code>1</code></strong>!</li></ul><p><em>Exam Insight:</em> With the legacy 100 Mbps reference bandwidth, 100 Mbps and 1 Gbps links tie at cost 1; engineers raise the OSPF reference bandwidth (e.g., to 10 Gbps or 100 Gbps) in modern gigabit networks.</p>"
        }
      ],
      tables: [
        {
          title: "Distance Vector vs. Link State Routing (High-Frequency Exam Comparison)",
          headers: ["Feature", "Distance Vector (e.g., RIP)", "Link State (e.g., OSPF, IS-IS)"],
          rows: [
            ["Information shared", "Full distance vector (all known destinations + costs)", "Only directly attached link states (LSAs)"],
            ["Who receives updates", "Only immediate neighbours", "Flooded to all routers in the area"],
            ["Network view at router", "Local next-hop costs only ('routing by rumor')", "Complete topology graph (LSDB)"],
            ["Core algorithm", "Bellman-Ford", "Dijkstra Shortest Path First (SPF)"],
            ["Convergence speed", "Slow; vulnerable to Count-to-Infinity", "Fast; loop-free once LSDB synchronizes"],
            ["CPU & Memory overhead", "Very low", "Higher (stores full LSDB + runs Dijkstra)"],
            ["Triggered vs Periodic", "Periodic (every 30 s in RIP) + triggered", "Event-driven flooding on link change (plus rare refresh)"]
          ]
        }
      ],
      keyPoints: [
        "Link State routers tell everyone about their neighbours; Distance Vector routers tell their neighbours about everyone.",
        "Sequence numbers and aging prevent old flooded LSAs from overwriting fresh topology updates.",
        "Distance Vector takes less RAM/CPU, whereas Link State scales better and converges much faster in enterprise networks."
      ],
      examQuestions: [
        { q: "List the five steps of Link State routing.", a: "1) Discover neighbours using Hello packets, 2) Measure link cost to each neighbour, 3) Build an LSA/LSP packet, 4) Flood the LSA reliably to all routers to form an identical LSDB, and 5) Run Dijkstra's algorithm locally to build the routing table." },
        { q: "Which routing algorithm is better for large networks with frequent link changes: Distance Vector or Link State?", a: "Link State (such as OSPF), because it avoids Count-to-Infinity, floods only changed link states rather than entire routing tables, converges rapidly, and supports hierarchical Areas." }
      ]
    },
    {
      id: "u4-ipv4-header",
      sectionLabel: "IP Packet Headers",
      title: "4. IPv4 Header Format & Fragmentation",
      importance: "High",
      coverage: "Missing",
      sources: "Added by AI (missing from PPTs; only 1 bullet on fragmentation in unit-5CN.pdf p.4)",
      definition: "The IPv4 packet header is a variable-length 20-to-60-byte control block prefixed to every Network Layer datagram, carrying source/destination 32-bit addresses, hop limit (TTL), protocol demultiplexing ID, header checksum, and fragmentation fields.",
      steps: [
        "<strong>Added by AI — Understanding the 32-Bit Row Layout:</strong> Every row in the standard IPv4 header diagram is 32 bits (4 bytes) wide. There are <strong>5 mandatory rows</strong> (<code>5 × 4 = 20 bytes</code>) plus an optional Options + Padding section of up to 40 bytes (making a maximum header of <strong>60 bytes</strong>).",
        "<strong>Row 1 (Bytes 0–3): Version (4b) + IHL (4b) + Type of Service / DSCP+ECN (8b) + Total Length (16b):</strong><br>• <strong>Version = 4</strong> (binary <code>0100</code>).<br>• <strong>IHL (Internet Header Length, 4 bits):</strong> Count of 32-bit (4-byte) words in the header. Minimum value is <code>5</code> (<code>5 × 4 = 20 B</code>); maximum value is <code>15</code> (<code>15 × 4 = 60 B</code>).<br>• <strong>ToS / DSCP (6b) + ECN (2b):</strong> Differentiates QoS traffic priority and signals Explicit Congestion Notification.<br>• <strong>Total Length (16 bits):</strong> Total size of <em>header + payload</em> in bytes (min 20 B, max <code>2^16 - 1 = 65,535 bytes</code>).",
        "<strong>Row 2 (Bytes 4–7) — Fragmentation Fields: Identification (16b) + Flags (3b) + Fragment Offset (13b):</strong><br>• <strong>Identification (16 bits):</strong> Shared ID copied into every fragment of the same original datagram so the receiver knows which pieces belong together.<br>• <strong>Flags (3 bits):</strong> Bit 0 = reserved (<code>0</code>); Bit 1 = <strong>DF</strong> (Don't Fragment; if <code>1</code> and packet exceeds link MTU, router drops it and returns ICMP Fragmentation Needed); Bit 2 = <strong>MF</strong> (More Fragments; <code>1</code> on every fragment except the last, <code>0</code> on the last fragment or an unfragmented packet).<br>• <strong>Fragment Offset (13 bits):</strong> Position of this fragment's payload inside the original packet's payload, measured in <strong>8-byte blocks</strong> (why? <code>13 bits × 8 = 2^16 = 65,536</code> bytes!). Because offsets count in multiples of 8, every non-final fragment's <em>payload</em> must be a multiple of 8 bytes.",
        "<strong>Row 3 (Bytes 8–11): TTL (8b) + Protocol (8b) + Header Checksum (16b):</strong><br>• <strong>Time to Live (TTL, 8 bits):</strong> Decremented by 1 at every Layer 3 router; if TTL reaches <code>0</code>, the packet is dropped and an ICMP Time Exceeded message is sent back (prevents routing loops from looping forever; used by <code>traceroute</code>).<br>• <strong>Protocol (8 bits):</strong> Tells the destination host which Layer 4 protocol receives the payload (e.g., <code>1 = ICMP</code>, <code>6 = TCP</code>, <code>17 = UDP</code>, <code>89 = OSPF</code>).<br>• <strong>Header Checksum (16 bits):</strong> Covers <em>only the IPv4 header</em> (not the payload). Every router must recompute it at each hop because TTL changes.",
        "<strong>Rows 4 &amp; 5 (Bytes 12–19) + Options:</strong> <strong>Source IP Address (32b)</strong>, <strong>Destination IP Address (32b)</strong>, followed by optional <strong>Options &amp; Padding (0–40 bytes)</strong> padded to a multiple of 4 bytes."
      ],
      aiExpansion: {
        label: "Added by AI — Complete Topic Coverage",
        html: "<p>All 14 course PPTs omit the IPv4 header diagram and field-level fragmentation math (mentioning only in passing that IPv4 allows router fragmentation). Every field, bit width, and fragmentation calculation below is added to cover the CSE306 Unit IV syllabus in full.</p>"
      },
      diagrams: [
        {
          title: "IPv4 Datagram Header Format (20 Bytes Fixed + 0–40 Bytes Options)",
          caption: "Five 32-bit mandatory rows (IHL = 5 → 20 bytes). Notice Total Length counts header + data, Fragment Offset counts in 8-byte units, and Header Checksum protects only the header.",
          svg: `<svg viewBox="0 0 760 325" role="img" aria-label="32-bit wide IPv4 header diagram showing Version, IHL, DSCP, Total Length, Identification, Flags, Offset, TTL, Protocol, Checksum, Source IP, Destination IP">
  <rect x="0" y="0" width="760" height="325" rx="14" fill="var(--svg-bg)"/>
  <!-- Bit scale -->
  <text x="80" y="24" font-size="11" font-weight="700" fill="var(--svg-muted)">0</text>
  <text x="160" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">4</text>
  <text x="240" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">8</text>
  <text x="400" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">16</text>
  <text x="460" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">19</text>
  <text x="560" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">24</text>
  <text x="720" y="24" text-anchor="end" font-size="11" font-weight="700" fill="var(--svg-muted)">31 bits</text>

  <!-- Row labels -->
  <text x="68" y="60" text-anchor="end" font-size="10.5" fill="var(--svg-muted)">0–3 B</text>
  <text x="68" y="106" text-anchor="end" font-size="10.5" fill="var(--svg-muted)">4–7 B</text>
  <text x="68" y="152" text-anchor="end" font-size="10.5" fill="var(--svg-muted)">8–11 B</text>
  <text x="68" y="198" text-anchor="end" font-size="10.5" fill="var(--svg-muted)">12–15 B</text>
  <text x="68" y="244" text-anchor="end" font-size="10.5" fill="var(--svg-muted)">16–19 B</text>
  <text x="68" y="290" text-anchor="end" font-size="10.5" fill="var(--svg-muted)">20+ B</text>

  <!-- Row 1 -->
  <rect x="80" y="34" width="80" height="42" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.5"/>
  <text x="120" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Version</text>
  <text x="120" y="69" text-anchor="middle" font-size="10" fill="var(--svg-muted)">4 bits (=4)</text>

  <rect x="160" y="34" width="80" height="42" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.5"/>
  <text x="200" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">IHL</text>
  <text x="200" y="69" text-anchor="middle" font-size="10" fill="var(--svg-muted)">4 bits (5–15)</text>

  <rect x="240" y="34" width="160" height="42" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>
  <text x="320" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Type of Service (DSCP/ECN)</text>
  <text x="320" y="69" text-anchor="middle" font-size="10" fill="var(--svg-muted)">8 bits</text>

  <rect x="400" y="34" width="320" height="42" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/>
  <text x="560" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Total Length (Header + Data)</text>
  <text x="560" y="69" text-anchor="middle" font-size="10" fill="var(--svg-muted)">16 bits (max 65,535 bytes)</text>

  <!-- Row 2 -->
  <rect x="80" y="80" width="320" height="42" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.5"/>
  <text x="240" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Identification</text>
  <text x="240" y="115" text-anchor="middle" font-size="10" fill="var(--svg-muted)">16 bits (same across all fragments)</text>

  <rect x="400" y="80" width="60" height="42" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.5"/>
  <text x="430" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Flags</text>
  <text x="430" y="115" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">0|DF|MF</text>

  <rect x="460" y="80" width="260" height="42" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.5"/>
  <text x="590" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Fragment Offset</text>
  <text x="590" y="115" text-anchor="middle" font-size="10" fill="var(--svg-muted)">13 bits (in 8-byte blocks)</text>

  <!-- Row 3 -->
  <rect x="80" y="126" width="160" height="42" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.5"/>
  <text x="160" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Time to Live (TTL)</text>
  <text x="160" y="161" text-anchor="middle" font-size="10" fill="var(--svg-muted)">8 bits (hop counter)</text>

  <rect x="240" y="126" width="160" height="42" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>
  <text x="320" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Protocol</text>
  <text x="320" y="161" text-anchor="middle" font-size="10" fill="var(--svg-muted)">8 bits (TCP=6, UDP=17)</text>

  <rect x="400" y="126" width="320" height="42" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.5"/>
  <text x="560" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Header Checksum</text>
  <text x="560" y="161" text-anchor="middle" font-size="10" fill="var(--svg-muted)">16 bits (recomputed at every router!)</text>

  <!-- Row 4 -->
  <rect x="80" y="172" width="640" height="42" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
  <text x="400" y="192" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Source IPv4 Address (32 bits)</text>
  <text x="400" y="207" text-anchor="middle" font-size="10" fill="var(--svg-muted)">e.g., 192.168.1.10</text>

  <!-- Row 5 -->
  <rect x="80" y="218" width="640" height="42" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
  <text x="400" y="238" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Destination IPv4 Address (32 bits)</text>
  <text x="400" y="253" text-anchor="middle" font-size="10" fill="var(--svg-muted)">e.g., 142.250.183.14</text>

  <!-- Row 6 -->
  <rect x="80" y="264" width="640" height="42" fill="var(--svg-bg)" stroke="var(--svg-muted)" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="400" y="284" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-muted)">Options (0–40 bytes) + Padding (if IHL &gt; 5)</text>
  <text x="400" y="299" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Followed by Layer 4 Payload (TCP / UDP / ICMP)</text>
</svg>`
        }
      ],
      example: "<p><strong>Shipping Freight Crate Analogy:</strong> An oversized truck crate (4000-byte datagram) reaches a narrow tunnel (1500-byte MTU bridge). The bridge crew splits the cargo into three smaller labelled boxes bearing the same shipment ID (<code>Identification</code>), tagging each box with how far inside the original crate its cargo started (<code>Fragment Offset ÷ 8</code>) and whether more boxes follow (<code>MF = 1</code> vs <code>0</code>).</p>",
      numericals: [
        {
          question: "An IPv4 datagram arrives with the first 4 bytes in hex: 46 00 00 4C. Find (a) IP version, (b) header length in bytes, (c) options size, and (d) payload data length.",
          solution: "<p>Break the first 4 bytes into fields: <code>0x4</code> | <code>0x6</code> | <code>0x00</code> | <code>0x004C</code>:</p><ul><li><strong>(a) Version:</strong> First hex nibble = <code>4</code> → IPv4.</li><li><strong>(b) Header length:</strong> Second nibble <code>IHL = 6</code> words → <code>6 × 4 = 24 bytes</code>.</li><li><strong>(c) Options size:</strong> <code>24 - 20 = 4 bytes</code> of options/padding.</li><li><strong>(d) Payload length:</strong> Total Length = <code>0x004C = (4 × 16) + 12 = 76 bytes</code>. Payload = <code>Total Length - Header Length = 76 - 24 = 52 bytes</code>.</li></ul>"
        },
        {
          question: "A 4000-byte IPv4 datagram (20-byte IP header + 3980-byte data) with Identification = 777 enters a link with MTU = 1500 bytes. Compute Total Length, MF flag, and Fragment Offset for every fragment.",
          solution: "<p>Max payload per fragment = <code>MTU - IP header = 1500 - 20 = 1480 bytes</code>. Check divisibility by 8: <code>1480 ÷ 8 = 185</code> (exact multiple of 8!).</p><ul><li><strong>Fragment 1:</strong> Data bytes <code>0..1479</code> (1480 B). Total Length = <code>1480 + 20 = 1500</code>, <code>MF = 1</code>, <code>Offset = 0 / 8 = 0</code>.</li><li><strong>Fragment 2:</strong> Data bytes <code>1480..2959</code> (1480 B). Total Length = <code>1500</code>, <code>MF = 1</code>, <code>Offset = 1480 / 8 = 185</code>.</li><li><strong>Fragment 3 (Last):</strong> Remaining data = <code>3980 - 2960 = 1020 bytes</code> (bytes <code>2960..3979</code>). Total Length = <code>1020 + 20 = 1040</code>, <code>MF = 0</code>, <code>Offset = 2960 / 8 = 370</code>.</li></ul><p>Check sum of fragment payloads: <code>1480 + 1480 + 1020 = 3980 bytes</code>.</p>"
        }
      ],
      keyPoints: [
        "IHL is measured in 4-byte (32-bit) words; Total Length is in 1-byte units; Fragment Offset is in 8-byte blocks.",
        "Every router decrements TTL and recomputes the IPv4 Header Checksum.",
        "Protocol field values you must memorize for exams: ICMP = 1, TCP = 6, UDP = 17, OSPF = 89.",
        "Reassembly of IPv4 fragments happens ONLY at the final destination host, never at intermediate routers."
      ],
      examQuestions: [
        { q: "Why does the IPv4 Fragment Offset field count in 8-byte units instead of 1-byte units?", a: "Because Total Length is 16 bits (up to 65,535 bytes) while Fragment Offset is only 13 bits (0–8191). Multiplying 13-bit values by 8 spans the entire 65,536-byte datagram range while keeping every non-final fragment aligned to 8 bytes." },
        { q: "Why is there an IPv4 Header Checksum but no payload checksum?", a: "Error checking of payload bytes is left to Layer 2 frame CRCs and Layer 4 TCP/UDP checksums so routers do not waste time checksumming large payloads; routers only need to verify the header whose TTL changes at each hop." }
      ]
    },
    {
      id: "u4-ipv6-header",
      sectionLabel: "IP Packet Headers",
      title: "5. IPv6 Header Format & IPv4 vs. IPv6 Comparison",
      importance: "High",
      coverage: "Missing",
      sources: "Added by AI (missing from PPTs; only 128-bit mention in Network layer.pptx Slide 2)",
      definition: "The IPv6 base header is a streamlined, fixed-size 40-byte control block with 128-bit source/destination addresses and only 8 fields, eliminating router-level fragmentation, options bloat, and header checksums in favor of fast hardware forwarding and chained Next Header extensions.",
      steps: [
        "<strong>Added by AI — Fixed 40-Byte Header (8 Fields Total):</strong> Although IPv6 addresses are 4× longer (128 bits instead of 32 bits), the base header is only twice IPv4's minimum size (<code>40 bytes</code> vs <code>20 bytes</code>) and <strong>never varies in length</strong>—so routers no longer need an IHL field or variable header parsing.",
        "<strong>The 8 Fields of the IPv6 Base Header:</strong><br>1. <strong>Version (4 bits):</strong> Always <code>6</code> (<code>0110</code>).<br>2. <strong>Traffic Class (8 bits):</strong> QoS priority / DSCP + ECN (replaces IPv4 ToS).<br>3. <strong>Flow Label (20 bits):</strong> Tags packets belonging to the same real-time flow (e.g., voice/video stream) so routers handle them uniformly without inspecting Layer 4 ports.<br>4. <strong>Payload Length (16 bits):</strong> Length of everything <em>after</em> the 40-byte base header (extension headers + upper-layer data). Compare with IPv4's Total Length!<br>5. <strong>Next Header (8 bits):</strong> Identifies either the first IPv6 Extension Header (e.g., <code>0 = Hop-by-Hop</code>, <code>44 = Fragment</code>) or the final Layer 4 protocol (<code>6 = TCP</code>, <code>17 = UDP</code>, <code>58 = ICMPv6</code>).<br>6. <strong>Hop Limit (8 bits):</strong> Equivalent to IPv4 TTL; decremented by 1 per router.<br>7. <strong>Source Address (128 bits = 16 bytes)</strong>.<br>8. <strong>Destination Address (128 bits = 16 bytes)</strong>.",
        "<strong>What Was Removed From IPv6 &amp; Why:</strong><br>• <strong>No Header Checksum:</strong> Routers no longer waste CPU recalculating checksums on every hop when Hop Limit decreases (Layer 2 Ethernet CRC + mandatory Layer 4 UDP/TCP pseudo-header checksum cover errors).<br>• <strong>No Router-Side Fragmentation:</strong> Intermediate routers NEVER fragment IPv6 packets. Instead, they drop oversized packets and return an ICMPv6 <em>Packet Too Big</em> error so the <strong>source host</strong> learns the Path MTU (guaranteed IPv6 minimum link MTU = <strong>1280 bytes</strong>).<br>• <strong>No Inline Options Field:</strong> Rarely used options move into chained <strong>Extension Headers</strong> processed mostly only by the destination."
      ],
      aiExpansion: {
        label: "Added by AI — Extension Header Chain Rule",
        html: "<p>Extension headers form a linked list: Base Header (<code>Next Header = 43</code> Routing) → Routing Header (<code>Next Header = 50</code> ESP encryption) → ESP Header (<code>Next Header = 6</code> TCP) → TCP Segment. Only the Hop-by-Hop header (<code>0</code>) must be inspected by intermediate routers.</p>"
      },
      diagrams: [
        {
          title: "IPv6 Fixed 40-Byte Base Header Layout (Only 8 Fields)",
          caption: "Bytes 0–7 hold all metadata; Bytes 8–23 hold the 128-bit Source Address; Bytes 24–39 hold the 128-bit Destination Address. Fixed 40B size makes ASIC forwarding fast.",
          svg: `<svg viewBox="0 0 760 315" role="img" aria-label="IPv6 40-byte fixed header showing Version, Traffic Class, Flow Label, Payload Length, Next Header, Hop Limit, 128-bit Source and Destination Addresses">
  <rect x="0" y="0" width="760" height="315" rx="14" fill="var(--svg-bg)"/>
  <text x="80" y="24" font-size="11" font-weight="700" fill="var(--svg-muted)">0</text>
  <text x="160" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">4</text>
  <text x="320" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">12</text>
  <text x="400" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">16</text>
  <text x="560" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">24</text>
  <text x="720" y="24" text-anchor="end" font-size="11" font-weight="700" fill="var(--svg-muted)">31 bits</text>

  <text x="68" y="60" text-anchor="end" font-size="10.5" fill="var(--svg-muted)">0–3 B</text>
  <text x="68" y="106" text-anchor="end" font-size="10.5" fill="var(--svg-muted)">4–7 B</text>
  <text x="68" y="166" text-anchor="end" font-size="10.5" fill="var(--svg-muted)">8–23 B</text>
  <text x="68" y="242" text-anchor="end" font-size="10.5" fill="var(--svg-muted)">24–39 B</text>

  <!-- Row 1 -->
  <rect x="80" y="34" width="80" height="42" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.5"/>
  <text x="120" y="53" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Version</text>
  <text x="120" y="68" text-anchor="middle" font-size="10" fill="var(--svg-muted)">4 bits (=6)</text>

  <rect x="160" y="34" width="160" height="42" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>
  <text x="240" y="53" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Traffic Class</text>
  <text x="240" y="68" text-anchor="middle" font-size="10" fill="var(--svg-muted)">8 bits (QoS/ECN)</text>

  <rect x="320" y="34" width="400" height="42" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.5"/>
  <text x="520" y="53" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Flow Label</text>
  <text x="520" y="68" text-anchor="middle" font-size="10" fill="var(--svg-muted)">20 bits (real-time stream tag)</text>

  <!-- Row 2 -->
  <rect x="80" y="80" width="320" height="42" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/>
  <text x="240" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Payload Length</text>
  <text x="240" y="114" text-anchor="middle" font-size="10" fill="var(--svg-muted)">16 bits (excludes 40 B base header!)</text>

  <rect x="400" y="80" width="160" height="42" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>
  <text x="480" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Next Header</text>
  <text x="480" y="114" text-anchor="middle" font-size="10" fill="var(--svg-muted)">8 bits (ext / L4 proto)</text>

  <rect x="560" y="80" width="160" height="42" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)" stroke-width="1.5"/>
  <text x="640" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Hop Limit</text>
  <text x="640" y="114" text-anchor="middle" font-size="10" fill="var(--svg-muted)">8 bits (= IPv4 TTL)</text>

  <!-- Source Address (128 bits) -->
  <rect x="80" y="128" width="640" height="68" fill="var(--svg-card)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
  <text x="400" y="158" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Source IPv6 Address (128 bits = 16 bytes)</text>
  <text x="400" y="179" text-anchor="middle" font-size="11" fill="var(--svg-muted)">e.g., 2001:db8:85a3::8a2e:370:7334</text>

  <!-- Destination Address (128 bits) -->
  <rect x="80" y="202" width="640" height="68" fill="var(--svg-card)" stroke="var(--svg-teal-stroke)" stroke-width="1.8"/>
  <text x="400" y="232" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Destination IPv6 Address (128 bits = 16 bytes)</text>
  <text x="400" y="253" text-anchor="middle" font-size="11" fill="var(--svg-muted)">Chained directly to Extension Headers or TCP/UDP payload</text>

  <rect x="80" y="280" width="640" height="24" rx="6" fill="var(--svg-amber-fill)"/>
  <text x="400" y="296" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Removed from IPv4: IHL, Identification, Flags, Fragment Offset, Header Checksum, Inline Options</text>
</svg>`
        }
      ],
      example: "<p><strong>Airport Express Lane Analogy:</strong> An IPv4 packet forces every checkpoint officer (router) to measure the luggage length (IHL), verify a seal checksum at every gate, and split oversized bags along the way. An IPv6 packet uses a single standardized 40-byte express ticket with no router-side bag splitting and no gate checksum—letting routers forward packets at wire speed.</p>",
      numericals: [
        {
          question: "An IPv6 packet carries a 40-byte base header, a 24-byte Routing Extension Header, and a 500-byte TCP segment. What are (a) the Payload Length field in the base header, (b) Next Header in the base header, (c) Next Header in the Routing header, and (d) total packet size on the wire (excluding L2)?",
          solution: "<ul><li><strong>(a) Payload Length:</strong> Counts everything <em>after</em> the 40-byte base header → <code>24 (Routing) + 500 (TCP) = 524 bytes</code>.</li><li><strong>(b) Base Next Header:</strong> Points to the Routing header = <strong><code>43</code></strong>.</li><li><strong>(c) Routing Header Next Header:</strong> Points to the TCP segment = <strong><code>6</code></strong>.</li><li><strong>(d) Total L3 packet size:</strong> <code>40 + 524 = 564 bytes</code>.</li></ul>"
        }
      ],
      tables: [
        {
          title: "IPv4 vs. IPv6 Header & Protocol Architecture Comparison",
          headers: ["Feature", "IPv4", "IPv6"],
          rows: [
            ["Address Size", "32 bits (~4.3 billion addresses)", "128 bits (~3.4 × 10^38 addresses)"],
            ["Header Size", "Variable: 20 to 60 bytes (IHL field needed)", "Fixed: 40 bytes (no IHL field)"],
            ["Number of Base Fields", "12 mandatory fields (+ Options)", "8 fields total (cleaner hardware lookup)"],
            ["Length Field Meaning", "Total Length (header + payload)", "Payload Length (payload + ext headers only)"],
            ["Header Checksum", "Present (recomputed at every router)", "Removed (covered by L2 CRC & L4 checksum)"],
            ["Fragmentation", "Routers AND source can fragment", "Source host only (Path MTU ≥ 1280 B)"],
            ["Broadcast Support", "Yes (directed & limited broadcast)", "No broadcast (uses Multicast & Anycast)"],
            ["Address Configuration", "Manual / DHCP", "SLAAC (Stateless Autoconf) + DHCPv6"]
          ]
        }
      ],
      keyPoints: [
        "IPv6 base header is always 40 bytes and has 8 fields (compared to IPv4's 20–60 bytes and 12 fields).",
        "IPv4 Total Length includes the 20B+ header; IPv6 Payload Length excludes the 40B base header.",
        "IPv6 routers NEVER fragment packets; minimum required link MTU for IPv6 is 1280 bytes.",
        "Protocol field in IPv4 is renamed Next Header in IPv6."
      ],
      examQuestions: [
        { q: "Why does the IPv6 header contain fewer fields than the IPv4 header despite having 4× larger addresses?", a: "IPv6 drops IHL (fixed 40-byte header), Identification/Flags/Fragment Offset (no router fragmentation), and Header Checksum (redundant with L2 CRC and L4 checksums), keeping only 8 fields for faster router processing." },
        { q: "What happens if an IPv6 packet is larger than the MTU of a link along the route?", a: "The router drops the packet and returns an ICMPv6 'Packet Too Big' message containing the link's MTU so the sender lowers its packet size via Path MTU Discovery." }
      ]
    },
    {
      id: "u4-ipv6-addressing",
      sectionLabel: "IPv6 Addressing",
      title: "6. IPv6 Addressing: Representation, Types & SLAAC",
      importance: "Medium",
      coverage: "Missing",
      sources: "Added by AI (missing from PPTs)",
      definition: "IPv6 uses 128-bit addresses written as eight 16-bit hexadecimal groups (hextets) separated by colons, organized into Unicast, Multicast, and Anycast types with hierarchical global prefixes, auto-configured link-local addresses, and built-in zero-compression rules.",
      steps: [
        "<strong>Added by AI — Colon-Hexadecimal Representation (128 bits = 8 × 16-bit Hextets):</strong> Because writing 128 binary bits or 16 decimal octets is unreadable, an IPv6 address is divided into <strong>eight 4-hex-digit groups</strong> separated by colons (e.g., <code>2001:0db8:0000:0000:0008:0800:200c:417a</code>). Network boundaries use slash notation such as <code>2001:db8:1::/48</code>.",
        "<strong>Two Compression Rules (RFC 5952 Canonical Form):</strong><br>1. <strong>Omit Leading Zeros:</strong> Inside each 16-bit group, drop leading zeros—keeping at least one digit if all 4 are zero (<code>0db8 → db8</code>, <code>0000 → 0</code>). Never drop trailing zeros (<code>2001</code> is not <code>200</code>, <code>0800</code> becomes <code>800</code>, NOT <code>8</code>).<br>2. <strong>Double-Colon (<code>::</code>) Compression:</strong> A single longest contiguous block of all-zero hextets (at least two <code>0000</code> groups per RFC 5952) can be replaced by <code>::</code>. <strong>Crucial Rule:</strong> <code>::</code> may appear <strong>at most once</strong> in an address so its expansion stays unambiguous.",
        "<strong>Major IPv6 Address Categories &amp; Reserved Prefixes:</strong> IPv6 has <strong>no Broadcast addresses</strong>; instead it defines:<br>• <strong>Unicast (one-to-one):</strong><br>&nbsp;&nbsp– <em>Global Unicast (<code>2000::/3</code>):</em> Publicly routable Internet addresses (first hex digit <code>2</code> or <code>3</code>; typically <code>48-bit global prefix + 16-bit subnet ID + 64-bit interface ID</code>).<br>&nbsp;&nbsp– <em>Link-Local (<code>FE80::/10</code>):</em> Auto-assigned on every IPv6 interface; valid only on the single local LAN segment (routers never forward it). Used for Neighbour Discovery &amp; default gateways.<br>&nbsp;&nbsp– <em>Unique Local (<code>FC00::/7</code>, typically <code>FD00::/8</code>):</em> Private internal organization addresses (similar role to RFC 1918 IPv4).<br>&nbsp;&nbsp– <em>Special Unicast:</em> Loopback = <code>::1/128</code> (like 127.0.0.1); Unspecified = <code>::/128</code> (like 0.0.0.0).<br>• <strong>Multicast (<code>FF00::/8</code>):</strong> One-to-many delivery (e.g., <code>FF02::1</code> all nodes on link, <code>FF02::2</code> all routers on link).<br>• <strong>Anycast:</strong> Same unicast address assigned to multiple topological nodes (e.g., DNS root mirrors); routers deliver packets to the <em>nearest</em> instance.",
        "<strong>SLAAC &amp; Modified EUI-64 Interface IDs:</strong> Through <strong>Stateless Address Autoconfiguration (SLAAC)</strong>, a host learns its <code>/64</code> network prefix from Router Advertisements (ICMPv6) and generates its own 64-bit Interface ID—either randomly (privacy extensions) or from its 48-bit MAC address using <strong>Modified EUI-64</strong>: split the 48-bit MAC in half, insert <code>FFFE</code> in the middle, and <strong>invert bit 7 (the U/L bit)</strong> of the first byte.",
        "<strong>IPv4-to-IPv6 Transition Mechanisms:</strong> <strong>Dual Stack</strong> (hosts/routers run both IPv4 &amp; IPv6 simultaneously), <strong>Tunneling</strong> (encapsulate IPv6 packets inside IPv4 packets across IPv4-only clouds), and <strong>Translation / NAT64 + DNS64</strong> (rewrite IPv6 packets into IPv4 for IPv4-only destinations)."
      ],
      aiExpansion: {
        label: "Added by AI — Modified EUI-64 3-Step Rule",
        html: "<p>Memory trick for exams: <strong>Split → Insert FFFE → Flip 7th bit (XOR first byte with <code>0x02</code>)</strong>. Why flip bit 7? In IEEE MACs bit 7 = <code>0</code> means globally unique burned-in address, whereas in IPv6 EUI-64 bit 7 = <code>1</code> means universally unique!</p>"
      },
      example: "<p><strong>Standardized Telephone Country+Area+Line Analogy:</strong> Think of a <code>/64</code> IPv6 Global Unicast address as <code>[48-bit ISP/Organization Prefix] : [16-bit Campus Subnet] :: [64-bit Device Interface]</code>. You do not wait for a DHCP receptionist to hand you an extension—as soon as you plug in, your device combines the router's announced prefix with its own MAC-derived or random 64-bit ID.</p>",
      numericals: [
        {
          question: "Compress this IPv6 address to its canonical shortest form: 2001:0DB8:0000:0000:000A:0000:0000:0000",
          solution: "<p><strong>Step 1 (Lowercase + strip leading zeros):</strong> <code>2001:db8:0:0:a:0:0:0</code>.</p><p><strong>Step 2 (Find longest zero run for <code>::</code>):</strong> We have two runs of zeros: a 2-hextet run (<code>:0:0:</code>) and a 3-hextet run at the end (<code>:0:0:0</code>). Replace the <em>longest</em> run with <code>::</code>.</p><p><strong>Compressed Answer:</strong> <strong><code>2001:db8:0:0:a::</code></strong> (Wait—only one <code>::</code> is permitted!).</p>"
        },
        {
          question: "Expand the compressed IPv6 address fe80::1ff:fe23:4567:890a back to full 128-bit form (8 groups of 4 hex digits).",
          solution: "<p>Count existing non-<code>::</code> groups: <code>fe80</code> (1) before <code>::</code>, and <code>1ff</code>, <code>fe23</code>, <code>4567</code>, <code>890a</code> (4) after <code>::</code> → <code>1 + 4 = 5</code> explicit groups.</p><p>The <code>::</code> must expand to <code>8 - 5 = 3</code> groups of <code>0000</code>.</p><p>Pad each group to 4 hex digits with leading zeros: <strong><code>fe80:0000:0000:0000:01ff:fe23:4567:890a</code></strong>.</p>"
        },
        {
          question: "Derive the IPv6 Link-Local address using Modified EUI-64 for a NIC whose MAC address is FC:99:47:75:CE:E0.",
          solution: "<p><strong>Step 1 — Split MAC &amp; insert <code>FFFE</code>:</strong> <code>FC99:47</code> + <code>FFFE</code> + <code>75:CEE0</code> → <code>FC99:47FF:FE75:CEE0</code>.</p><p><strong>Step 2 — Flip 7th bit (XOR first byte <code>0xFC</code> with <code>0x02</code>):</strong><br><code>0xFC</code> = <code>1111 1100</code>. Flip the 2nd-least-significant bit (bit index 7 from MSB) → <code>1111 1110</code> = <strong><code>0xFE</code></strong>.</p><p><strong>Step 3 — Combine with Link-Local prefix <code>FE80::/64</code>:</strong><br><strong><code>FE80::FE99:47FF:FE75:CEE0</code></strong>.</p>"
        }
      ],
      tables: [
        {
          title: "Essential IPv6 Address Prefixes to Memorize",
          headers: ["Address Type", "Prefix / Format", "Scope & Exam Notes"],
          rows: [
            ["Unspecified", "::/128", "Used while a host is booting / checking for duplicate addresses"],
            ["Loopback", "::1/128", "Local host self-test (replaces entire IPv4 127.0.0.0/8 block)"],
            ["Link-Local Unicast", "FE80::/10", "Required on every interface; not routed beyond local subnet"],
            ["Unique Local Unicast (ULA)", "FC00::/7 (FD00::/8)", "Private organizational LAN addressing (like RFC 1918)"],
            ["Global Unicast (GUA)", "2000::/3", "Public Internet routable addresses (typical 48+16+64 split)"],
            ["Multicast", "FF00::/8", "Group communication (FF02::1 = all link nodes; FF02::2 = all routers)"]
          ]
        }
      ],
      keyPoints: [
        "Only ONE double colon (::) is allowed per IPv6 address.",
        "IPv6 eliminates broadcast completely, replacing ARP broadcasts with ICMPv6 Neighbour Discovery multicast.",
        "Every /64 IPv6 subnet supports SLAAC auto-configuration using random or EUI-64 interface IDs.",
        "Loopback is ::1/128, Link-Local starts with FE80::/10, Global Unicast is 2000::/3."
      ],
      examQuestions: [
        { q: "Why can the double-colon (::) compression appear only once in an IPv6 address?", a: "Because each :: represents an arbitrary number of all-zero 16-bit groups. Having two :: tokens would make it impossible to determine how many zero groups belong to the first :: versus the second ::." },
        { q: "List the three steps of Modified EUI-64 conversion from a 48-bit MAC address.", a: "1) Split the 48-bit MAC into two 24-bit halves, 2) Insert the 16-bit hex value FFFE in the middle to form 64 bits, and 3) Invert the 7th bit (Universal/Local bit) of the first byte." }
      ]
    },
    {
      id: "u4-nat",
      sectionLabel: "Address Translation",
      title: "7. Network Address Translation (NAT & PAT / NAPT)",
      importance: "Medium",
      coverage: "Missing",
      sources: "Added by AI (missing from PPTs)",
      definition: "Network Address Translation (NAT) is a router/firewall mechanism at the boundary between a private LAN and the public Internet that rewrites private RFC 1918 source IP addresses (and often Layer 4 TCP/UDP port numbers under PAT) into routable public IP addresses while tracking active flows in a translation table.",
      steps: [
        "<strong>Added by AI — Why NAT Exists (Private RFC 1918 Spaces vs. IPv4 Scarcity):</strong> IANA reserved three non-routable private blocks under <strong>RFC 1918</strong> that every home, campus, and enterprise can reuse internally without global coordination:<br>• <code>10.0.0.0/8</code> (16.7 million addresses)<br>• <code>172.16.0.0/12</code> (<code>172.16.0.0 – 172.31.255.255</code>, ~1 million addresses)<br>• <code>192.168.0.0/16</code> (<code>192.168.0.0 – 192.168.255.255</code>, 65,536 addresses)<br>Because Internet core routers drop private destinations, a border NAT router swaps private internal IPs for one or more public IPs.",
        "<strong>Three Modes of NAT:</strong><br>1. <strong>Static NAT (1-to-1):</strong> Permanently binds one private IP (e.g., an internal web server <code>192.168.1.50</code>) to one dedicated public IP (<code>203.0.113.5</code>). Does not save IP addresses, but allows external users to initiate connections inward.<br>2. <strong>Dynamic NAT (N-to-M Pool):</strong> Maps internal hosts dynamically from a small pool of public IPs on a first-come basis. If the pool has 5 public IPs, the 6th simultaneous user is blocked.<br>3. <strong>PAT / NAPT / NAT Overload (Many-to-1):</strong> Rewrites <em>both</em> the private IP address and the source TCP/UDP port number into a single public IP plus a unique ephemeral port. One public IP can serve thousands of internal devices simultaneously (using up to ~64,000 ports per remote destination tuple).",
        "<strong>Packet Walk Through a PAT Router (Outbound &amp; Return):</strong><br>• <em>Outbound:</em> Laptop <code>192.168.1.10:51400</code> sends HTTP request to server <code>93.184.216.34:80</code>. PAT router creates entry <code>(192.168.1.10, 51400) ↔ (203.0.113.5, 40001)</code> and rewrites Source IP + Source Port + IP/TCP Checksums.<br>• <em>Inbound Reply:</em> Server replies to <code>203.0.113.5:40001</code>. PAT router checks port <code>40001</code> in its table, translates Destination IP/Port back to <code>192.168.1.10:51400</code>, and forwards onto the LAN.",
        "<strong>Limitations of NAT &amp; Why IPv6 Removes Address-Saving NAT:</strong> NAT breaks the end-to-end transparency of IP: unsolicited inbound connections fail without port forwarding, protocols that embed IP addresses inside the payload (like Active FTP or SIP) need Application Layer Gateways (ALGs), and IPSec AH breaks if headers change. With 128-bit IPv6 addresses, every device can hold a globally unique address without NAT."
      ],
      aiExpansion: {
        label: "Added by AI — Static NAT vs Dynamic NAT vs PAT",
        html: "<p>When an exam asks \"How do 50 computers in a lab browse the web simultaneously using only ONE public IP address?\", the answer is specifically <strong>PAT (Port Address Translation / NAPT)</strong>, not plain Dynamic NAT.</p>"
      },
      diagrams: [
        {
          title: "Port Address Translation (PAT / NAPT) Many-to-One Flow & Translation Table",
          caption: "Two LAN hosts share one public WAN IP (203.0.113.5). Even if both happen to pick internal source port 51000, PAT assigns distinct external ports (40001 vs 40002).",
          svg: `<svg viewBox="0 0 760 250" role="img" aria-label="PAT router translating two private LAN hosts to one public IP using unique external port numbers">
  <rect x="0" y="0" width="760" height="250" rx="14" fill="var(--svg-bg)"/>

  <!-- LAN hosts -->
  <rect x="20" y="28" width="190" height="62" rx="10" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
  <text x="115" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Host A (Private LAN)</text>
  <text x="115" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-blue-stroke)">192.168.1.10 : 51000</text>

  <rect x="20" y="158" width="190" height="62" rx="10" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="2"/>
  <text x="115" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Host B (Private LAN)</text>
  <text x="115" y="204" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-teal-stroke)">192.168.1.25 : 51000</text>

  <!-- Arrows into PAT router -->
  <line x1="210" y1="59" x2="264" y2="96" stroke="var(--svg-blue-stroke)" stroke-width="2.5" marker-end="url(#u4-arrow-nat)"/>
  <line x1="210" y1="189" x2="264" y2="152" stroke="var(--svg-teal-stroke)" stroke-width="2.5" marker-end="url(#u4-arrow-nat)"/>

  <!-- PAT Router & Table -->
  <rect x="268" y="34" width="278" height="182" rx="12" fill="var(--svg-card)" stroke="var(--svg-amber-stroke)" stroke-width="2.2"/>
  <text x="407" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-amber-stroke)">PAT Router (Public: 203.0.113.5)</text>
  <rect x="282" y="72" width="250" height="24" rx="5" fill="var(--svg-amber-fill)"/>
  <text x="342" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Inside Local</text>
  <text x="468" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Inside Global</text>

  <text x="342" y="118" text-anchor="middle" font-size="10.5" fill="var(--ink)">192.168.1.10:51000</text>
  <text x="407" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">↔</text>
  <text x="468" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-blue-stroke)">203.0.113.5:40001</text>

  <line x1="286" y1="132" x2="528" y2="132" stroke="var(--border)"/>
  <text x="342" y="154" text-anchor="middle" font-size="10.5" fill="var(--ink)">192.168.1.25:51000</text>
  <text x="407" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-muted)">↔</text>
  <text x="468" y="154" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-teal-stroke)">203.0.113.5:40002</text>

  <text x="407" y="192" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Rewrites IP + Port + L3/L4 Checksums</text>

  <!-- Arrow to WAN server -->
  <line x1="546" y1="125" x2="594" y2="125" stroke="var(--svg-stroke)" stroke-width="2.5" marker-end="url(#u4-arrow-nat)"/>

  <rect x="600" y="76" width="140" height="98" rx="10" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="2"/>
  <text x="670" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Web Server</text>
  <text x="670" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-purple-stroke)">93.184.216.34:80</text>
  <text x="670" y="150" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Sees only 203.0.113.5</text>

  <defs>
    <marker id="u4-arrow-nat" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--svg-stroke)"/>
    </marker>
  </defs>
</svg>`
        }
      ],
      example: "<p><strong>Office Reception Desk Analogy:</strong> A company has 500 employees with internal desk extensions (private IPs <code>192.168.x.y</code>) but only ONE public main phone number (<code>203.0.113.5</code>). When an employee calls a vendor, the PBX assigns a unique temporary callback extension (external port <code>40001</code>) so when the vendor calls back, the receptionist routes the call straight to the right desk.</p>",
      numericals: [
        {
          question: "Two hosts, H1 (192.168.10.2) and H2 (192.168.10.3), both happen to pick ephemeral source port 55000 to contact HTTPS server 1.1.1.1:443 behind a PAT router with public IP 198.51.100.7. Show the translated packet headers outbound and when 1.1.1.1 replies to H2.",
          solution: "<p>Suppose the PAT router allocates sequential external ports starting at <code>10001</code>:</p><ul><li><strong>H1 Outbound:</strong> <code>192.168.10.2:55000 → 1.1.1.1:443</code> becomes <strong><code>198.51.100.7:10001 → 1.1.1.1:443</code></strong>.</li><li><strong>H2 Outbound:</strong> <code>192.168.10.3:55000 → 1.1.1.1:443</code> becomes <strong><code>198.51.100.7:10002 → 1.1.1.1:443</code></strong> (different external port avoids collision!).</li><li><strong>Server Reply to H2:</strong> Arrives at PAT WAN interface as <code>1.1.1.1:443 → 198.51.100.7:10002</code>. Router looks up port <code>10002</code> and rewrites destination back to <strong><code>1.1.1.1:443 → 192.168.10.3:55000</code></strong>.</li></ul>"
        }
      ],
      tables: [
        {
          title: "Comparison of NAT Variants",
          headers: ["Variant", "Mapping Ratio", "Ports Translated?", "Typical Use Case"],
          rows: [
            ["Static NAT", "1 Private : 1 Public", "No", "Hosting internal servers reachable from outside"],
            ["Dynamic NAT", "N Private : M Public Pool", "No", "Rare legacy sharing; limited to M concurrent users"],
            ["PAT / NAPT (Overload)", "Many Private : 1 Public", "Yes (TCP/UDP Port)", "Home routers, campus Wi-Fi, ISP CGNAT"]
          ]
        }
      ],
      keyPoints: [
        "RFC 1918 private blocks: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.",
        "PAT translates both IP address and Layer 4 port number, allowing thousands of hosts to share one public IP.",
        "Because PAT rewrites IP and port fields, the router must recompute both the IPv4 header checksum and the TCP/UDP checksum.",
        "NAT provides short-term IPv4 relief (not a complete replacement for real firewalls) and complicates peer-to-peer connectivity."
      ],
      examQuestions: [
        { q: "Distinguish between Dynamic NAT and PAT (Port Address Translation).", a: "Dynamic NAT maps private IPs to a pool of public IPs one-at-a-time without changing port numbers, limiting concurrent external users to the pool size. PAT modifies both the IP address and the Layer 4 port number, letting thousands of internal hosts share a single public IP concurrently." },
        { q: "Give the three private IPv4 address ranges defined by RFC 1918.", a: "10.0.0.0/8 (Class A private), 172.16.0.0/12 (16 contiguous Class B blocks 172.16.0.0–172.31.255.255), and 192.168.0.0/16 (Class C private range 192.168.0.0–192.168.255.255)." }
      ]
    }
  ]
};
