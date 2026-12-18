window.CSE306_UNITS = window.CSE306_UNITS || {};

window.CSE306_UNITS[2] = {
  unitNumber: 2,
  title: "Unit II: Physical Layer & Data Link Layer",
  subtitle: "Basics for Data Communications, Guided & Unguided Transmission Media, Transmission Impairments & Performance, Elementary Data Link Protocols (ARQ), and Error Detection & Correction (Parity, Checksum, CRC, Hamming Code).",
  ready: true,
  courseOutcome: "CO2 — Explain data communication and error handling in network",
  topics: [
    {
      id: "u2-data-comm",
      sectionLabel: "Physical Layer",
      title: "1. Basics for Data Communications (Signals, Bandwidth & Data Rate Limits)",
      importance: "High",
      coverage: "Full",
      sources: "Basics for Data Communications.pptx (S1–83) · Lecture1.pptx (S7–9) · Lecture5-6-7.pdf (pp. 9–11)",
      definition:
        "To travel across a physical medium, data (analog or digital) must be converted into electromagnetic signals characterized by amplitude, frequency, phase, wavelength, and bandwidth, with maximum achievable bit rates bounded by the Nyquist (noiseless) and Shannon (noisy) theorems.",
      steps: [
        "<strong>1. Analog vs. Digital Data &amp; Signals (Basics S2–7):</strong><br>• <em>Analog data</em> take continuous values (e.g., human voice, temperature); <em>digital data</em> have discrete states (e.g., text stored as 0s and 1s).<br>• <em>Analog signals</em> can take infinitely many values in a range (smooth waves); <em>digital signals</em> have a limited number of discrete voltage levels. Data communications commonly uses <strong>periodic analog signals</strong> and <strong>nonperiodic digital signals</strong>.",
        "<strong>2. Periodic Analog Signals — Sine Wave Parameters (Basics S8–26):</strong><br>• <strong>Peak Amplitude (A):</strong> Maximum signal height/strength in volts. (For AC power, household 110–120 V is RMS; peak is <code>√2 × rms ≈ 155–170 V</code>).<br>• <strong>Period (T) &amp; Frequency (f):</strong> Period is the time for 1 complete cycle (seconds); frequency is cycles per second (Hertz, Hz). They are inverses: <code>f = 1 / T</code> and <code>T = 1 / f</code>. Rapid change = high frequency; zero change (DC battery) = 0 Hz; instantaneous jump = ∞ Hz.<br>• <strong>Phase (φ):</strong> Position of the waveform relative to time 0 (measured in degrees or radians, where 1 full cycle = <code>360° = 2π rad</code>).<br>• <strong>Wavelength (λ):</strong> Distance a signal travels in one period: <code>λ = c × T = c / f</code> (where <em>c</em> is propagation speed in the medium).",
        "<strong>3. Time Domain, Frequency Domain &amp; Composite Signals (Basics S27–49):</strong><br>• A single sine wave in the time domain appears as <strong>one vertical spike</strong> in the frequency domain.<br>• By <strong>Fourier analysis</strong>, any real-world composite signal is a sum of simple sine waves. A <em>periodic</em> composite signal decomposes into discrete frequency spikes; a <em>nonperiodic</em> signal (like speech or radio) has a continuous spectrum.<br>• <strong>Bandwidth of a Composite Signal:</strong> Difference between highest and lowest frequencies: <code>B = f_high − f_low</code>. Examples in PPTs: AM radio = 10 kHz per station (530–1700 kHz), FM radio = 200 kHz per station (88–108 MHz), analog TV = ~5.51 MHz.",
        "<strong>4. Digital Signals, Bit Rate &amp; Bit Length (Basics S50–59):</strong><br>• A digital signal can have <code>L</code> levels, sending <code>log₂(L)</code> bits per level (e.g., 8 levels = 3 bits/level).<br>• <strong>Bit Rate:</strong> Number of bits sent in 1 second (bps).<br>• <strong>Bit Length:</strong> Physical distance one bit occupies on the wire: <code>Bit length = propagation speed × bit duration</code>.",
        "<strong>5. Baseband vs. Broadband Transmission (Basics S60–70):</strong><br>• <strong>Baseband Transmission:</strong> Sends a digital signal directly over a <em>low-pass channel</em> without modulation (requires wide bandwidth because an ideal square digital pulse is a composite analog signal with infinite harmonics; required bandwidth is proportional to bit rate).<br>• <strong>Broadband Transmission (Modulation):</strong> When only a <em>bandpass channel</em> is available (such as telephone lines or cellular wireless), the digital signal must first be modulated onto an analog carrier wave (e.g., using a modem).",
        "<strong>6. Data Rate Limits — Nyquist &amp; Shannon (Basics S71–83):</strong><br>• <strong>Nyquist Bit Rate (Noiseless Channel):</strong> <code>BitRate_max = 2 × B × log₂(L)</code>, where <em>B</em> is channel bandwidth (Hz) and <em>L</em> is number of signal levels. Increasing <em>L</em> raises bit rate, but too many levels makes the receiver unable to distinguish noise from levels.<br>• <strong>Shannon Capacity (Noisy Channel):</strong> <code>C = B × log₂(1 + SNR)</code>, giving the theoretical absolute upper limit in bps regardless of how many levels are used. When SNR is very high, it simplifies to <code>C ≈ B × (SNR_dB / 3)</code>.<br>• <strong>Using Both Together (S83):</strong> Shannon gives the upper speed ceiling; Nyquist tells you how many signal levels <em>L</em> you need to achieve a practical rate below Shannon's ceiling."
      ],
      pptCorrection: {
        title: "Basics for Data Communications.pptx Slide 56 (Example 3.18) Arithmetic & Units Erratum",
        html: `<p>Slide 56 asks: <em>"Assume we need to download text documents at the rate of 100 pages per minute (24 lines/page, 80 chars/line, 8 bits/char). What is the required bit rate?"</em> The embedded graphic (<code>image95.jpg</code>) prints <code>100 × 24 × 80 × 8 = 1,636,000 bps = 1.636 Mbps</code>.</p>
        <p><strong>Two textbook errors in that slide graphic:</strong> (1) <code>100 × 24 × 80 × 8</code> actually equals <code>1,536,000</code> (not 1,636,000); and (2) because 100 pages arrive per <strong>minute</strong> (60 seconds), you must divide by 60: <code>1,536,000 / 60 = 25,600 bps = 25.6 kbps</code>! (This is a well-known Forouzan 4th-edition slide erratum—always divide by 60 in exams when rates are given per minute.)</p>`
      },
      diagrams: [
        {
          title: "Sine Wave Parameters, Frequency Domain & Baseband vs. Broadband (Basics S9, S27, S60, S68)",
          caption: "Left: Amplitude, Period, and Frequency-domain spike representation. Right: Baseband low-pass vs. Broadband bandpass modulation.",
          svg: `<svg viewBox="0 0 760 250" width="760" height="250" role="img" aria-label="Time vs frequency domain and baseband vs broadband transmission">
            <rect x="0" y="0" width="760" height="250" rx="12" fill="var(--svg-bg)"/>

            <!-- Panel 1: Time vs Frequency -->
            <rect x="14" y="14" width="356" height="222" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="192" y="36" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)">Time Domain vs. Frequency Domain</text>
            <!-- Time axis -->
            <line x1="34" y1="92" x2="210" y2="92" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <line x1="38" y1="48" x2="38" y2="132" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <path d="M38,92 Q58,52 78,92 T118,92 T158,92 T198,92" fill="none" stroke="var(--svg-blue-stroke)" stroke-width="2.5"/>
            <text x="118" y="146" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Time (s) — Period T = 1/f</text>
            <!-- Amplitude arrow -->
            <line x1="58" y1="92" x2="58" y2="72" stroke="var(--svg-rose-stroke)" stroke-width="1.8"/>
            <text x="64" y="68" font-size="10" font-weight="700" fill="var(--svg-rose-stroke)">A</text>

            <!-- Frequency spike -->
            <line x1="234" y1="130" x2="352" y2="130" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <line x1="238" y1="54" x2="238" y2="134" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <line x1="286" y1="130" x2="286" y2="66" stroke="var(--svg-teal-stroke)" stroke-width="3.5"/>
            <circle cx="286" cy="66" r="4" fill="var(--svg-teal-stroke)"/>
            <text x="286" y="146" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Frequency (f)</text>
            <rect x="34" y="164" width="316" height="56" rx="7" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1"/>
            <text x="192" y="185" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">1 complete sine wave = 1 frequency spike</text>
            <text x="192" y="205" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Composite bandwidth: B = f_high − f_low</text>

            <!-- Panel 2: Baseband vs Broadband -->
            <rect x="388" y="14" width="358" height="222" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="567" y="36" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)">Baseband vs. Broadband Channel</text>

            <!-- Baseband -->
            <rect x="406" y="54" width="322" height="72" rx="8" fill="var(--svg-bg)" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>
            <text x="567" y="72" text-anchor="middle" font-size="11.5" font-weight="750" fill="var(--svg-teal-stroke)">Baseband (Low-Pass Channel: 0 to f_max)</text>
            <polyline points="424,108 446,108 446,86 476,86 476,108 502,108" fill="none" stroke="var(--svg-blue-stroke)" stroke-width="2.2"/>
            <line x1="510" y1="97" x2="554" y2="97" stroke="var(--svg-stroke)" stroke-width="2"/>
            <polygon points="552,93 562,97 552,101" fill="var(--svg-stroke)"/>
            <rect x="566" y="83" width="144" height="28" rx="5" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.3"/>
            <text x="638" y="101" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Direct Digital Signal</text>

            <!-- Broadband -->
            <rect x="406" y="142" width="322" height="80" rx="8" fill="var(--svg-bg)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/>
            <text x="567" y="160" text-anchor="middle" font-size="11.5" font-weight="750" fill="var(--svg-amber-stroke)">Broadband (Bandpass Channel: f1 to f2)</text>
            <polyline points="420,198 438,198 438,178 460,178 460,198" fill="none" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
            <line x1="466" y1="188" x2="494" y2="188" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <rect x="498" y="174" width="74" height="28" rx="5" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.4"/>
            <text x="535" y="192" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Modulator</text>
            <line x1="572" y1="188" x2="598" y2="188" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <path d="M602,188 Q612,172 622,188 T642,188 T662,188 T682,188 T702,188" fill="none" stroke="var(--svg-rose-stroke)" stroke-width="2.2"/>
            <text x="655" y="212" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Analog Carrier Wave</text>
          </svg>`
        }
      ],
      example:
        "<p><strong>Real-Life Baseband vs. Broadband:</strong> Inside your home, the Ethernet cable linking your PC to your router uses <strong>baseband transmission</strong> (sending digital pulses directly down dedicated copper). When your router sends data over an old telephone subscriber line or 4G/5G cellular airwaves, the channel only allows a narrow band of frequencies (<strong>bandpass channel</strong>), so a modem or radio transmitter modulates your bits onto an analog carrier wave (<strong>broadband transmission</strong>).</p>",
      numericals: [
        {
          question: "Numerical 1 (Period, Frequency & Phase — Basics Ex. 3.3–3.6): (a) Household AC power has frequency 60 Hz. Find its period in ms. (b) A signal has period T = 100 ms. Find its frequency in kHz. (c) A sine wave is shifted by 1/6 cycle relative to time 0. Find its phase in degrees and radians.",
          solution:
            "• <strong>(a)</strong> <code>T = 1 / f = 1 / 60 s ≈ 0.01667 s = 16.67 ms</code>.<br>• <strong>(b)</strong> <code>T = 100 ms = 0.1 s</code> → <code>f = 1 / 0.1 = 10 Hz = 0.01 kHz</code> (also <code>100 ms = 100,000 μs</code>).<br>• <strong>(c)</strong> <code>Phase (deg) = (1/6) × 360° = 60°</code>; <code>Phase (rad) = (1/6) × 2π = π/3 ≈ 1.047 rad</code>."
        },
        {
          question: "Numerical 2 (Composite Bandwidth — Basics Ex. 3.10–3.12): (a) A periodic signal decomposes into 100, 300, 500, 700, 900 Hz. Find its bandwidth. (b) A nonperiodic signal has bandwidth 200 kHz with middle frequency 140 kHz. Find the lowest and highest frequencies.",
          solution:
            "• <strong>(a)</strong> <code>B = f_high − f_low = 900 − 100 = 800 Hz</code>.<br>• <strong>(b)</strong> Half-bandwidth = <code>200 / 2 = 100 kHz</code> → <code>f_low = 140 − 100 = 40 kHz</code>, <code>f_high = 140 + 100 = 240 kHz</code>."
        },
        {
          question: "Numerical 3 (Bit Rate — Voice & HDTV — Basics Ex. 3.19–3.20): (a) A 4-kHz voice channel is sampled at 2× highest frequency with 8 bits/sample. Find bit rate. (b) Uncompressed HDTV has 1920 × 1080 pixels, 30 frames/s, 24 bits/pixel. Find bit rate.",
          solution:
            "• <strong>(a) Voice:</strong> <code>2 × 4000 × 8 = 64,000 bps = 64 kbps</code>.<br>• <strong>(b) HDTV:</strong> <code>1920 × 1080 × 30 × 24 = 1,492,992,000 bps ≈ 1.49 Gbps (1.5 Gbps)</code> (compressed in practice to 20–40 Mbps)."
        },
        {
          question: "Numerical 4 (Nyquist & Shannon Limits — Basics Ex. 3.34–3.41): (a) We want to send 265 kbps over a noiseless 20-kHz channel. How many signal levels L are needed? (b) A channel has B = 1 MHz and SNR = 63. Find its Shannon capacity, then pick a practical rate of 4 Mbps and find the required Nyquist levels L. (c) Given B = 2 MHz and SNR_dB = 36 dB, find capacity.",
          solution:
            "<span class='formula-pill'>Nyquist: R = 2 B log₂(L) &nbsp;|&nbsp; Shannon: C = B log₂(1 + SNR)</span><br>• <strong>(a)</strong> <code>265,000 = 2 × 20,000 × log₂(L)</code> → <code>log₂(L) = 6.625</code> → <code>L = 2^6.625 ≈ 98.7 levels</code>. Since <em>L</em> must be a power of 2, choose <strong>128 levels</strong> (giving 280 kbps) or <strong>64 levels</strong> (240 kbps).<br>• <strong>(b)</strong> Shannon: <code>C = 10⁶ × log₂(1 + 63) = 10⁶ × log₂(64) = 6 Mbps</code> (upper limit). Choosing <code>4 Mbps</code>: <code>4 × 10⁶ = 2 × 10⁶ × log₂(L)</code> → <code>log₂(L) = 2</code> → <strong>L = 4 levels</strong>.<br>• <strong>(c)</strong> <code>SNR = 10^(36/10) = 10^3.6 = 3981</code> → <code>C = 2 × 10⁶ × log₂(3982) ≈ 24 Mbps</code> (shortcut: <code>2 MHz × 36 / 3 = 24 Mbps</code>)."
        }
      ],
      tables: [
        {
          title: "Units of Period and Frequency (Basics S16, Table 3.1)",
          headers: ["Period Unit", "Equivalent (s)", "Frequency Unit", "Equivalent (Hz)"],
          rows: [
            ["Seconds (s)", "1 s", "Hertz (Hz)", "1 Hz"],
            ["Milliseconds (ms)", "10⁻³ s", "Kilohertz (kHz)", "10³ Hz"],
            ["Microseconds (μs)", "10⁻⁶ s", "Megahertz (MHz)", "10⁶ Hz"],
            ["Nanoseconds (ns)", "10⁻⁹ s", "Gigahertz (GHz)", "10⁹ Hz"],
            ["Picoseconds (ps)", "10⁻¹² s", "Terahertz (THz)", "10¹² Hz"]
          ]
        }
      ],
      keyPoints: [
        "Period and frequency are inverses (T = 1/f); Wavelength λ = propagation speed / frequency.",
        "Composite bandwidth B = f_high − f_low.",
        "Baseband sends digital signals directly on a low-pass channel; Broadband modulates onto an analog carrier on a bandpass channel.",
        "Nyquist (noiseless): BitRate = 2B log₂(L). Shannon (noisy): C = B log₂(1 + SNR)."
      ],
      examQuestions: [
        {
          q: "Q1. State the Nyquist and Shannon formulas and explain why both are needed together.",
          a: "Nyquist Bit Rate is R = 2B log₂(L) for a noiseless channel, and Shannon Capacity is C = B log₂(1 + SNR) for a noisy channel. Shannon sets the maximum theoretical bit rate imposed by noise, while Nyquist determines how many discrete signal levels L are needed to achieve a chosen practical rate below C."
        },
        {
          q: "Q2. Distinguish between Baseband and Broadband transmission.",
          a: "Baseband sends a digital signal directly over a low-pass channel without modulation (requiring bandwidth proportional to bit rate). Broadband converts the digital signal into an analog signal via modulation so it can traverse a bandpass channel."
        },
        {
          q: "Q3. A noiseless 3 kHz channel uses 4 signal levels. What is the maximum bit rate?",
          a: "Using Nyquist: BitRate = 2 × 3000 × log₂(4) = 6000 × 2 = 12,000 bps (12 kbps)."
        }
      ]
    },

    {
      id: "u2-media",
      sectionLabel: "Physical Layer",
      title: "2. Transmission Media — Guided and Unguided",
      importance: "High",
      coverage: "Full",
      sources: "Transmission Media - Guided and Unguided.pptx (S1–30)",
      definition:
        "A transmission medium is anything that carries electromagnetic signals from source to destination. Guided media confine signals inside a physical conductor (twisted-pair, coaxial, or fiber-optic cable), whereas unguided media transmit electromagnetic waves through open air or space without a physical conductor.",
      steps: [
        "<strong>1. Guided Media — Twisted-Pair Cable (Slides 7–13):</strong> Two insulated copper conductors twisted together in pairs. <em>Why twist?</em> Parallel wires receive unequal interference because one wire sits closer to the noise source; twisting ensures both wires alternate proximity equally so external noise cancels out! Twisting also reduces <strong>crosstalk</strong>.<br>• <strong>UTP (Unshielded Twisted Pair):</strong> Most common LAN cable, cheap, flexible, easy to install.<br>• <strong>STP (Shielded Twisted Pair):</strong> Adds a braided/foil metal shield around pairs to block electromagnetic interference and reduce crosstalk, allowing faster/cleaner transmission at higher cost and bulk.",
        "<strong>2. Guided Media — Coaxial Cable (Slides 14–17):</strong> Central copper inner conductor surrounded by an insulating layer, braided metal outer conductor (shield), and outer plastic jacket. Carries signals from <code>100 kHz to 500 MHz</code> with high bandwidth and excellent noise immunity.<br>• <strong>Two impedance standards:</strong> <code>50 Ω</code> (RG-58 Thin Ethernet, RG-11 Thick Ethernet — digital baseband) and <code>75 Ω</code> (RG-59 — analog/Cable TV &amp; broadband cable Internet). Largely replaced by fiber optics on long-haul lines.",
        "<strong>3. Guided Media — Optical Fiber Cable (Slides 18–20):</strong> Glass or plastic core surrounded by a lower-density glass/plastic <strong>cladding</strong>, transmitting signals as <strong>light pulses</strong> using <strong>Total Internal Reflection (TIR)</strong>. When light strikes the core–cladding boundary at an angle greater than the <em>critical angle</em> (<code>I &gt; critical angle</code>), it reflects completely back inside the core.<br>• <em>Pros:</em> Very high bandwidth, much less signal attenuation (longer runs), complete immunity to electromagnetic noise.<br>• <em>Cons:</em> Higher cost, skilled installation/splicing, fragile glass fibers.",
        "<strong>4. Unguided Media (Wireless) &amp; EM Spectrum (Slides 21–25):</strong> Wireless covers <code>3 kHz – 900 THz</code> (Radio/Microwave 3 kHz–300 GHz; Infrared 300 GHz–400 THz; Visible/Light 400–900 THz).<br>• <strong>Three propagation methods (Slide 23):</strong> <em>Ground propagation</em> (low frequencies hug Earth's curvature), <em>Sky propagation</em> (HF bounces off the ionosphere back to Earth), and <em>Line-of-Sight (LoS)</em> (very high frequencies travel straight antenna-to-antenna).",
        "<strong>5. Radio Waves, Microwaves &amp; Infrared (Slides 26–30):</strong><br>• <strong>Radio Waves (3 kHz – 1 GHz):</strong> <em>Omnidirectional</em> antennas (transmit in all directions), penetrate walls easily—ideal for <em>multicast</em> communication like AM/FM radio, TV, and paging.<br>• <strong>Microwaves (1 GHz – 300 GHz):</strong> <em>Unidirectional</em> parabolic dish or horn antennas aligned in <em>line-of-sight</em>—ideal for <em>unicast</em> cellular backhaul, satellite, and point-to-point links; higher frequencies cannot penetrate walls.<br>• <strong>Infrared (300 GHz – 400 THz):</strong> Very short-range indoor line-of-sight communication (TV remotes, IrDA). Blocked completely by solid walls, which prevents interference between neighboring rooms!"
      ],
      pptCorrection: {
        title: "Transmission Media.pptx Slides 12–13 Notes & UTP Categories",
        html: `<p>• <strong>Slide 13 graphic (<code>image12.png</code>):</strong> Depicts a UTP jacket labeled <em>"Twisted pairs (5 pairs)"</em>. In standard Ethernet networking (Cat 5, Cat 5e, Cat 6), UTP cables contain <strong>4 twisted pairs (8 wires)</strong> terminated with RJ-45 connectors (higher pair counts like 25-pair exist only in telephone trunk cables).<br>• <strong>Slide 12 wording mix-up:</strong> Under STP disadvantages it reads <em>"more expensive than twisted pair wire"</em>—it means more expensive than <em>unshielded</em> twisted pair (UTP).</p>`
      },
      aiExpansion: {
        label: "Added by AI — Common UTP Categories, Connectors & Fiber Modes",
        html: `<ul>
          <li><strong>UTP Categories &amp; Connectors:</strong> <strong>Cat 5e</strong> (1 Gbps up to 100 m), <strong>Cat 6 / 6A</strong> (up to 10 Gbps), using <strong>RJ-45</strong> 8-pin connectors. Coaxial uses <strong>BNC</strong> or <strong>F-type</strong> connectors.</li>
          <li><strong>Optical Fiber Modes:</strong> <em>Multimode</em> (wider core, LED source, shorter campus runs—Step-Index vs. Graded-Index) vs. <em>Single-mode</em> (narrow ~9 μm core, Laser source, tens of km with minimal dispersion for ISP/WAN backbones).</li>
        </ul>`
      },
      diagrams: [
        {
          title: "Guided Media Cross-Sections & Optical Total Internal Reflection (Slides 10–20)",
          caption: "UTP vs. STP shield, Coaxial layered shield, and Total Internal Reflection inside Optical Fiber when I > critical angle.",
          svg: `<svg viewBox="0 0 760 230" width="760" height="230" role="img" aria-label="Twisted pair, Coaxial, and Optical Fiber Total Internal Reflection">
            <rect x="0" y="0" width="760" height="230" rx="12" fill="var(--svg-bg)"/>

            <!-- UTP / STP -->
            <rect x="14" y="14" width="218" height="202" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="123" y="36" text-anchor="middle" font-size="12.5" font-weight="750" fill="var(--ink)">Twisted-Pair (UTP / STP)</text>
            <rect x="30" y="64" width="76" height="46" rx="8" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
            <rect x="92" y="70" width="32" height="34" rx="4" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.6"/>
            <path d="M124,78 Q144,68 164,87 T204,78" fill="none" stroke="var(--svg-rose-stroke)" stroke-width="3"/>
            <path d="M124,96 Q144,106 164,87 T204,96" fill="none" stroke="var(--svg-teal-stroke)" stroke-width="3"/>
            <text x="68" y="132" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Jacket</text>
            <text x="114" y="132" text-anchor="middle" font-size="10" fill="var(--svg-amber-stroke)">Shield (STP)</text>
            <text x="176" y="132" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Twisted Pairs</text>
            <text x="123" y="168" text-anchor="middle" font-size="10.5" fill="var(--ink)">Twisting cancels out</text>
            <text x="123" y="184" text-anchor="middle" font-size="10.5" fill="var(--ink)">noise &amp; crosstalk</text>

            <!-- Coaxial -->
            <rect x="246" y="14" width="218" height="202" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="355" y="36" text-anchor="middle" font-size="12.5" font-weight="750" fill="var(--ink)">Coaxial Cable</text>
            <rect x="264" y="58" width="54" height="58" rx="6" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="1.8"/>
            <rect x="318" y="66" width="38" height="42" rx="4" fill="var(--svg-purple-fill)" stroke="var(--svg-purple-stroke)" stroke-width="1.6"/>
            <rect x="356" y="74" width="42" height="26" rx="3" fill="var(--svg-bg)" stroke="var(--svg-stroke)" stroke-width="1.4"/>
            <rect x="398" y="82" width="44" height="10" rx="2" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/>
            <text x="291" y="135" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Cover</text>
            <text x="337" y="135" text-anchor="middle" font-size="10" fill="var(--svg-purple-stroke)">Mesh</text>
            <text x="377" y="135" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Insulator</text>
            <text x="422" y="135" text-anchor="middle" font-size="10" fill="var(--svg-amber-stroke)">Core</text>
            <text x="355" y="168" text-anchor="middle" font-size="10.5" fill="var(--ink)">50 Ω (Ethernet/Digital)</text>
            <text x="355" y="184" text-anchor="middle" font-size="10.5" fill="var(--ink)">75 Ω (Cable TV)</text>

            <!-- Fiber TIR -->
            <rect x="478" y="14" width="268" height="202" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="612" y="36" text-anchor="middle" font-size="12.5" font-weight="750" fill="var(--ink)">Optical Fiber (Total Internal Reflection)</text>
            <rect x="498" y="54" width="228" height="20" fill="var(--svg-purple-fill)" stroke="var(--svg-stroke)" stroke-width="1.2"/>
            <rect x="498" y="74" width="228" height="44" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.4"/>
            <rect x="498" y="118" width="228" height="20" fill="var(--svg-purple-fill)" stroke="var(--svg-stroke)" stroke-width="1.2"/>
            <text x="612" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Cladding (Lower Density)</text>
            <text x="612" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Cladding (Lower Density)</text>
            <polyline points="498,100 544,74 598,118 652,74 706,118 726,96" fill="none" stroke="var(--svg-rose-stroke)" stroke-width="2.6"/>
            <text x="612" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-teal-stroke)">Core (Higher Density Glass)</text>
            <text x="612" y="184" text-anchor="middle" font-size="10.5" fill="var(--ink)">Angle I &gt; critical angle → reflects inside!</text>
          </svg>`
        }
      ],
      example:
        "<p><strong>Real-Life Media Choices:</strong> At home, short copper <strong>UTP</strong> cables plug your desktop into a router; a <strong>75 Ω coaxial</strong> cable brings Cable TV/broadband into the house; under the street, glass <strong>fiber-optic</strong> trunks carry gigabits across the city without interference; inside your living room, <strong>Wi-Fi microwaves/radio</strong> reach phones across rooms while your TV remote uses <strong>infrared</strong> (so your neighbor's remote can't change your TV through the wall!).</p>",
      tables: [
        {
          title: "Guided Media Comparison",
          headers: ["Medium", "Signal Form", "Bandwidth / Cost", "Noise Immunity", "Key Limitation / Standard"],
          rows: [
            ["UTP", "Electrical current", "Moderate / Cheapest", "Moderate (twisting cancels noise)", "4 pairs (Cat 5e/6), max ~100 m"],
            ["STP", "Electrical current", "Higher than UTP / More expensive", "High (metal shield)", "Bulky, harder grounding"],
            ["Coaxial", "Electrical current", "100 kHz – 500 MHz / Moderate", "Excellent (outer shield)", "RG-59 (75 Ω TV), RG-58/RG-11 (50 Ω)"],
            ["Optical Fiber", "Light pulses (TIR)", "Highest / Costly installation", "Complete (immune to EMI)", "Fragile glass, skilled splicing"]
          ]
        },
        {
          title: "Unguided Wireless Frequency Bands (Transmission Media Slide 24)",
          headers: ["Band", "Frequency Range", "Propagation", "Typical Applications"],
          rows: [
            ["VLF / LF", "3 kHz – 300 kHz", "Ground propagation", "Long-range radio navigation, beacons"],
            ["MF / HF", "300 kHz – 30 MHz", "Sky propagation (ionosphere)", "AM radio, CB, ship/aircraft comm"],
            ["VHF", "30 – 300 MHz", "Sky & Line-of-Sight", "VHF TV, FM radio"],
            ["UHF", "300 MHz – 3 GHz", "Line-of-Sight", "UHF TV, cellular phones, Wi-Fi (2.4 GHz), paging"],
            ["SHF / EHF", "3 – 300 GHz", "Line-of-Sight", "Wi-Fi (5 GHz), satellite communication, radar"]
          ]
        }
      ],
      keyPoints: [
        "Twisting wires in UTP/STP cancels electromagnetic interference equally across both conductors.",
        "Coaxial: 50 Ω for digital Ethernet (RG-58, RG-11), 75 Ω for analog/Cable TV (RG-59).",
        "Optical fiber guides light using Total Internal Reflection when incidence angle > critical angle.",
        "Radio = omnidirectional (multicast, penetrates walls); Microwave = unidirectional LoS (unicast); Infrared = short-range indoor LoS (blocked by walls)."
      ],
      examQuestions: [
        {
          q: "Q1. Why are the wires in twisted-pair cables twisted together, and how does STP improve upon UTP?",
          a: "Twisting ensures both wires spend equal lengths closer to and farther from external noise sources, so unwanted interference cancels out. STP adds a metallic shield around the pairs to further block electromagnetic interference and crosstalk."
        },
        {
          q: "Q2. Explain the principle behind light transmission in an optical fiber cable and list two advantages and disadvantages.",
          a: "Optical fiber works on Total Internal Reflection: light enters a denser core and strikes the less-dense cladding at an angle greater than the critical angle, reflecting completely along the fiber. Advantages: huge bandwidth and complete immunity to EMI/noise. Disadvantages: high installation cost and fragile glass."
        },
        {
          q: "Q3. Compare Radio waves, Microwaves, and Infrared for wireless communication.",
          a: "Radio waves are omnidirectional, penetrate walls, and suit multicast (FM radio/TV). Microwaves are unidirectional, require line-of-sight directional antennas, and suit unicast (cellular/satellite). Infrared covers very short indoor line-of-sight ranges and cannot pass through walls (TV remotes)."
        }
      ]
    },

    {
      id: "u2-impairments",
      sectionLabel: "Physical Layer",
      title: "3. Transmission Impairments & Network Performance",
      importance: "High",
      coverage: "Partial",
      sources: "Transmission Media (S31–49) · Basics for Data Communications (S84–93) · Elementary Datalink Protocols (S19–21)",
      definition:
        "Imperfect transmission media distort or weaken signals through attenuation, distortion, and noise, while network performance is evaluated through bandwidth, throughput, latency (delay), and the bandwidth–delay product.",
      pptCorrection: {
        title: "Misnamed File Alert: Transmission Impairments and Performance.ppt",
        html: `<p>Despite its filename, <code>Transmission Impairments and Performance.ppt</code> (39 slides) actually contains Behrouz Forouzan's <em>Chapter 9: Error Detection and Correction</em> (identical to <code>Error detection.ppt</code>). The real course slides for Transmission Impairments are in <code>Transmission Media - Guided and Unguided.pptx</code> (Slides 31–49), and Performance slides are in <code>Basics for Data Communications.pptx</code> (Slides 84–93).</p>`
      },
      steps: [
        "<strong>1. Attenuation &amp; Decibels (Transmission Media S33–41):</strong> Attenuation means <em>loss of energy</em> as a signal overcomes medium resistance (causing a weaker signal). Amplifiers restore lost power. Gains or losses are measured logarithmically in <strong>decibels (dB)</strong> because cascaded stages simply <em>add</em> together: <code>dB = 10 log₁₀(P₂ / P₁)</code> (negative = loss, positive = gain). Absolute power relative to 1 milliwatt uses <code>dBm = 10 log₁₀(P_m)</code>.",
        "<strong>2. Distortion (S42–43):</strong> Distortion means a <em>composite signal changes its shape</em> because each frequency component travels at a slightly different speed through the medium and arrives with a different phase delay.",
        "<strong>3. Noise &amp; Signal-to-Noise Ratio (S44–49):</strong> Four noise types degrade signals:<br>• <strong>Thermal noise:</strong> Random thermal motion of electrons creating extra background signals.<br>• <strong>Induced noise:</strong> External sources like motors/appliances acting as transmitting antennas.<br>• <strong>Crosstalk:</strong> Unwanted coupling between adjacent wires.<br>• <strong>Impulse noise:</strong> High-energy spikes from lightning or power lines.<br>Quality is quantified by <strong>SNR = Average Signal Power / Average Noise Power</strong>, usually in dB: <code>SNR_dB = 10 log₁₀(SNR)</code>. (In an ideal noiseless channel, Noise = 0 → SNR = ∞.)",
        "<strong>4. Bandwidth vs. Throughput (Basics S85–88):</strong> <em>Bandwidth in Hz</em> is the frequency span a channel passes; <em>bandwidth in bps</em> is the nominal link capacity (the ceiling). <strong>Throughput</strong> is the <em>actual</em> rate at which data successfully traverses the network (often much lower than nominal bandwidth due to sharing, overhead, and processing).",
        "<strong>5. Latency / Delay &amp; Bandwidth–Delay Product (Basics S89–93; Elementary Datalink S19–21):</strong> Total latency is the time from when the first bit leaves the sender until the entire message reaches the destination. It consists of 4 parts:<br>• <strong>Propagation time</strong> = <code>Distance / Propagation Speed</code><br>• <strong>Transmission time</strong> = <code>Message Size (bits) / Bandwidth (bps)</code>"
      ],
      aiExpansion: {
        label: "Added by AI — Full 4-Component Latency Formula & Queuing/Processing Delays",
        html: `<p><code>Basics for Data Communications.pptx</code> Slide 84 lists <em>Latency (Delay)</em> and <em>Bandwidth-Delay Product</em> in its topic outline, while Slides 89–93 only show Propagation and Transmission time calculations. The complete textbook latency equation is:</p>
        <div class="formula-pill">Latency = Propagation Time + Transmission Time + Queuing Time + Processing Delay</div>
        <ul>
          <li><strong>Queuing Time:</strong> Time a packet waits inside router/switch buffers when traffic is busy (varies dynamically with congestion).</li>
          <li><strong>Processing Delay:</strong> Time a router takes to inspect packet headers, verify checksums, and look up the forwarding table.</li>
          <li><strong>Bandwidth–Delay Product (BDP):</strong> <code>BDP = Bandwidth × Delay</code> measures the <strong>number of bits that can fill the physical link</strong> (or round-trip pipe) at once—crucial for sizing sliding windows in Unit II &amp; Unit V!</li>
        </ul>`
      },
      diagrams: [
        {
          title: "Attenuation Cascade (Ex. 3.28) & Bandwidth–Delay Pipe Concept",
          caption: "Left: Decibels add directly across medium loss and amplifier gain. Right: BDP equals bits in flight inside the link.",
          svg: `<svg viewBox="0 0 760 220" width="760" height="220" role="img" aria-label="Decibel cascade example and bandwidth delay product pipe">
            <rect x="0" y="0" width="760" height="220" rx="12" fill="var(--svg-bg)"/>

            <!-- Cascade -->
            <rect x="14" y="14" width="420" height="192" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="224" y="36" text-anchor="middle" font-size="12.5" font-weight="750" fill="var(--ink)">Cascaded dB Calculation (Slide 39–40)</text>
            <line x1="40" y1="112" x2="408" y2="112" stroke="var(--svg-stroke)" stroke-width="3.5"/>
            <circle cx="44" cy="112" r="5" fill="var(--ink)"/><text x="44" y="132" text-anchor="middle" font-size="10.5" fill="var(--ink)">P1</text>
            <circle cx="152" cy="112" r="5" fill="var(--ink)"/><text x="152" y="132" text-anchor="middle" font-size="10.5" fill="var(--ink)">P2</text>
            <polygon points="182,82 246,112 182,142" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2"/>
            <text x="202" y="116" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Amp</text>
            <circle cx="268" cy="112" r="5" fill="var(--ink)"/><text x="268" y="132" text-anchor="middle" font-size="10.5" fill="var(--ink)">P3</text>
            <circle cx="404" cy="112" r="5" fill="var(--ink)"/><text x="404" y="132" text-anchor="middle" font-size="10.5" fill="var(--ink)">P4</text>

            <text x="98" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-rose-stroke)">−3 dB</text>
            <text x="210" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-teal-stroke)">+7 dB</text>
            <text x="336" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-rose-stroke)">−3 dB</text>
            <rect x="44" y="154" width="360" height="36" rx="6" fill="var(--svg-bg)" stroke="var(--svg-teal-stroke)" stroke-width="1.4"/>
            <text x="224" y="177" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Total = −3 + 7 − 3 = +1 dB (Net Gain!)</text>

            <!-- BDP Pipe -->
            <rect x="450" y="14" width="296" height="192" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="598" y="36" text-anchor="middle" font-size="12.5" font-weight="750" fill="var(--ink)">Bandwidth–Delay Product (Pipe)</text>
            <rect x="478" y="84" width="240" height="44" rx="20" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)" stroke-width="2"/>
            <text x="598" y="104" text-anchor="middle" font-size="11.5" font-weight="750" fill="var(--ink)">10110100110101...</text>
            <text x="598" y="120" text-anchor="middle" font-size="10" fill="var(--svg-stroke)">Volume = Bandwidth × Delay (bits)</text>
            <text x="598" y="70" text-anchor="middle" font-size="10.5" font-weight="650" fill="var(--svg-muted)">Width = Bandwidth (bps)</text>
            <text x="598" y="154" text-anchor="middle" font-size="10.5" font-weight="650" fill="var(--svg-muted)">Length = Delay / RTT (s)</text>
            <text x="598" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Pipe holds bits currently in transit</text>
          </svg>`
        }
      ],
      example:
        "<p><strong>Propagation vs. Transmission Analogy (Basics Ex. 3.46–3.47):</strong> Sending a tiny <code>2.5 KB</code> email over a <code>1 Gbps</code> trans-Atlantic fiber takes only <code>0.02 ms</code> to push onto the wire (transmission), yet takes <code>50 ms</code> to cross the ocean (<strong>propagation dominates</strong>). Conversely, sending a huge <code>5 MB</code> photo over a slow <code>1 Mbps</code> link takes <code>40 seconds</code> to push onto the wire vs. <code>50 ms</code> to cross the ocean (<strong>transmission dominates</strong>).</p>",
      numericals: [
        {
          question: "Numerical 1 (Attenuation, Gain & dBm — Transmission Media Ex. 3.26–3.29): (a) Signal power drops to half (P₂ = 0.5 P₁). Find dB loss. (b) An amplifier boosts power 10×. Find gain in dB. (c) Find Pm in mW if dBm = −30.",
          solution:
            "• <strong>(a)</strong> <code>dB = 10 log₁₀(0.5) = 10 × (−0.3) = −3 dB</code> (always remember: −3 dB = half power!).<br>• <strong>(b)</strong> <code>dB = 10 log₁₀(10) = 10 × 1 = +10 dB</code>.<br>• <strong>(c)</strong> <code>−30 = 10 log₁₀(Pm)</code> → <code>log₁₀(Pm) = −3</code> → <code>Pm = 10⁻³ mW = 0.001 mW</code>."
        },
        {
          question: "Numerical 2 (SNR & SNR_dB — Transmission Media Ex. 3.31): Signal power is 10 mW and noise power is 1 μW. Find SNR and SNR_dB.",
          solution:
            "Convert to same unit: <code>10 mW = 10,000 μW</code>.<br>• <code>SNR = 10,000 / 1 = 10,000</code>.<br>• <code>SNR_dB = 10 log₁₀(10,000) = 10 × 4 = 40 dB</code>."
        },
        {
          question: "Numerical 3 (Throughput & Latency — Basics Ex. 3.44–3.47): (a) A 10-Mbps network passes an average of 12,000 frames/min with 10,000 bits/frame. Find throughput. (b) Distance = 12,000 km, speed = 2.4 × 10⁸ m/s. Find propagation time, and transmission time for (i) 2.5-kbyte email at 1 Gbps and (ii) 5-Mbyte image at 1 Mbps.",
          solution:
            "• <strong>(a) Throughput:</strong> <code>(12,000 × 10,000) / 60 = 2,000,000 bps = 2 Mbps</code> (just 1/5 of the 10-Mbps bandwidth!).<br>• <strong>(b) Propagation time:</strong> <code>(12,000 × 1000 m) / (2.4 × 10⁸ m/s) = 0.05 s = 50 ms</code>.<br>&nbsp;&nbsp;(i) Email transmission time: <code>(2500 × 8) / 10⁹ = 0.020 ms</code> (Propagation 50 ms dominates!).<br>&nbsp;&nbsp;(ii) Image transmission time: <code>(5,000,000 × 8) / 10⁶ = 40 s</code> (Transmission 40 s dominates!)."
        },
        {
          question: "Numerical 4 (Bandwidth–Delay Product — Elementary Datalink Ex. 11.4): Link bandwidth = 1 Mbps, round-trip propagation delay = 20 ms, data frame = 1000 bits. Find BDP and Stop-and-Wait link utilization.",
          solution:
            "<span class='formula-pill'>BDP = Bandwidth × RTT = 10⁶ bps × (20 × 10⁻³ s) = 20,000 bits</span><br>The pipe holds 20,000 bits during one round trip, yet Stop-and-Wait sends only 1000 bits before waiting:<br><code>Utilization = 1000 / 20,000 = 0.05 = 5%</code>."
        }
      ],
      tables: [
        {
          title: "Transmission Impairments Summary",
          headers: ["Impairment", "Cause", "Affects Which Signals?", "Mitigation"],
          rows: [
            ["Attenuation", "Energy lost overcoming medium resistance", "All signals (increases with frequency/distance)", "Amplifiers (analog) / Repeaters (digital)"],
            ["Distortion", "Different frequencies travel at different speeds (phase shift)", "Composite signals", "Equalizers, loading coils"],
            ["Noise (Thermal/Induced/Crosstalk/Impulse)", "Unwanted random energy from electrons, motors, neighboring wires, lightning", "All signals (can flip bits in digital data)", "Shielding (STP/Coax), Fiber optics, Error-detecting codes"]
          ]
        }
      ],
      keyPoints: [
        "−3 dB means 50% power loss; +10 dB means 10× power gain; cascaded dB values add linearly.",
        "SNR_dB = 10 log₁₀(Signal Power / Noise Power).",
        "Bandwidth (bps) is theoretical capacity; Throughput is actual delivered speed.",
        "Propagation time = Distance/Speed; Transmission time = Size/Bandwidth; BDP = Bandwidth × Delay."
      ],
      examQuestions: [
        {
          q: "Q1. Differentiate between Attenuation, Distortion, and Noise.",
          a: "Attenuation is the loss of signal strength over distance. Distortion is a change in the shape of a composite signal because different frequency components travel at different speeds. Noise is unwanted external or internal energy (thermal, crosstalk, induced, impulse) that mixes with and corrupts the signal."
        },
        {
          q: "Q2. Distinguish between Bandwidth and Throughput.",
          a: "Bandwidth (in bps) is the theoretical maximum data rate a link can carry, whereas Throughput is the actual real-world rate at which data is successfully delivered across the network."
        }
      ]
    },

    {
      id: "u2-dll-protocols",
      sectionLabel: "Data Link Layer",
      title: "4. Elementary Data Link Protocols (Noiseless & ARQ)",
      importance: "High",
      coverage: "Full",
      sources: "Elementary Datalink Protocols.ppt (S1–44, speaker notes on S20, S21, S35) · Lecture5-6-7.pdf (pp. 12–15)",
      definition:
        "Elementary Data Link protocols govern hop-to-hop frame delivery across both ideal noiseless links (Simplest, Stop-and-Wait) and realistic noisy links using Automatic Repeat Request (Stop-and-Wait ARQ, Go-Back-N ARQ, and Selective Repeat ARQ).",
      steps: [
        "<strong>1. Data Link Layer Responsibilities (Slides 2–5):</strong> Four design issues: Services to the Network Layer, <em>Framing</em>, <em>Flow Control</em> (restricting how much data a sender transmits before waiting for an ACK so the receiver isn't overwhelmed), and <em>Error Control</em> (based on <strong>ARQ — Automatic Repeat Request</strong>, retransmitting damaged/lost frames).",
        "<strong>2. Noiseless Channel Protocols (Ideal World — Slides 7–12):</strong><br>• <strong>Simplest Protocol:</strong> Unidirectional, no flow control and no error control—sender blasts frames continuously; receiver assumes infinite buffer speed.<br>• <strong>Stop-and-Wait Protocol (Noiseless):</strong> Adds <em>flow control</em>—sender sends one frame and waits until the receiver returns an ACK before sending the next.",
        "<strong>3. Stop-and-Wait ARQ (Noisy Channels — Slides 13–21):</strong> Keeps a copy of the sent frame and starts a <strong>timer</strong>. If the ACK doesn't arrive before timeout, it retransmits. Uses <strong>modulo-2 sequence numbers</strong> (<code>0, 1</code>) so the receiver detects duplicates if an ACK is lost; the <code>ackNo</code> always announces the <em>next frame expected</em> (e.g., receiving Frame 0 returns ACK 1).<br>• <em>Major drawback (Slide 19–21):</em> Terribly inefficient on 'thick and long' links (high bandwidth × large RTT = large BDP) because only 1 frame is in flight at a time (e.g., 5% utilization in Example 11.4).",
        "<strong>4. Pipelining &amp; Sliding Windows (Slides 22–25):</strong> To fix Stop-and-Wait's idle time, <strong>pipelining</strong> lets the sender transmit multiple frames before receiving ACKs. A <strong>sliding window</strong> tracks valid sequence numbers at the sender (send window) and receiver (receive window) using modulo-<code>2^m</code> arithmetic (where <em>m</em> is sequence field size in bits).",
        "<strong>5. Go-Back-N ARQ (Slides 23–36):</strong><br>• <strong>Send Window:</strong> Size <code>S_size ≤ 2^m − 1</code> with variables <code>S_f</code> (first outstanding unACKed frame) and <code>S_n</code> (next frame to send). Slides forward when a valid <strong>cumulative ACK</strong> arrives (note from Slide 35 speaker note: cumulative ACKs handle delayed or lost ACKs cleanly—if ACK 2 is lost but ACK 3 arrives, ACK 3 confirms Frames 0, 1, and 2!).<br>• <strong>Receive Window:</strong> Always size <code>1</code> with one variable <code>R_n</code> (next frame expected). Out-of-order frames are discarded ('No action')!<br>• <strong>Why must Send Window &lt; 2^m? (Slides 32–33):</strong> If <code>m = 2</code> and window size = <code>4 (= 2^2)</code>, sending Frames 0–3 while all ACKs get lost makes the receiver wrap around to expecting Frame 0 again; when the sender resends Frame 0, the receiver <em>erroneously accepts</em> the old duplicate as a brand-new Frame 0! With size <code>≤ 2^m − 1</code> (e.g., 3), Frame 0 is outside the receive window and is correctly discarded.<br>• <em>Timeout behavior:</em> On timeout, sender goes back and retransmits <strong>all</strong> outstanding frames starting from <code>S_f</code>. (Stop-and-Wait ARQ is simply Go-Back-N with send window = 1.)",
        "<strong>6. Selective Repeat ARQ (Slides 37–43):</strong><br>• Instead of discarding out-of-order frames and resending everything, the receiver buffers valid out-of-order frames inside a receive window of size <code>R_size = 2^(m−1)</code> and sends a <strong>NAK</strong> (Negative ACK) for the specific missing frame so the sender retransmits <em>only</em> that frame.<br>• <strong>Window Size Limit:</strong> Both Send and Receive windows must satisfy <code>S_size = R_size ≤ 2^(m−1)</code> (half of <code>2^m</code>) to prevent wraparound ambiguity between old duplicates and new frames (Fig. 11.21).",
        "<strong>7. Piggybacking (Slide 44, Fig. 11.24):</strong> In bidirectional (full-duplex) communication, instead of wasting a separate frame for ACKs, the ACK number (<code>ackNo</code>) is attached inside the header of an outgoing data frame heading back to the peer."
      ],
      aiExpansion: {
        label: "Added by AI — Framing Methods (Briefly Listed on Slide 2)",
        html: `<p>Slide 2 lists <em>Framing</em> as a key Data Link issue without expanding it. The three classic framing techniques are:</p>
        <ul>
          <li><strong>Character / Byte Count:</strong> Header specifies total byte count (fragile if the count field gets corrupted).</li>
          <li><strong>Byte Stuffing (Character-oriented):</strong> Uses special <code>FLAG</code> bytes to mark frame start/end; inserts an escape byte (<code>ESC</code>) before any accidental <code>FLAG</code> or <code>ESC</code> inside data.</li>
          <li><strong>Bit Stuffing (Bit-oriented, used in HDLC):</strong> Frame delimiter is <code>01111110</code> (six 1s). Whenever the sender sees <strong>five consecutive 1s</strong> in the payload, it automatically stuffs a <code>0</code> bit (and the receiver strips that <code>0</code> after five 1s).</li>
        </ul>`
      },
      pptCorrection: {
        title: "Transparency Note on Elementary Datalink Protocols.ppt Slide 20 (pic_009.wmf)",
        html: `<p>Keynote could not open <code>Elementary Datalink Protocols.ppt</code>, leaving one embedded WMF equation image (<code>pic_009.wmf</code> on Slide 20, Example 11.4) unrendered. However, Slide 19 defines <code>Bandwidth-delay = bandwidth × roundtrip delay</code>, Slide 20 provides the inputs (<code>1 Mbps</code>, <code>20 ms</code>, <code>1000 bits</code>), and Slide 21 explicitly states the exact answer (<code>20,000 bits</code>, <code>1000 / 20,000 = 5%</code>).</p>`
      },
      diagrams: [
        {
          title: "Taxonomy of Data Link Protocols (Slide 6) & Sliding Window Comparison (Slides 26–43)",
          caption: "Left: Protocol classification. Right: Window limits and retransmission behavior for Stop-and-Wait, Go-Back-N, and Selective Repeat.",
          svg: `<svg viewBox="0 0 760 250" width="760" height="250" role="img" aria-label="Data link protocol taxonomy and sliding window comparison">
            <rect x="0" y="0" width="760" height="250" rx="12" fill="var(--svg-bg)"/>

            <!-- Left: Taxonomy -->
            <rect x="14" y="14" width="276" height="222" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="152" y="36" text-anchor="middle" font-size="12.5" font-weight="750" fill="var(--ink)">Protocol Taxonomy (Fig. 11.5)</text>
            <rect x="86" y="48" width="132" height="26" rx="5" fill="var(--svg-bg)" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <text x="152" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">DLL Protocols</text>
            <line x1="152" y1="74" x2="152" y2="90" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <line x1="78" y1="90" x2="226" y2="90" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <line x1="78" y1="90" x2="78" y2="104" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <line x1="226" y1="90" x2="226" y2="104" stroke="var(--svg-stroke)" stroke-width="1.5"/>

            <rect x="24" y="104" width="108" height="28" rx="5" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)" stroke-width="1.5"/>
            <text x="78" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Noiseless</text>
            <text x="78" y="152" text-anchor="middle" font-size="10.5" font-weight="650" fill="var(--svg-rose-stroke)">• Simplest</text>
            <text x="78" y="174" text-anchor="middle" font-size="10.5" font-weight="650" fill="var(--svg-rose-stroke)">• Stop-and-Wait</text>

            <rect x="166" y="104" width="116" height="28" rx="5" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="1.5"/>
            <text x="224" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Noisy (ARQ)</text>
            <text x="224" y="152" text-anchor="middle" font-size="10.5" font-weight="650" fill="var(--svg-blue-stroke)">• Stop-and-Wait ARQ</text>
            <text x="224" y="174" text-anchor="middle" font-size="10.5" font-weight="650" fill="var(--svg-blue-stroke)">• Go-Back-N ARQ</text>
            <text x="224" y="196" text-anchor="middle" font-size="10.5" font-weight="650" fill="var(--svg-blue-stroke)">• Selective Repeat</text>

            <!-- Right: Window Visuals -->
            <rect x="306" y="14" width="440" height="222" rx="10" fill="var(--svg-card)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="526" y="36" text-anchor="middle" font-size="12.5" font-weight="750" fill="var(--ink)">Window Size &amp; Frame Loss Recovery (m = 3 bits, Seq 0..7)</text>

            <!-- GBN -->
            <text x="322" y="64" font-size="11.5" font-weight="750" fill="var(--svg-blue-stroke)">Go-Back-N (Send ≤ 2ᵐ−1 = 7, Recv = 1):</text>
            <g font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">
              <rect x="322" y="74" width="32" height="26" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)"/><text x="338" y="91" fill="var(--ink)">0</text>
              <rect x="354" y="74" width="32" height="26" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)"/><text x="370" y="91" fill="var(--ink)">1✗</text>
              <rect x="386" y="74" width="32" height="26" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)"/><text x="402" y="91" fill="var(--ink)">2</text>
              <rect x="418" y="74" width="32" height="26" fill="var(--svg-blue-fill)" stroke="var(--svg-blue-stroke)"/><text x="434" y="91" fill="var(--ink)">3</text>
              <rect x="450" y="74" width="32" height="26" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/><text x="466" y="91" fill="var(--ink)">4</text>
            </g>
            <text x="496" y="91" font-size="10.5" fill="var(--ink)">If 1 lost → 2, 3 discarded; resend 1, 2, 3</text>

            <!-- SR -->
            <text x="322" y="136" font-size="11.5" font-weight="750" fill="var(--svg-teal-stroke)">Selective Repeat (Send = Recv ≤ 2ᵐ⁻¹ = 4):</text>
            <g font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">
              <rect x="322" y="146" width="32" height="26" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)"/><text x="338" y="163" fill="var(--ink)">0</text>
              <rect x="354" y="146" width="32" height="26" fill="var(--svg-rose-fill)" stroke="var(--svg-rose-stroke)"/><text x="370" y="163" fill="var(--ink)">1✗</text>
              <rect x="386" y="146" width="32" height="26" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)"/><text x="402" y="163" fill="var(--ink)">2✓</text>
              <rect x="418" y="146" width="32" height="26" fill="var(--svg-teal-fill)" stroke="var(--svg-teal-stroke)"/><text x="434" y="163" fill="var(--ink)">3✓</text>
              <rect x="450" y="146" width="32" height="26" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/><text x="466" y="163" fill="var(--ink)">4</text>
            </g>
            <text x="496" y="163" font-size="10.5" fill="var(--ink)">2, 3 buffered! NAK 1 → resend ONLY 1</text>

            <rect x="322" y="188" width="408" height="34" rx="6" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1"/>
            <text x="526" y="209" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Key Rule: Stop-and-Wait (W=1) · GBN (Ws ≤ 2ᵐ−1, Wr=1) · SR (Ws=Wr ≤ 2ᵐ⁻¹)</text>
          </svg>`
        }
      ],
      example:
        "<p><strong>Textbook Shipping Analogy:</strong> Suppose you order 4 numbered volumes of an encyclopedia (0, 1, 2, 3), and Volume 1 is lost in the mail. In <strong>Go-Back-N</strong>, the impatient recipient throws away Volumes 2 and 3 when they arrive out of order, forcing the bookstore to reship 1, 2, and 3! In <strong>Selective Repeat</strong>, the recipient keeps Volumes 2 and 3 on a shelf, sends a quick note ('Missing Vol 1 / NAK 1'), and delivers 1, 2, 3 together once Vol 1 arrives.</p>",
      numericals: [
        {
          question: "Numerical 1 (Window Sizes from Sequence Bits — Added by AI): A sliding window protocol uses 4 bits for the sequence number field (m = 4). What is the maximum send window size and receive window size for (a) Go-Back-N ARQ and (b) Selective Repeat ARQ?",
          solution:
            "With <code>m = 4</code>, total distinct sequence numbers = <code>2⁴ = 16</code> (numbered 0 to 15).<br>• <strong>(a) Go-Back-N ARQ:</strong> Max Send Window = <code>2^m − 1 = 16 − 1 = 15</code>; Receive Window = <strong>1</strong>.<br>• <strong>(b) Selective Repeat ARQ:</strong> Max Send Window = Max Receive Window = <code>2^(m−1) = 2³ = 8</code>."
        },
        {
          question: "Numerical 2 (Stop-and-Wait Efficiency / Utilization — Added by AI): A 2-Mbps link has one-way propagation delay Tp = 15 ms and frame size L = 1500 bytes. Ignoring ACK transmission time and processing delay, find the link efficiency in Stop-and-Wait ARQ and how many frames must be pipelined for ~100% utilization.",
          solution:
            "• Frame transmission time: <code>Tt = (1500 × 8) / (2 × 10⁶) = 12,000 / 2,000,000 = 0.006 s = 6 ms</code>.<br>• Round-trip time: <code>2 × Tp = 30 ms</code>.<br>• Stop-and-Wait utilization: <code>η = Tt / (Tt + 2Tp) = 6 / (6 + 30) = 6 / 36 = 16.67%</code>.<br>• To keep the pipe full, window size <code>W ≥ (Tt + 2Tp) / Tt = 36 / 6 = 6 frames</code>."
        }
      ],
      tables: [
        {
          title: "Comparison of Data Link Protocols (Elementary Datalink Protocols.ppt)",
          headers: ["Protocol", "Channel Type", "Seq Bits / Modulo", "Send Window", "Recv Window", "Retransmission Strategy"],
          rows: [
            ["Simplest", "Noiseless", "None", "N/A", "N/A", "None (no flow/error control)"],
            ["Stop-and-Wait", "Noiseless", "None", "1", "1", "None (flow control via ACKs only)"],
            ["Stop-and-Wait ARQ", "Noisy", "m = 1 (mod 2: 0, 1)", "1", "1", "Resend single frame on timeout"],
            ["Go-Back-N ARQ", "Noisy", "m bits (mod 2ᵐ)", "≤ 2ᵐ − 1", "1", "Discard out-of-order; resend from Sf onward"],
            ["Selective Repeat ARQ", "Noisy", "m bits (mod 2ᵐ)", "≤ 2ᵐ⁻¹", "≤ 2ᵐ⁻¹", "Buffer out-of-order; resend ONLY missing/NAK'd frame"]
          ]
        }
      ],
      keyPoints: [
        "Stop-and-Wait ARQ uses modulo-2 sequence numbers (0, 1) and wastes bandwidth when BDP is large.",
        "Go-Back-N: Send window ≤ 2ᵐ − 1, Receive window = 1, supports cumulative ACKs.",
        "Selective Repeat: Send & Receive windows ≤ 2ᵐ⁻¹, buffers out-of-order frames, uses NAKs.",
        "Piggybacking attaches ACKs onto reverse data frames to save overhead."
      ],
      examQuestions: [
        {
          q: "Q1. Why must the send window size in Go-Back-N ARQ be less than 2^m (at most 2^m − 1)?",
          a: "If the send window size equals 2^m and all ACKs are lost, the sender retransmits old Frame 0 while the receiver's window has already wrapped around to expecting new Frame 0—causing the receiver to accept a duplicate frame as new data."
        },
        {
          q: "Q2. Compare Go-Back-N ARQ and Selective Repeat ARQ.",
          a: "In Go-Back-N, the receiver window is 1 (out-of-order frames are discarded) and a single error forces retransmission of the lost frame plus all subsequent frames; max send window is 2^m − 1. In Selective Repeat, the receiver buffers out-of-order frames inside a window of 2^(m−1) and only the missing frame is retransmitted."
        }
      ]
    },

    {
      id: "u2-error-control",
      sectionLabel: "Data Link Layer",
      title: "5. Error Detection & Correction (Parity, Checksum, CRC, Hamming Code)",
      importance: "High",
      coverage: "Full",
      sources: "Error detection.ppt (S1–39) · Transmission Impairments and Performance.ppt (S1–39, duplicate)",
      definition:
        "Error detection checks whether transmitted bits were corrupted using extra redundancy bits (Parity/VRC, LRC, Checksum, CRC), while Forward Error Correction (like Hamming Code) adds structured parity bits so the receiver can locate and fix corrupted bits without retransmission.",
      steps: [
        "<strong>1. Types of Errors &amp; Redundancy (Slides 1–11):</strong><br>• <strong>Single-bit error:</strong> Only 1 bit flips (<code>0 → 1</code> or <code>1 → 0</code>). Rare in serial links because noise would have to last shorter than 1 bit duration (e.g., 1 μs at 1 Mbps).<br>• <strong>Burst error:</strong> 2 or more bits change; burst length is measured from the <em>first</em> corrupted bit to the <em>last</em> corrupted bit (in-between bits may stay intact). Most common in serial transmission.<br>• <strong>Redundancy:</strong> Sender runs a generating function to attach extra bits; receiver runs a checking function to accept or reject.",
        "<strong>2. Vertical Redundancy Check (VRC / Simple Parity — Slides 12–14):</strong> Appends 1 parity bit to each data unit so the total number of 1s is <strong>even</strong> (even parity) or odd. <em>Performance:</em> Detects all single-bit errors, and detects burst errors <em>only if an odd number of bits flip</em> (fails on any even number of bit errors).",
        "<strong>3. Longitudinal Redundancy Check (LRC) &amp; 2D Parity (Slides 15–17):</strong> Organizes data blocks as a matrix of rows and computes parity along columns as well as rows (2D parity = VRC + LRC). Greatly improves burst detection, though still fails if 2 bits flip in one unit and 2 bits flip in the exact same column positions in another unit.",
        "<strong>4. Cyclic Redundancy Check (CRC — Slides 18–24):</strong><br>• Given a <em>k</em>-bit dataword and an <code>(n + 1)</code>-bit divisor (generator polynomial of degree <em>n</em>):<br>&nbsp;&nbsp;Step 1: Append <code>n</code> zeros to the end of the dataword.<br>&nbsp;&nbsp;Step 2: Divide the augmented <code>(k + n)</code>-bit value by the divisor using <strong>modulo-2 binary division</strong> (XOR subtraction with no borrows/carries!).<br>&nbsp;&nbsp;Step 3: Replace the <code>n</code> zeros with the <code>n</code>-bit remainder (<strong>FCS — Frame Check Sequence</strong>) and send.<br>&nbsp;&nbsp;Step 4: Receiver divides the received frame by the same divisor. If remainder = <code>0</code>, accept; otherwise reject!<br>• <strong>Polynomials (S21–23):</strong> A divisor bit string maps to powers of <em>x</em> (e.g., <code>10100111 ↔ x⁷ + x⁵ + x² + x + 1</code>). Standard polynomials: <code>CRC-12</code>, <code>CRC-16</code>, <code>CRC-ITU</code>, and <code>CRC-32</code> (used in Ethernet).",
        "<strong>5. Checksum (Slides 25–30):</strong> Used in IP, TCP, and UDP.<br>• <strong>At Sender:</strong> Divide data into <em>k</em> sections of <em>n</em> bits → add all sections using <strong>1's complement arithmetic</strong> (wrapping carry bits back to the least significant bit) → complement the final sum (flip 0s and 1s) to get the <strong>checksum</strong> → transmit.<br>• <strong>At Receiver:</strong> Divide into <em>k + 1</em> sections (including checksum) → add using 1's complement → complement the sum. If result = <code>0</code> (sum was all 1s), accept; else reject.",
        "<strong>6. Error Correction — Hamming Code (Slides 31–39):</strong><br>• <strong>Number of redundancy bits <em>r</em> needed</strong> for <em>m</em> data bits to correct any single-bit error: <code>2^r ≥ m + r + 1</code> (e.g., for <em>m = 7</em>, <code>2⁴ = 16 ≥ 7 + 4 + 1 = 12</code>, so <code>r = 4</code>).<br>• <strong>Bit Positions (1-indexed from right to left):</strong> Powers of 2 (<code>1, 2, 4, 8, ...</code>) hold redundancy bits <code>r₁, r₂, r₄, r₈</code>; all other positions (<code>3, 5, 6, 7, 9, 10, 11</code>) hold data bits.<br>• <strong>Which positions does each parity bit check?</strong><br>&nbsp;&nbsp;– <code>r₁</code> (pos 1, binary <code>xxx1</code>): checks <code>1, 3, 5, 7, 9, 11</code><br>&nbsp;&nbsp;– <code>r₂</code> (pos 2, binary <code>xx1x</code>): checks <code>2, 3, 6, 7, 10, 11</code><br>&nbsp;&nbsp;– <code>r₄</code> (pos 4, binary <code>x1xx</code>): checks <code>4, 5, 6, 7</code><br>&nbsp;&nbsp;– <code>r₈</code> (pos 8, binary <code>1xxx</code>): checks <code>8, 9, 10, 11</code><br>• <strong>Receiver Error Correction:</strong> Recomputes even parity across each group (<code>r₈, r₄, r₂, r₁</code>) to form a 4-bit binary <strong>syndrome</strong>. If syndrome = <code>0000</code>, no error; if nonzero (e.g., <code>0111 = 7</code>), flip bit 7 to correct it!"
      ],
      pptCorrection: {
        title: "Error detection.ppt Minor Typos & Parity Bit Conventions",
        html: `<p>• <strong>Slide 16 typo:</strong> Prints <em>"LCR increases the likelihood..."</em> instead of <strong>LRC</strong>.<br>• <strong>Slides 12 vs. 13:</strong> Slide 12 draws the VRC parity bit on the left of <code>1100001</code> (<code>1|1100001</code>), while Slide 13 appends it on the right of each ASCII letter in <em>"world"</em> (<code>11101110</code>). Both keep total 1s even.<br>• <strong>Hamming Distance (Added by AI):</strong> Error detection.ppt omits Hamming distance: minimum distance <code>d_min</code> guarantees detection of up to <code>s = d_min − 1</code> errors and correction of up to <code>t = ⌊(d_min − 1)/2⌋</code> errors (Hamming code has <code>d_min = 3</code>, correcting 1-bit or detecting 2-bit errors).</p>`
      },
      diagrams: [
        {
          title: "Hamming Code (11, 7) Bit Positions & Parity Coverage (Error detection.ppt Slides 34–39)",
          caption: "Power-of-2 positions (1, 2, 4, 8) store redundancy bits; the 4-bit receiver syndrome pinpoints the exact flipped bit position.",
          svg: `<svg viewBox="0 0 760 225" width="760" height="225" role="img" aria-label="Hamming code 11-bit layout and parity coverage for data 1001101">
            <rect x="0" y="0" width="760" height="225" rx="12" fill="var(--svg-bg)"/>
            <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Hamming Code Layout (m = 7 data bits, r = 4 parity bits → 11 bits total)</text>

            <!-- Positions 11 down to 1 -->
            <g font-family="monospace" text-anchor="middle">
              <text x="90" y="52" font-size="11" font-weight="700" fill="var(--svg-muted)">11</text>
              <text x="148" y="52" font-size="11" font-weight="700" fill="var(--svg-muted)">10</text>
              <text x="206" y="52" font-size="11" font-weight="700" fill="var(--svg-muted)">9</text>
              <text x="264" y="52" font-size="11" font-weight="800" fill="var(--svg-amber-stroke)">8 (r₈)</text>
              <text x="322" y="52" font-size="11" font-weight="700" fill="var(--svg-muted)">7</text>
              <text x="380" y="52" font-size="11" font-weight="700" fill="var(--svg-muted)">6</text>
              <text x="438" y="52" font-size="11" font-weight="700" fill="var(--svg-muted)">5</text>
              <text x="496" y="52" font-size="11" font-weight="800" fill="var(--svg-amber-stroke)">4 (r₄)</text>
              <text x="554" y="52" font-size="11" font-weight="700" fill="var(--svg-muted)">3</text>
              <text x="612" y="52" font-size="11" font-weight="800" fill="var(--svg-amber-stroke)">2 (r₂)</text>
              <text x="670" y="52" font-size="11" font-weight="800" fill="var(--svg-amber-stroke)">1 (r₁)</text>

              <!-- Boxes with Example Data 1001101 -> 1 0 0 [1] 1 1 0 [0] 1 [0] [1] -->
              <rect x="64" y="60" width="52" height="34" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.6"/><text x="90" y="82" font-size="14" font-weight="700" fill="var(--ink)">1</text>
              <rect x="122" y="60" width="52" height="34" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.6"/><text x="148" y="82" font-size="14" font-weight="700" fill="var(--ink)">0</text>
              <rect x="180" y="60" width="52" height="34" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.6"/><text x="206" y="82" font-size="14" font-weight="700" fill="var(--ink)">0</text>
              <rect x="238" y="60" width="52" height="34" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2"/><text x="264" y="82" font-size="14" font-weight="800" fill="var(--svg-amber-stroke)">1</text>
              <rect x="296" y="60" width="52" height="34" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.6"/><text x="322" y="82" font-size="14" font-weight="700" fill="var(--ink)">1</text>
              <rect x="354" y="60" width="52" height="34" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.6"/><text x="380" y="82" font-size="14" font-weight="700" fill="var(--ink)">1</text>
              <rect x="412" y="60" width="52" height="34" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.6"/><text x="438" y="82" font-size="14" font-weight="700" fill="var(--ink)">0</text>
              <rect x="470" y="60" width="52" height="34" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2"/><text x="496" y="82" font-size="14" font-weight="800" fill="var(--svg-amber-stroke)">0</text>
              <rect x="528" y="60" width="52" height="34" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.6"/><text x="554" y="82" font-size="14" font-weight="700" fill="var(--ink)">1</text>
              <rect x="586" y="60" width="52" height="34" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2"/><text x="612" y="82" font-size="14" font-weight="800" fill="var(--svg-amber-stroke)">0</text>
              <rect x="644" y="60" width="52" height="34" fill="var(--svg-amber-fill)" stroke="var(--svg-amber-stroke)" stroke-width="2"/><text x="670" y="82" font-size="14" font-weight="800" fill="var(--svg-amber-stroke)">1</text>
            </g>

            <!-- Coverage bars -->
            <g font-size="11" font-weight="700">
              <text x="68" y="120" fill="var(--svg-blue-stroke)">r₁ checks {1, 3, 5, 7, 9, 11}: 1+0+1+0+1 = 3 ones → r₁ = 1</text>
              <text x="68" y="142" fill="var(--svg-teal-stroke)">r₂ checks {2, 3, 6, 7, 10, 11}: 1+1+1+0+1 = 4 ones → r₂ = 0</text>
              <text x="68" y="164" fill="var(--svg-purple-stroke)">r₄ checks {4, 5, 6, 7}: 0+1+1 = 2 ones → r₄ = 0</text>
              <text x="68" y="186" fill="var(--svg-rose-stroke)">r₈ checks {8, 9, 10, 11}: 0+0+1 = 1 one → r₈ = 1</text>
              <text x="68" y="210" fill="var(--ink)">Slide 39 Error Demo: If pos 7 flips (1→0), groups r₁, r₂, r₄ fail while r₈ passes → Syndrome = 0111 = bit 7!</text>
            </g>
          </svg>`
        }
      ],
      example:
        "<p><strong>Real-Life Examples:</strong> When you download a software installer or ZIP file, Ethernet frames check for wire noise on every hop using <strong>CRC-32</strong> (catching 99.9999999% of burst errors), IP/TCP/UDP headers verify integrity using a 16-bit <strong>Checksum</strong>, and ECC server RAM uses <strong>Hamming-style error-correcting codes</strong> to silently flip single corrupted memory bits back to normal without crashing the server.</p>",
      numericals: [
        {
          question: "Numerical 1 (CRC Binary Division — Error detection.ppt Slide 20): Dataword = 100100, Divisor = 1101 (4 bits → append 3 zeros). Find the FCS remainder and transmitted codeword, and verify at the receiver.",
          solution:
            "<span class='formula-pill'>Augmented Dataword = 100100 000</span><br>Divide <code>100100000</code> by <code>1101</code> using XOR (same bits = 0, different = 1):<br>• <code>1001 ⊕ 1101 = 0100</code> → bring down 0 → <code>1000</code><br>• <code>1000 ⊕ 1101 = 0101</code> → bring down 0 → <code>1010</code><br>• <code>1010 ⊕ 1101 = 0111</code> → bring down 0 → <code>1110</code><br>• <code>1110 ⊕ 1101 = 0011</code> → bring down 0 → <code>0110</code> (leading bit 0, so quotient bit = 0, XOR with <code>0000</code> → <code>0110</code>) → bring down last 0 → <code>1100</code><br>• <code>1100 ⊕ 1101 = 0001</code> → Quotient = <code>111101</code>, Remainder (FCS) = <strong><code>001</code></strong>.<br>• <strong>Transmitted Codeword:</strong> <code>100100 001</code>. At the receiver, dividing <code>100100001</code> by <code>1101</code> yields remainder <code>000</code> → Accept!"
        },
        {
          question: "Numerical 2 (CRC Polynomial Division — Slide 24): Dataword = x³ + 1 (1001), Generator = x³ + x + 1 (1011). Find the codeword.",
          solution:
            "Degree of generator = 3, so multiply dataword by <code>x³</code>: <code>x⁶ + x³</code> (<code>1001000</code>).<br>• Divide <code>(x⁶ + x³)</code> by <code>(x³ + x + 1)</code>: first quotient term <code>x³</code> gives <code>x⁶ + x⁴ + x³</code>; XOR leaves <code>x⁴</code>.<br>• Next quotient term <code>x</code> gives <code>x⁴ + x² + x</code>; XOR leaves remainder <code>x² + x</code> (<code>110</code>).<br>• <strong>Codeword:</strong> <code>x⁶ + x³ + x² + x</code> (<code>1001110</code>)."
        },
        {
          question: "Numerical 3 (1's Complement Checksum — Slide 27): Data sections (4-bit words) are 7, 11, 12, 0, 6. Calculate the Checksum at the sender and verify at the receiver.",
          solution:
            "• <strong>Sender:</strong> Sum = <code>7 + 11 + 12 + 0 + 6 = 36</code>. In binary, <code>36 = 10 0100₂</code> (6 bits). Wrap upper 2 carry bits (<code>10₂ = 2</code>) back to lower 4 bits (<code>0100₂ = 4</code>): <code>4 + 2 = 6</code> (<code>0110₂</code>).<br>Take 1's complement of <code>0110</code> → <strong>Checksum = <code>1001₂ = 9</code></strong>. Send <code>{7, 11, 12, 0, 6, 9}</code>.<br>• <strong>Receiver:</strong> Sum = <code>7 + 11 + 12 + 0 + 6 + 9 = 45 = 10 1101₂</code>. Wrap <code>10</code> + <code>1101</code> = <code>1111₂ (15)</code>. Complement of <code>1111₂</code> = <code>0000₂ = 0</code> → No error detected!"
        },
        {
          question: "Numerical 4 (Hamming Code Encoding & Error Detection — Slides 37 & 39): Encode the 7-bit data 1001101 using even-parity Hamming code. Then suppose bit 7 flips (1→0) during transmission; show how the receiver detects and fixes it.",
          solution:
            "• <strong>Step 1 (Find r):</strong> <code>2^r ≥ 7 + r + 1</code> → <code>r = 4</code> (11-bit codeword: pos 11..1). Place data <code>1,0,0,1,1,0,1</code> at positions <code>11,10,9,7,6,5,3</code>: <code>1 0 0 [r₈] 1 1 0 [r₄] 1 [r₂] [r₁]</code>.<br>• <strong>Step 2 (Parity bits):</strong><br>&nbsp;&nbsp;<code>r₁</code> (1,3,5,7,9,11) sees <code>r₁, 1, 0, 1, 0, 1</code> (three 1s) → <code>r₁ = 1</code>.<br>&nbsp;&nbsp;<code>r₂</code> (2,3,6,7,10,11) sees <code>r₂, 1, 1, 1, 0, 1</code> (four 1s) → <code>r₂ = 0</code>.<br>&nbsp;&nbsp;<code>r₄</code> (4,5,6,7) sees <code>r₄, 0, 1, 1</code> (two 1s) → <code>r₄ = 0</code>.<br>&nbsp;&nbsp;<code>r₈</code> (8,9,10,11) sees <code>r₈, 0, 0, 1</code> (one 1) → <code>r₈ = 1</code>.<br>&nbsp;&nbsp;<strong>Transmitted Codeword:</strong> <code>10011100101</code>.<br>• <strong>Step 3 (Receiver with error at pos 7):</strong> Received = <code>10010100101</code>. Recheck parity:<br>&nbsp;&nbsp;<code>c₁</code>(1,3,5,7,9,11) = odd (1) | <code>c₂</code>(2,3,6,7,10,11) = odd (1) | <code>c₄</code>(4,5,6,7) = odd (1) | <code>c₈</code>(8,9,10,11) = even (0).<br>&nbsp;&nbsp;Syndrome <code>c₈ c₄ c₂ c₁ = 0111₂ = 7</code> → Flip bit 7 back from <code>0</code> to <code>1</code>!"
        }
      ],
      tables: [
        {
          title: "Error Detection & Correction Comparison",
          headers: ["Method", "How It Works", "Burst Detection", "Correction?", "Where Used"],
          rows: [
            ["VRC (1D Parity)", "1 parity bit per character/unit", "Only odd number of errors", "No", "Simple ASCII / memory parity"],
            ["LRC (2D Parity)", "Row + Column parity matrix", "Stronger, fails on symmetric 4-bit rectangle errors", "Single-bit (in 2D grid)", "Legacy block storage/comm"],
            ["Checksum", "1's complement sum + invert", "All odd, most even (fails if opposite columns cancel)", "No", "IPv4 header, TCP, UDP"],
            ["CRC", "Modulo-2 XOR division by generator", "All single, double, odd, and all bursts ≤ n bits", "No", "Ethernet (CRC-32), HDLC, Wi-Fi"],
            ["Hamming Code", "Redundancy bits at powers of 2 (2^r ≥ m+r+1)", "Detects 2-bit; corrects 1-bit", "Yes (single-bit)", "ECC RAM, satellite/embedded links"]
          ]
        }
      ],
      keyPoints: [
        "Single-bit errors are rare in serial links; burst errors (measured from first to last damaged bit) are most common.",
        "CRC uses modulo-2 (XOR) division with zero borrows/carries; an (n+1)-bit divisor produces an n-bit FCS.",
        "Checksum uses 1's complement addition + bit inversion; receiver result of all 0s (sum all 1s) means valid.",
        "Hamming Code requires 2^r ≥ m + r + 1 redundancy bits at positions 1, 2, 4, 8, ..."
      ],
      examQuestions: [
        {
          q: "Q1. How many redundancy bits are needed for an 8-bit dataword in Hamming Code?",
          a: "We need 2^r ≥ m + r + 1 with m = 8. Testing r = 3: 8 ≥ 12 (false). Testing r = 4: 16 ≥ 8 + 4 + 1 = 13 (true). Thus r = 4 redundancy bits are required (12-bit total codeword)."
        },
        {
          q: "Q2. Why is CRC much stronger than VRC and Checksum for Data Link frames?",
          a: "CRC treats frames as polynomials over GF(2) and catches 100% of single-bit errors, double-bit errors, odd numbers of errors (when divisible by x+1), and every burst error of length up to the degree n of the generator polynomial."
        },
        {
          q: "Q3. What happens at the Checksum receiver if two bits in one segment increase a column sum and two bits in another segment decrease it by the same amount?",
          a: "The column sums cancel out and remain unchanged, so the Checksum receiver fails to detect the error (a known weakness of simple addition checksums)."
        }
      ]
    }
  ]
};
