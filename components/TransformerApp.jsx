'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';

// Custom SVG Icons to avoid external library dependencies
const IconBook = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const IconSimulate = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
  </svg>
);

const IconAlert = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);

const IconQuiz = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
  </svg>
);

const IconList = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
  </svg>
);

const IconZap = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

// Fully Bilingual Translation Object
const t = {
  EN: {
    title: "HKDSE Physics: Transformer Academy",
    subtitle: "Interactive Learning, Simulations, and Exam Mastery",
    langToggle: "中文",
    tabs: {
      theory: "Theory & Principles",
      simulation: "Interactive Lab",
      misconceptions: "Exam Traps",
      exercise: "Exam Practice",
      consolidation: "Summary & Review"
    },
    theory: {
      introTitle: "1. What is a Transformer?",
      introDesc: "A transformer (變壓器) is an electrical device that changes alternating voltage (交流電壓) using electromagnetic induction without changing frequency. It consists of three main elements:",
      parts: [
        { name: "Primary Coil (初級線圈)", desc: "Connected to an input AC source. Currents generate a changing magnetic field." },
        { name: "Secondary Coil (次級線圈)", desc: "Connected to an output load. Electromagnetic induction produces an output EMF." },
        { name: "Soft Iron Core (軟鐵芯)", desc: "Provides a path of low magnetic reluctance to channel magnetic flux between the primary and secondary coils." }
      ],
      principleTitle: "2. Detailed Working Principle",
      steps: [
        "AC is supplied to the primary coil.",
        "The primary current creates a continuously changing magnetic flux (磁通量) in the iron core.",
        "The soft iron core channels this changing magnetic flux to the secondary coil.",
        "According to Faraday's Law, the changing magnetic flux induces an EMF (voltage) in the secondary coil: "
      ],
      formulaTitle: "3. Fundamental Physics Formulas",
      idealTrans: "For an Ideal Transformer (100% efficient, zero power loss):",
      realTrans: "For a Real Transformer (Power lost as heat):",
      lossMitigation: "4. Power Loss Mitigation in Transformers",
      lossTable: {
        cause: "Cause of Energy Loss",
        mitigation: "Mitigation Strategy",
        reason: "Physics Explanation"
      },
      losses: [
        { cause: "Joule Heating (I²R loss) in Copper Coils", mitigation: "Use thick copper wires of low resistance", reason: "Resistance is inversely proportional to cross-sectional area (R = ρL/A), minimizing heating." },
        { cause: "Eddy Currents in Iron Core", mitigation: "Use laminated iron core (thin sheets insulated with varnish)", reason: "Lamination interrupts current loops, drastically increasing resistance to induced current paths." },
        { cause: "Hysteresis Loss (Core Magnetization)", mitigation: "Use soft magnetic material (Soft Iron Core)", reason: "Soft iron core is easily magnetized and demagnetized, reducing energy dissipation per cycle." },
        { cause: "Magnetic Flux Leakage", mitigation: "Wind secondary coil directly on top of primary coil", reason: "Ensures almost all magnetic flux produced by the primary passes through the secondary." }
      ],
      transmissionTitle: "5. Transmission of Electricity (HKDSE Highlight)",
      transmissionText: "Electricity is transmitted at very high voltages over long distances. High voltage transmission minimizes power loss in cables because:",
      transSteps: [
        "Power to transmit: P = V × I (or I = P/V)",
        "Power lost as heat in transmission cables: P_loss = I² × R_cable",
        "By stepping up voltage V by a factor of k, current I decreases by factor of k.",
        "Therefore, Power Loss is reduced by a factor of k²! (Highly tested in HKDSE)"
      ]
    },
    sim: {
      controls: "Control Panel",
      source: "Input Voltage Source",
      sourceAC: "Alternating Current (AC)",
      sourceDC: "Direct Current (DC)",
      switchLabel: "Primary Switch",
      switchOn: "Closed (ON)",
      switchOff: "Open (OFF)",
      v_p: "Primary Voltage (V_p)",
      n_p: "Primary Coil Turns (N_p)",
      n_s: "Secondary Coil Turns (N_s)",
      freq: "Frequency (f)",
      efficiency: "Efficiency (η)",
      r_load: "Secondary Load (R)",
      meters: "Live Digital Multimeters",
      priVolt: "Primary Voltage (V_p):",
      secVolt: "Secondary Voltage (V_s):",
      priCurr: "Primary Current (I_p):",
      secCurr: "Secondary Current (I_s):",
      priPow: "Primary Input Power (P_in):",
      secPow: "Secondary Output Power (P_out):",
      scopeTitle: "Virtual Oscilloscope (CRO) Output",
      scopePri: "Input Primary V_p (Yellow)",
      scopeSec: "Output Secondary V_s (Cyan)",
      warningDC: "⚠️ Note: Under DC steady state, magnetic flux is constant. Therefore, induced secondary voltage V_s drops to 0 V!",
      clickDC: "💡 Try clicking the switch to observe Faraday's induction transient spikes!"
    },
    miscon: [
      {
        myth: "The soft iron core conducts electricity from the primary to the secondary coil.",
        reality: "The primary and secondary coils are completely insulated electrically. The soft iron core only conducts and channels magnetic flux, which induces voltage in the secondary coil via electromagnetic induction."
      },
      {
        myth: "A step-up transformer increases voltage, so it also increases output energy/power.",
        reality: "According to the Conservation of Energy, power cannot be created. In an ideal step-up transformer, power in equals power out (V_p * I_p = V_s * I_s). When voltage increases, current must decrease."
      },
      {
        myth: "Connecting a transformer to a DC battery will produce a continuous DC output voltage.",
        reality: "Transformers require a CHANGING magnetic flux. A steady DC voltage creates a constant magnetic field. Only during the moment of switching ON or OFF will a momentary voltage spike be induced in the secondary."
      },
      {
        myth: "The terms 'Soft' iron core refers to its mechanical hardness.",
        reality: "'Soft' refers to its magnetic property. Soft magnetic materials are easily magnetized and demagnetized, which reduces energy loss from continuous magnetization cycles (hysteresis)."
      }
    ],
    exercise: {
      title: "HKDSE-Style Practice Questions",
      checkBtn: "Check Answer",
      hintBtn: "Show Hint",
      correct: "Correct!",
      incorrect: "Incorrect. Try again!",
      explanation: "Detailed Explanation:",
      questions: [
        {
          id: 1,
          q: "An ideal step-up transformer has 200 turns in the primary coil and 800 turns in the secondary coil. A 12 V DC battery is connected to the primary coil. What is the output voltage across the secondary coil?",
          options: ["0 V", "3 V", "12 V", "48 V"],
          ansIdx: 0,
          hint: "Pay attention to the source type. Is it AC or DC? What does Faraday's Law require for induction?",
          explain: "Since a DC battery provides steady current, the magnetic flux in the core is constant (not changing). According to Faraday's Law, induced EMF is proportional to the rate of change of magnetic flux. Because the flux is constant, the rate of change is zero, resulting in exactly 0 V secondary voltage."
        },
        {
          id: 2,
          q: "An ideal transformer steps down a 220 V AC supply to 11 V AC to power a bulb. If the current flowing in the secondary circuit is 4.0 A, what is the current in the primary circuit?",
          options: ["0.2 A", "0.4 A", "2.0 A", "80.0 A"],
          ansIdx: 0,
          hint: "For an ideal transformer, input power equals output power (V_p * I_p = V_s * I_s).",
          explain: "By Conservation of Energy: V_p * I_p = V_s * I_s.\n220 * I_p = 11 * 4.0\n220 * I_p = 44\nI_p = 44 / 220 = 0.2 A."
        },
        {
          id: 3,
          q: "A real transformer has an efficiency of 80%. It steps up 12 V AC to 240 V AC. If the current in the secondary circuit is 0.5 A, what is the current in the primary circuit?",
          options: ["0.025 A", "10.0 A", "12.5 A", "15.6 A"],
          ansIdx: 2,
          hint: "Use the efficiency formula: η = P_out / P_in = (V_s * I_s) / (V_p * I_p).",
          explain: "1) Calculate Secondary Power: P_out = V_s * I_s = 240 * 0.5 = 120 W.\n2) Using efficiency (80%): P_in = P_out / 0.80 = 120 / 0.8 = 150 W.\n3) Calculate Primary Current: P_in = V_p * I_p => 150 = 12 * I_p => I_p = 150 / 12 = 12.5 A."
        },
        {
          id: 4,
          q: "In long-distance power transmission, step-up transformers are used to increase the transmission voltage. How does this reduce the power loss in cables?",
          options: [
            "It increases the resistance of the cables.",
            "It decreases the current in the cables, reducing Joule heating (I²R).",
            "It speeds up the electrons traveling in the cables.",
            "It converts alternating current into direct current."
          ],
          ansIdx: 1,
          hint: "Power loss in cables is calculated using P_loss = I² * R.",
          explain: "For a fixed transmission power (P = V * I), increasing voltage (V) reduces the current (I) through the cables. Since transmission cable power loss is P_loss = I² * R_cable, reducing the current drastically minimizes the heat dissipated (Joule heating)."
        }
      ]
    },
    consolidation: {
      title: "Consolidation Hub",
      tableTitle: "Comparison: Step-Up vs. Step-Down Transformers",
      colParam: "Feature / Parameter",
      colUp: "Step-Up Transformer (升壓器)",
      colDown: "Step-Down Transformer (降壓器)",
      rows: [
        { param: "Turns Ratio (Np vs Ns)", up: "Ns > Np (Secondary turns are greater)", down: "Np > Ns (Primary turns are greater)" },
        { param: "Voltage Output (Vs vs Vp)", up: "Vs > Vp (Increases voltage)", down: "Vs < Vp (Decreases voltage)" },
        { param: "Current Output (Is vs Ip)", up: "Is < Ip (Decreases current)", down: "Is > Ip (Increases current)" },
        { param: "Typical Use-Case", up: "Power stations (before long-range cable transmission)", down: "Substations & phone chargers (safely match appliance voltage)" }
      ],
      checklistTitle: "HKDSE Physics Revision Checklist",
      checklistDesc: "Tick off the items as you master them to track your HKDSE readiness:",
      items: [
        "Explain the working principle of a transformer using Electromagnetic Induction.",
        "State and apply the transformer equation: Vp/Vs = Np/Ns.",
        "Distinguish between ideal (100% efficient) and real transformers and calculate current.",
        "List 4 causes of energy loss in a real transformer and describe their mitigation strategies.",
        "Explain why high-voltage power transmission minimizes cable power losses (using P = VI and P_loss = I²R)."
      ],
      progress: "Revision Progress"
    }
  },
  ZH: {
    title: "DSE 物理科：變壓器大師",
    subtitle: "互動式模擬實驗、概念解析與試題攻克",
    langToggle: "English",
    tabs: {
      theory: "核心理論",
      simulation: "互動實驗室",
      misconceptions: "常犯錯誤",
      exercise: "應試練習",
      consolidation: "統整複習"
    },
    theory: {
      introTitle: "1. 什麼是變壓器？",
      introDesc: "變壓器（Transformer）是一種利用電磁感應（Electromagnetic Induction）原理來改變交流電壓（AC Voltage）而保持頻率不變的電子儀器。它主要由三個部分組成：",
      parts: [
        { name: "初級線圈 (原線圈 / Primary Coil)", desc: "與輸入交流電源連接。通入電流後會在鐵芯中產生變化的磁場。" },
        { name: "次級線圈 (副線圈 / Secondary Coil)", desc: "與輸出負載（如燈泡）連接。藉由電磁感應產生感應電動勢（電壓）。" },
        { name: "軟鐵芯 (Soft Iron Core)", desc: "提供低磁阻的路徑，引導並傳導磁通量，將初級和次級線圈磁耦接。" }
      ],
      principleTitle: "2. 詳細工作原理",
      steps: [
        "交流電通入初級線圈。",
        "初級電流在軟鐵芯中產生一個大小和方向都在不斷改變的磁通量（Magnetic Flux）。",
        "軟鐵芯將這個變化的磁通量傳導至次級線圈。",
        "根據法拉第電磁感應定律，通過次級線圈的磁通量隨時間改變，從而在次級線圈兩端感應出電壓："
      ],
      formulaTitle: "3. 核心物理公式",
      idealTrans: "理想變壓器（100% 效率，無能量損耗）：",
      realTrans: "真實變壓器（會因發熱損耗能量）：",
      lossMitigation: "4. 真實變壓器的能量損耗與減低方法",
      lossTable: {
        cause: "能量損耗成因",
        mitigation: "改善方法",
        reason: "物理學原理解釋"
      },
      losses: [
        { cause: "銅製線圈的焦耳熱 (I²R 損耗)", mitigation: "使用較粗（低電阻）的銅線繞製", reason: "電阻與橫截面積成反比 (R = ρL/A)，使用粗銅線能顯著減低電阻及焦耳熱。" },
        { cause: "鐵芯中的渦流 (Eddy Currents)", mitigation: "使用疊片式鐵芯（以絕緣漆塗層隔開的薄鐵片組合而成）", reason: "疊片阻斷了渦流的大範圍循環路徑，大幅增加了感應電流路徑的電阻。" },
        { cause: "磁滯損耗 (Hysteresis Loss)", mitigation: "採用軟磁性材料（軟鐵芯）", reason: "軟鐵極易磁化及去磁，能顯著減低在連續交變磁場中磁化週期的能量消耗。" },
        { cause: "漏磁 (Magnetic Leakage)", mitigation: "將次級線圈直接重疊繞在初級線圈之上", reason: "確保初級線圈產生的幾乎所有磁通量都能穿過次級線圈。" }
      ],
      transmissionTitle: "5. 遠距離輸電（DSE 重點考點）",
      transmissionText: "在遠距離輸電中，發電廠通常會使用升壓器提高輸電電壓，這樣可以有效減少輸電電纜上的功率損耗：",
      transSteps: [
        "輸送的電功率固定：P = V × I (即 I = P/V)",
        "電纜上的焦耳熱功率損耗：P_loss = I² × R_cable",
        "將輸電電壓 V 提高 k 倍，輸電線中的電流 I 就會相應減小 k 倍。",
        "因此，電纜上的電能損耗將減低至原來的 k² 分之一！ (DSE 熱門計算題)"
      ]
    },
    sim: {
      controls: "控制面板",
      source: "輸入電源類型",
      sourceAC: "交流電 (AC)",
      sourceDC: "直流電 (DC)",
      switchLabel: "初級開關",
      switchOn: "閉合 (ON)",
      switchOff: "斷開 (OFF)",
      v_p: "初級電壓 (V_p)",
      n_p: "初級線圈圈數 (N_p)",
      n_s: "次級線圈圈數 (N_s)",
      freq: "頻率 (f)",
      efficiency: "變壓器效率 (η)",
      r_load: "次級負載電阻 (R)",
      meters: "實時數字電錶",
      priVolt: "初級電壓 (V_p):",
      secVolt: "次級電壓 (V_s):",
      priCurr: "初級電流 (I_p):",
      secCurr: "次級電流 (I_s):",
      priPow: "初級輸入功率 (P_in):",
      secPow: "次級輸出功率 (P_out):",
      scopeTitle: "示波器實時波形顯示 (CRO)",
      scopePri: "輸入初級波形 V_p (黃色)",
      scopeSec: "輸出次級波形 V_s (青色)",
      warningDC: "⚠️ 提示：在直流電（DC）穩定狀態下，磁通量保持不變。因此，次級感應電壓 V_s 降為 0 V！",
      clickDC: "💡 試試點擊「初級開關」來模擬並觀察法拉第電磁感應引起的瞬間電壓脈衝（Transient Spike）！"
    },
    miscon: [
      {
        myth: "軟鐵芯將初級線圈中的電流直接導電傳輸至次級線圈。",
        reality: "初級與次級線圈之間是完全電絕緣的。軟鐵芯的作用僅是傳導「磁通量」，次級線圈電壓完全是靠電磁感應定律產生的感應電動勢。"
      },
      {
        myth: "升壓變壓器提升了電壓，因此輸出的能量或功率也增加了。",
        reality: "根據能量守恆定律，能量不能憑空產生。在理想變壓器中，輸入功率等於輸出功率 (V_p * I_p = V_s * I_s)。電壓升高的同時，輸出電流必須相應降低。"
      },
      {
        myth: "將變壓器連接到 DC 直流電池上，可以產生持續的直流輸出電壓。",
        reality: "電磁感應需要「變化的」磁通量。穩定的直流電產生恆定的磁場。只有在開關接通（ON）或斷開（OFF）的瞬間，磁通量發生變化，次級才會產生短暫的感應電壓。"
      },
      {
        myth: "「軟」鐵芯是指它的物理質地比較柔軟。",
        reality: "物理學上的「軟」是指磁學性質（軟磁性）。軟磁材料極易被磁化，也極易去磁，因此可以減少在交變磁場中反覆磁化產生的磁滯損耗。"
      }
    ],
    exercise: {
      title: "DSE 物理模擬選擇題",
      checkBtn: "核對答案",
      hintBtn: "顯示提示",
      correct: "恭喜你，回答正確！",
      incorrect: "答案不正確，再想一想！",
      explanation: "詳細解題步驟：",
      questions: [
        {
          id: 1,
          q: "一個理想升壓變壓器，其初級線圈為 200 圈，次級線圈為 800 圈。現將一個 12 V 的直流（DC）電池接至初級線圈，問次級線圈兩端的輸出電壓為多少？",
          options: ["0 V", "3 V", "12 V", "48 V"],
          ansIdx: 0,
          hint: "特別留意電源種類！這是交流電（AC）還是直流電（DC）？法拉第電磁感應定律的必要條件是什麼？",
          explain: "直流電池提供恆定電流，在鐵芯中產生不變的（恆定）磁場。根據法拉第電磁感應定律，感應電動勢與磁通量的變化率成正比。由於磁通量沒有發生任何變化，其變化率為零，因此次級線圈產生的感應電壓恆為 0 V。"
        },
        {
          id: 2,
          q: "一個理想變壓器將 220 V 的交流電降壓至 11 V，以供電給一個燈泡。若次級電路中流過的電流為 4.0 A，求初級電路中的電流為多少？",
          options: ["0.2 A", "0.4 A", "2.0 A", "80.0 A"],
          ansIdx: 0,
          hint: "理想變壓器沒有能量流失，所以輸入電功率等於輸出電功率 (V_p * I_p = V_s * I_s)。",
          explain: "根據能量守恆定律：V_p * I_p = V_s * I_s。\n220 * I_p = 11 * 4.0\n220 * I_p = 44\nI_p = 44 / 220 = 0.2 A。"
        },
        {
          id: 3,
          q: "一個真實變壓器的效率為 80%，將 12 V 交流電升壓至 240 V 交流電。已知次級電路的電流為 0.5 A，求初級線圈中的輸入電流為多少？",
          options: ["0.025 A", "10.0 A", "12.5 A", "15.6 A"],
          ansIdx: 2,
          hint: "代入效率公式：η = 輸出功率 / 輸入功率 = (V_s * I_s) / (V_p * I_p)。",
          explain: "1) 計算次級輸出功率：P_out = V_s * I_s = 240 * 0.5 = 120 W。\n2) 考慮 80% 效率：P_in = P_out / 0.80 = 120 / 0.8 = 150 W。\n3) 計算初級電流：P_in = V_p * I_p => 150 = 12 * I_p => I_p = 150 / 12 = 12.5 A。"
        },
        {
          id: 4,
          q: "在遠距離輸電中，利用升壓變壓器將電壓大幅提高後再進行輸送。這種做法是如何減少電纜上的電能損耗的？",
          options: [
            "這樣能增加電纜線的總電阻。",
            "這樣能減小電纜線中的電流，從而大幅減低焦耳熱損耗 (I²R)。",
            "這樣能使電纜中的電子運動速度加快。",
            "這樣能將交變電流（AC）轉化為直流通路（DC）。"
          ],
          ansIdx: 1,
          hint: "電纜輸送中的電功率損耗公式為 P_loss = I² * R。",
          explain: "根據固定輸送功率 P = V * I，當電壓 V 提高時，輸電線路中的電流 I 將隨之減小。由於電纜線損耗主要來自電流流經電阻時產生的熱量 (P_loss = I² * R_cable)，電流減小可使發熱損耗以平方倍率降低，是電力傳輸最有效率的做法。"
        }
      ]
    },
    consolidation: {
      title: "溫習與統整",
      tableTitle: "比較：升壓變壓器 vs. 降壓變壓器",
      colParam: "對比項目 / 參數",
      colUp: "升壓變壓器 (Step-Up)",
      colDown: "降壓變壓器 (Step-Down)",
      rows: [
        { param: "圈數比例 (Np 與 Ns 比較)", up: "Ns > Np (次級圈數大於初級)", down: "Np > Ns (初級圈數大於次級)" },
        { param: "電壓大小 (Vs 與 Vp 比較)", up: "Vs > Vp (輸出電壓升高)", down: "Vs < Vp (輸出電壓降低)" },
        { param: "電流大小 (Is 與 Ip 比較)", up: "Is < Ip (輸出電流變小)", down: "Is > Ip (輸出電流變大)" },
        { param: "典型應用場景", up: "發電廠輸出端（遠距離高壓輸電前）", down: "變電所、家用電器適配器（手機充電器）" }
      ],
      checklistTitle: "DSE 物理科考前溫習清單",
      checklistDesc: "掌握以下核心考點後，請在下方勾選，實時跟進複習進度：",
      items: [
        "能以「電磁感應」原理解釋變壓器的運作步驟。",
        "能熟練運用變壓器基本公式：Vp/Vs = Np/Ns。",
        "能區分「理想變壓器」與「真實變壓器」，並熟練計算電流及效率。",
        "清楚列出真實變壓器 4 種能量損耗成因，並說明相對應的減低方法與原理。",
        "能運用 P=VI 及 P_loss=I²R 推導並解釋高壓輸電如何大幅減低電能流失。"
      ],
      progress: "目前溫習進度"
    }
  }
};

// Component helper for inline mathematical fractions
const Fraction = ({ num, den }) => (
  <span className="inline-flex flex-col items-center justify-center align-middle mx-1">
    <span className="text-center border-b border-slate-400 dark:border-slate-500 px-1 text-sm md:text-base font-serif italic text-indigo-600 dark:text-indigo-400 font-bold">{num}</span>
    <span className="text-center text-sm md:text-base font-serif italic text-indigo-600 dark:text-indigo-400 font-bold">{den}</span>
  </span>
);

export default function App() {
  const [lang, setLang] = useState('ZH');
  const [activeTab, setActiveTab] = useState('theory');

  // Simulation parameters
  const [sourceType, setSourceType] = useState('AC'); // 'AC' or 'DC'
  const [isSwitchClosed, setIsSwitchClosed] = useState(true);
  const [V_p_slider, setVP] = useState(12); // Volts
  const [N_p, setNP] = useState(100); // Turns
  const [N_s, setNS] = useState(200); // Turns
  const [frequency, setFrequency] = useState(50); // Hz
  const [efficiency, setEfficiency] = useState(90); // %
  const [R_load, setRLoad] = useState(10); // Ohms

  // Animations & Transient state variables
  const [time, setTime] = useState(0);
  const [transientPulse, setTransientPulse] = useState(0); // Exponentially decaying transient spike
  const requestRef = useRef();

  // Exercise responses state
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showExplanation, setShowExplanation] = useState({});
  const [showHints, setShowHints] = useState({});

  // Consolidation checklist state
  const [checkedItems, setCheckedItems] = useState([false, false, false, false, false]);

  const activeText = t[lang];

  // Animation frame loop
  useEffect(() => {
    const animate = () => {
      setTime((prev) => prev + 1);
      // Decay transient spike exponentially
      setTransientPulse((prev) => {
        if (Math.abs(prev) < 0.001) return 0;
        return prev * 0.92; // decay factor
      });
      requestRef.current = requestAnimationFrame(animate);
    };
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  // Handle transient pulse triggers on DC switch toggle
  const toggleSwitch = () => {
    const newSwitchState = !isSwitchClosed;
    setIsSwitchClosed(newSwitchState);
    if (sourceType === 'DC') {
      // Induce transient spike on state change
      const direction = newSwitchState ? 1.5 : -1.5;
      setTransientPulse(direction);
    }
  };

  // Recalculate source parameters on change
  const handleSourceChange = (type) => {
    setSourceType(type);
    if (type === 'DC') {
      setTransientPulse(0);
    }
  };

  // Computed Real-Time Voltages, Currents and Powers
  const simResults = useMemo(() => {
    const V_p_effective = isSwitchClosed ? V_p_slider : 0;
    
    if (sourceType === 'DC') {
      // In steady state DC, output secondary voltage is exactly zero
      // Transient induced voltage depends on rate of change (simulated via transientPulse)
      const V_s = V_p_effective * (N_s / N_p) * transientPulse;
      const I_s = V_s / R_load;
      const P_out = V_s * I_s;
      
      // In DC steady state, primary coil resistance dominates, but let's assume
      // standard textbook ideal scenario where DC input current operates safely (e.g. 1 ohm primary coil resistance)
      // If switch is closed: V_p / R_p
      const R_primary_coil = 2.0; 
      const I_p = isSwitchClosed ? (V_p_effective / R_primary_coil) : 0;
      const P_in = V_p_effective * I_p;

      return {
        V_p: V_p_effective,
        V_s: Number(V_s.toFixed(2)),
        I_s: Number(I_s.toFixed(2)),
        I_p: Number(I_p.toFixed(2)),
        P_in: Number(P_in.toFixed(1)),
        P_out: Number(P_out.toFixed(1))
      };
    } else {
      // AC steady state calculations
      const turnsRatio = N_s / N_p;
      const V_s = V_p_effective * turnsRatio;
      const I_s = V_s / R_load;
      const P_out = V_s * I_s;
      const P_in = P_out / (efficiency / 100);
      const I_p = V_p_effective > 0 ? P_in / V_p_effective : 0;

      return {
        V_p: V_p_effective,
        V_s: Number(V_s.toFixed(2)),
        I_s: Number(I_s.toFixed(2)),
        I_p: Number(I_p.toFixed(2)),
        P_in: Number(P_in.toFixed(1)),
        P_out: Number(P_out.toFixed(1))
      };
    }
  }, [sourceType, isSwitchClosed, V_p_slider, N_p, N_s, R_load, efficiency, transientPulse]);

  // Handle Quiz selection
  const handleAnswerSelect = (qId, optionIdx) => {
    setSelectedAnswers(prev => ({ ...prev, [qId]: optionIdx }));
    setShowExplanation(prev => ({ ...prev, [qId]: true }));
  };

  const toggleHint = (qId) => {
    setShowHints(prev => ({ ...prev, [qId]: !prev[qId] }));
  };

  // Calculate consolidation checklist progress percentage
  const checklistProgress = Math.round(
    (checkedItems.filter(Boolean).length / checkedItems.length) * 100
  );

  const toggleChecklistItem = (index) => {
    const updated = [...checkedItems];
    updated[index] = !updated[index];
    setCheckedItems(updated);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300">
      
      {/* Premium Header Container */}
      <header className="bg-gradient-to-r from-indigo-700 via-violet-800 to-slate-900 text-white shadow-lg border-b border-indigo-500/20">
        <div className="max-w-7xl mx-auto px-4 py-6 md:py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 animate-pulse">
              <IconZap className="w-8 h-8 text-amber-300" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-amber-200">
                {activeText.title}
              </h1>
              <p className="text-xs md:text-sm text-indigo-200 font-medium">
                {activeText.subtitle}
              </p>
            </div>
          </div>
          <button
            onClick={() => setLang(lang === 'EN' ? 'ZH' : 'EN')}
            className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 rounded-xl transition duration-200 font-bold text-sm tracking-wide shadow-md"
          >
            <svg className="w-4 h-4 text-indigo-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2a2.5 2.5 0 002.5-2.5V10a2 2 0 00-2-2h-1.5a2 2 0 01-2-2V4.5A2.5 2.5 0 0011 2H9a2.5 2.5 0 00-2.5 2.5v1.435" />
            </svg>
            <span>{activeText.langToggle}</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 py-6 md:py-10">
        
        {/* Modern Tab Bar */}
        <div className="flex overflow-x-auto no-scrollbar bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm mb-8 gap-1">
          {[
            { id: 'theory', icon: <IconBook />, label: activeText.tabs.theory },
            { id: 'simulation', icon: <IconSimulate />, label: activeText.tabs.simulation },
            { id: 'misconceptions', icon: <IconAlert />, label: activeText.tabs.misconceptions },
            { id: 'exercise', icon: <IconQuiz />, label: activeText.tabs.exercise },
            { id: 'consolidation', icon: <IconList />, label: activeText.tabs.consolidation }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-xl transition duration-200 font-semibold whitespace-nowrap text-sm flex-1 justify-center ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* 1. THEORY TAB */}
        {activeTab === 'theory' && (
          <div className="space-y-8 animate-fade-in">
            {/* Brief Introduction */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm">
              <h3 className="text-xl md:text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">
                {activeText.theory.introTitle}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {activeText.theory.introDesc}
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {activeText.theory.parts.map((p, idx) => (
                  <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 hover:shadow-md transition">
                    <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                      {p.name}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Principle & Induction Process */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">
                    {activeText.theory.principleTitle}
                  </h3>
                  <ol className="space-y-4 text-slate-600 dark:text-slate-300 list-decimal pl-5">
                    {activeText.theory.steps.map((step, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {step}
                        {idx === 3 && (
                          <div className="mt-3 p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl inline-block border border-indigo-100 dark:border-indigo-900/50 font-serif">
                            <span className="font-bold">E = - N</span>
                            <Fraction num="ΔΦ" den="Δt" />
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Math & Formulas Section */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">
                    {activeText.theory.formulaTitle}
                  </h3>
                  
                  {/* Ideal Transformer Equation */}
                  <div className="mb-6 p-5 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 rounded-2xl">
                    <p className="text-sm font-bold text-emerald-800 dark:text-emerald-400 mb-3 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      {activeText.theory.idealTrans}
                    </p>
                    <div className="flex items-center justify-center space-x-1 p-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-900 shadow-sm max-w-sm mx-auto my-3">
                      <Fraction num="Vp" den="Vs" />
                      <span className="text-xl text-slate-400 font-light">=</span>
                      <Fraction num="Np" den="Ns" />
                      <span className="text-xl text-slate-400 font-light">=</span>
                      <Fraction num="Is" den="Ip" />
                    </div>
                  </div>

                  {/* Real Transformer Equation */}
                  <div className="p-5 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 rounded-2xl">
                    <p className="text-sm font-bold text-amber-800 dark:text-amber-400 mb-3 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      {activeText.theory.realTrans}
                    </p>
                    <div className="text-center p-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-900 shadow-sm max-w-sm mx-auto my-3 font-serif">
                      <span className="font-bold text-indigo-600 dark:text-indigo-400 text-lg">η = </span>
                      <Fraction num="Pout" den="Pin" />
                      <span className="mx-1">× 100% =</span>
                      <Fraction num="Vs × Is" den="Vp × Ip" />
                      <span className="mx-1">× 100%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Power Loss & Mitigation Chart */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm">
              <h3 className="text-xl md:text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">
                {activeText.theory.lossMitigation}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-sm">
                      <th className="pb-3 pr-4 font-semibold w-1/4">{activeText.theory.lossTable.cause}</th>
                      <th className="pb-3 px-4 font-semibold w-1/3">{activeText.theory.lossTable.mitigation}</th>
                      <th className="pb-3 pl-4 font-semibold w-5/12">{activeText.theory.lossTable.reason}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-sm">
                    {activeText.theory.losses.map((loss, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition">
                        <td className="py-4 pr-4 font-bold text-slate-800 dark:text-slate-100">{loss.cause}</td>
                        <td className="py-4 px-4 text-indigo-600 dark:text-indigo-400 font-semibold">{loss.mitigation}</td>
                        <td className="py-4 pl-4 text-slate-600 dark:text-slate-400 leading-relaxed">{loss.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* long distance transmission */}
            <div className="bg-indigo-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden border border-indigo-700">
              <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 opacity-10">
                <IconZap className="w-64 h-64 text-amber-300" />
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold text-amber-300 mb-4 relative z-10 flex items-center gap-2">
                <IconZap className="w-6 h-6 text-amber-300" />
                {activeText.theory.transmissionTitle}
              </h3>
              <p className="text-indigo-100 mb-6 leading-relaxed relative z-10 max-w-4xl text-sm md:text-base">
                {activeText.theory.transmissionText}
              </p>
              <div className="grid md:grid-cols-4 gap-4 relative z-10">
                {activeText.theory.transSteps.map((step, idx) => (
                  <div key={idx} className="bg-indigo-950/50 backdrop-blur-sm p-4 rounded-2xl border border-indigo-500/20 flex flex-col justify-between">
                    <div className="text-amber-300/30 font-black text-3xl mb-2">0{idx + 1}</div>
                    <p className="text-xs md:text-sm font-semibold text-slate-100 leading-relaxed">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. SIMULATION TAB */}
        {activeTab === 'simulation' && (
          <div className="grid lg:grid-cols-12 gap-8 animate-fade-in">
            
            {/* Left Controls - 4 Columns on lg */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <h3 className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
                  <IconSimulate />
                  {activeText.sim.controls}
                </h3>
              </div>

              {/* Source Type Toggle */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{activeText.sim.source}</label>
                <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl">
                  <button
                    onClick={() => handleSourceChange('AC')}
                    className={`py-2 text-xs md:text-sm font-bold rounded-lg transition ${
                      sourceType === 'AC'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    {activeText.sim.sourceAC}
                  </button>
                  <button
                    onClick={() => handleSourceChange('DC')}
                    className={`py-2 text-xs md:text-sm font-bold rounded-lg transition ${
                      sourceType === 'DC'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    {activeText.sim.sourceDC}
                  </button>
                </div>
              </div>

              {/* Switches or sliders */}
              <div className="space-y-4">
                
                {/* Switch for both, but particularly useful for transient induction in DC */}
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                    {activeText.sim.switchLabel}
                  </span>
                  <button
                    onClick={toggleSwitch}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                      isSwitchClosed
                        ? 'bg-emerald-500 text-white'
                        : 'bg-rose-500 text-white'
                    }`}
                  >
                    {isSwitchClosed ? activeText.sim.switchOn : activeText.sim.switchOff}
                  </button>
                </div>

                {/* Primary Voltage V_p Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-700 dark:text-slate-300">{activeText.sim.v_p}</span>
                    <span className="text-indigo-600 dark:text-indigo-400">{V_p_slider} V</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="24"
                    step="1"
                    value={V_p_slider}
                    onChange={(e) => setVP(Number(e.target.value))}
                    className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Primary Turn Count N_p Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-700 dark:text-slate-300">{activeText.sim.n_p}</span>
                    <span className="text-indigo-600 dark:text-indigo-400">{N_p}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="500"
                    step="10"
                    value={N_p}
                    onChange={(e) => setNP(Number(e.target.value))}
                    className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Secondary Turn Count N_s Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-700 dark:text-slate-300">{activeText.sim.n_s}</span>
                    <span className="text-indigo-600 dark:text-indigo-400">{N_s}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="500"
                    step="10"
                    value={N_s}
                    onChange={(e) => setNS(Number(e.target.value))}
                    className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Input Frequency Slider - Enabled only in AC */}
                <div className="space-y-1.5 opacity-100 transition duration-200">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-700 dark:text-slate-300">{activeText.sim.freq}</span>
                    <span className="text-indigo-600 dark:text-indigo-400">
                      {sourceType === 'AC' ? `${frequency} Hz` : "0 Hz (DC)"}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    disabled={sourceType === 'DC'}
                    value={sourceType === 'AC' ? frequency : 0}
                    onChange={(e) => setFrequency(Number(e.target.value))}
                    className={`w-full accent-indigo-600 h-1.5 rounded-lg cursor-pointer ${
                      sourceType === 'DC' ? 'opacity-40 cursor-not-allowed bg-slate-300 dark:bg-slate-700' : 'bg-slate-200 dark:bg-slate-800'
                    }`}
                  />
                </div>

                {/* Efficiency Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-700 dark:text-slate-300">{activeText.sim.efficiency}</span>
                    <span className="text-indigo-600 dark:text-indigo-400">{efficiency} %</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    step="5"
                    value={efficiency}
                    onChange={(e) => setEfficiency(Number(e.target.value))}
                    className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Load Resistance Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-700 dark:text-slate-300">{activeText.sim.r_load}</span>
                    <span className="text-indigo-600 dark:text-indigo-400">{R_load} Ω</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="5"
                    value={R_load}
                    onChange={(e) => setRLoad(Number(e.target.value))}
                    className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

              </div>
            </div>

            {/* Middle Simulation Canvas & Scope - 8 Columns on lg */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Live SVG Visual Interactive Schematic */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-center items-center overflow-hidden">
                <div className="w-full max-w-2xl relative">
                  
                  {/* Interactive Dynamic SVG Visual of Transformer */}
                  <svg viewBox="0 0 600 320" className="w-full h-auto drop-shadow-md">
                    {/* Grid Pattern Background */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(120, 120, 255, 0.05)" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" rx="16" />

                    {/* Circuit Lines on Left (Primary side) */}
                    <path d="M 50,160 L 150,160 M 50,220 L 150,220" stroke="#64748B" strokeWidth="3" />
                    {/* Primary Source representation */}
                    <circle cx="50" cy="190" r="18" fill="none" stroke="#64748B" strokeWidth="3" />
                    {sourceType === 'AC' ? (
                      // AC Sine Wave icon inside circle
                      <path d="M 40,190 Q 45,180 50,190 T 60,190" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
                    ) : (
                      // DC battery lines inside circle
                      <path d="M 44,190 L 56,190 M 50,184 L 50,196" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
                    )}

                    {/* Switch Visual */}
                    <path
                      d={isSwitchClosed ? "M 90,160 L 115,160" : "M 90,160 L 110,140"}
                      stroke={isSwitchClosed ? "#10B981" : "#EF4444"}
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <circle cx="90" cy="160" r="4" fill="#64748B" />
                    <circle cx="115" cy="160" r="4" fill="#64748B" />

                    {/* Circuit Lines on Right (Secondary side) */}
                    <path d="M 450,160 L 550,160 M 450,220 L 550,220" stroke="#64748B" strokeWidth="3" />
                    {/* Load Bulbs on Right */}
                    <g transform="translate(520, 190)">
                      {/* Bulb Base */}
                      <rect x="-10" y="8" width="20" height="10" fill="#94A3B8" rx="2" />
                      {/* Bulb Filament Glow Filter and Circle */}
                      <circle
                        cx="0"
                        cy="0"
                        r="18"
                        fill={simResults.V_s > 0 ? "rgba(251, 191, 36, " + Math.min(1, simResults.I_s * 0.4) + ")" : "none"}
                        stroke="#64748B"
                        strokeWidth="3"
                        className="transition duration-100"
                      />
                      {/* Inner Filament */}
                      <path d="M -6,4 L -2,-4 L 2,-4 L 6,4" fill="none" stroke="#64748B" strokeWidth="2" />
                    </g>

                    {/* 3D CORE & WINDING LAYERING FOR 3D EFFECT */}
                    
                    {/* Back Winding Loops (drawn first to sit behind core) */}
                    {/* Primary loops (left: 170 to 190) */}
                    {Array.from({ length: Math.min(15, Math.round(N_p / 30)) }).map((_, i, arr) => {
                      const spacing = 110 / (arr.length + 1);
                      const y = 90 + spacing * (i + 1);
                      return (
                        <path
                          key={`pri-back-${i}`}
                          d={`M 170,${y} C 150,${y - 4} 150,${y + 12} 170,${y + 8}`}
                          fill="none"
                          stroke="#B45309"
                          strokeWidth="3.5"
                          opacity="0.6"
                          strokeDasharray="2,2"
                        />
                      );
                    })}
                    {/* Secondary loops (right: 410 to 430) */}
                    {Array.from({ length: Math.min(15, Math.round(N_s / 30)) }).map((_, i, arr) => {
                      const spacing = 110 / (arr.length + 1);
                      const y = 90 + spacing * (i + 1);
                      return (
                        <path
                          key={`sec-back-${i}`}
                          d={`M 410,${y} C 390,${y - 4} 390,${y + 12} 410,${y + 8}`}
                          fill="none"
                          stroke="#047857"
                          strokeWidth="3.5"
                          opacity="0.6"
                          strokeDasharray="2,2"
                        />
                      );
                    })}

                    {/* Laminated Soft Iron Core Visual (Rectangular Loop) */}
                    {/* Nested rectangles representing laminated iron core sheets */}
                    <g opacity="0.95">
                      {/* Outer Bevel Frame */}
                      <path d="M 170,70 L 430,70 L 430,250 L 170,250 Z M 215,115 L 215,205 L 385,205 L 385,115 Z" fill="#475569" stroke="#334155" strokeWidth="2" fillRule="evenodd" />
                      {/* Inner laminated lines */}
                      <path d="M 175,75 L 425,75 L 425,245 L 175,245 Z M 220,120 L 220,200 L 380,200 L 380,120 Z" fill="none" stroke="#64748B" strokeWidth="1" fillRule="evenodd" />
                      <path d="M 180,80 L 420,80 L 420,240 L 180,240 Z M 225,125 L 225,195 L 375,195 L 375,125 Z" fill="none" stroke="#475569" strokeWidth="1" fillRule="evenodd" />
                      <path d="M 185,85 L 415,85 L 415,235 L 185,235 Z M 230,130 L 230,190 L 370,190 L 370,130 Z" fill="none" stroke="#334155" strokeWidth="1" fillRule="evenodd" />
                    </g>

                    {/* Animated Magnetic Flux Lines in Core */}
                    {/* Active alternating movement for AC, decay/static for DC */}
                    <g>
                      <path
                        d="M 192,92 L 408,92 L 408,228 L 192,228 Z"
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray="8,15"
                        // strokeDashoffset calculation depends on type & state
                        strokeDashoffset={
                          sourceType === 'AC' && isSwitchClosed
                            ? (time * frequency * 0.12) % 100
                            : sourceType === 'DC' && isSwitchClosed
                            ? transientPulse * 40
                            : 0
                        }
                        opacity={
                          sourceType === 'AC' && isSwitchClosed
                            ? Math.abs(Math.sin(time * 0.05)) * 0.8 + 0.2
                            : sourceType === 'DC' && Math.abs(transientPulse) > 0.01
                            ? Math.min(1, Math.abs(transientPulse))
                            : 0.15
                        }
                        className="transition-all duration-100"
                      />
                    </g>

                    {/* Front Winding Loops (drawn on top of core for proper 3D layering) */}
                    {/* Primary side loops */}
                    {Array.from({ length: Math.min(15, Math.round(N_p / 30)) }).map((_, i, arr) => {
                      const spacing = 110 / (arr.length + 1);
                      const y = 90 + spacing * (i + 1);
                      return (
                        <g key={`pri-front-${i}`}>
                          <path
                            d={`M 170,${y} C 215,${y + 4} 215,${y + 12} 170,${y + 8}`}
                            fill="none"
                            stroke="#F59E0B"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                          {/* Left Wire Ends linking to circuit */}
                          {i === 0 && <path d={`M 170,${y} L 150,160`} stroke="#64748B" strokeWidth="2.5" />}
                          {i === arr.length - 1 && <path d={`M 170,${y + 8} L 150,220`} stroke="#64748B" strokeWidth="2.5" />}
                        </g>
                      );
                    })}

                    {/* Secondary side loops */}
                    {Array.from({ length: Math.min(15, Math.round(N_s / 30)) }).map((_, i, arr) => {
                      const spacing = 110 / (arr.length + 1);
                      const y = 90 + spacing * (i + 1);
                      return (
                        <g key={`sec-front-${i}`}>
                          <path
                            d={`M 410,${y} C 455,${y + 4} 455,${y + 12} 410,${y + 8}`}
                            fill="none"
                            stroke="#10B981"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                          {/* Right Wire Ends linking to circuit */}
                          {i === 0 && <path d={`M 410,${y} L 450,160`} stroke="#64748B" strokeWidth="2.5" />}
                          {i === arr.length - 1 && <path d={`M 410,${y + 8} L 450,220`} stroke="#64748B" strokeWidth="2.5" />}
                        </g>
                      );
                    })}
                  </svg>

                  {/* Flux Arrows Overlay / Indicators */}
                  <div className="absolute top-2 left-2 text-xs font-black uppercase bg-slate-900/10 dark:bg-white/10 px-3 py-1 rounded-full text-slate-500 dark:text-slate-400">
                    {sourceType} Source (Ratio: {(N_p/N_s).toFixed(2)})
                  </div>
                </div>
              </div>

              {/* Multimeter Readings */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
                <h4 className="text-sm font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
                  {activeText.sim.meters}
                </h4>
                <div className="grid md:grid-cols-3 gap-4">
                  
                  {/* Primary & Secondary Voltages */}
                  <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-900 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-400">{activeText.sim.priVolt}</div>
                      <div className="text-xl md:text-2xl font-black text-amber-500">{simResults.V_p} V</div>
                    </div>
                    <div className="border-t border-slate-100 dark:border-slate-800/80 mt-2 pt-2">
                      <div className="text-xs font-bold text-slate-400">{activeText.sim.secVolt}</div>
                      <div className="text-xl md:text-2xl font-black text-emerald-500">{simResults.V_s} V</div>
                    </div>
                  </div>

                  {/* Primary & Secondary Currents */}
                  <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-900 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-400">{activeText.sim.priCurr}</div>
                      <div className="text-xl md:text-2xl font-black text-amber-500">{simResults.I_p} A</div>
                    </div>
                    <div className="border-t border-slate-100 dark:border-slate-800/80 mt-2 pt-2">
                      <div className="text-xs font-bold text-slate-400">{activeText.sim.secCurr}</div>
                      <div className="text-xl md:text-2xl font-black text-emerald-500">{simResults.I_s} A</div>
                    </div>
                  </div>

                  {/* Input & Output Power */}
                  <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-900 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-400">{activeText.sim.priPow}</div>
                      <div className="text-xl md:text-2xl font-black text-amber-500">{simResults.P_in} W</div>
                    </div>
                    <div className="border-t border-slate-100 dark:border-slate-800/80 mt-2 pt-2">
                      <div className="text-xs font-bold text-slate-400">{activeText.sim.secPow}</div>
                      <div className="text-xl md:text-2xl font-black text-emerald-500">{simResults.P_out} W</div>
                    </div>
                  </div>

                </div>

                {/* Pedagogical Warnings in DC mode */}
                {sourceType === 'DC' && (
                  <div className="mt-5 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-2xl text-slate-700 dark:text-slate-300 space-y-2">
                    <p className="text-xs md:text-sm leading-relaxed font-semibold">{activeText.sim.warningDC}</p>
                    <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{activeText.sim.clickDC}</p>
                  </div>
                )}
              </div>

              {/* Virtual Oscilloscope (CRO) Waveform */}
              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-sm">
                <h4 className="text-sm font-extrabold text-slate-400 uppercase tracking-wider mb-3">
                  {activeText.sim.scopeTitle}
                </h4>
                
                {/* SVG screen drawing live waveforms */}
                <div className="relative w-full h-44 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex items-center justify-center">
                  
                  {/* Scope screen grid paths */}
                  <svg viewBox="0 0 500 150" className="w-full h-full">
                    {/* horizontal line */}
                    <line x1="0" y1="75" x2="500" y2="75" stroke="#334155" strokeWidth="1.5" strokeDasharray="3,3" />
                    {/* vertical lines */}
                    {Array.from({ length: 9 }).map((_, i) => (
                      <line key={i} x1={(i + 1) * 50} y1="0" x2={(i + 1) * 50} y2="150" stroke="#1e293b" strokeWidth="1" />
                    ))}
                    {Array.from({ length: 3 }).map((_, i) => (
                      <line key={i} x1="0" y1={(i + 1) * 37.5} x2="500" y2={(i + 1) * 37.5} stroke="#1e293b" strokeWidth="1" />
                    ))}

                    {/* Waveform Drawing Logic */}
                    {sourceType === 'AC' ? (
                      // AC source continuous sinusoidal waveform
                      <>
                        {/* Primary Wave Path (Yellow) */}
                        <path
                          d={Array.from({ length: 500 }).map((_, x) => {
                            const val = isSwitchClosed ? Math.sin((x + time * 2) * (frequency * 0.0015)) * (V_p_slider * 1.5) : 0;
                            const y = 75 - val;
                            return `${x === 0 ? 'M' : 'L'} ${x} ${y}`;
                          }).join(' ')}
                          fill="none"
                          stroke="#EAB308"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        {/* Secondary Wave Path (Cyan) */}
                        <path
                          d={Array.from({ length: 500 }).map((_, x) => {
                            const val = isSwitchClosed ? Math.sin((x + time * 2) * (frequency * 0.0015)) * (simResults.V_s * 1.5) : 0;
                            const y = 75 - val;
                            return `${x === 0 ? 'M' : 'L'} ${x} ${y}`;
                          }).join(' ')}
                          fill="none"
                          stroke="#22D3EE"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </>
                    ) : (
                      // DC source flat waveform with Switch Transient spike drawing
                      <>
                        {/* Primary Flat DC Line (Yellow) */}
                        <path
                          d={`M 0,${75 - (isSwitchClosed ? V_p_slider * 1.5 : 0)} L 500,${75 - (isSwitchClosed ? V_p_slider * 1.5 : 0)}`}
                          fill="none"
                          stroke="#EAB308"
                          strokeWidth="2.5"
                        />
                        {/* Secondary Spike + Exponential Decay Waveform Visual Representation */}
                        {/* Calculated dynamically as transient decay */}
                        <path
                          d={Array.from({ length: 500 }).map((_, x) => {
                            // Secondary Voltage has transient spike in DC
                            // We position the spike around center of CRO for beautiful look
                            let spikeVal = 0;
                            if (x > 150) {
                              const dist = x - 150;
                              // Simulate spike and exponential decay
                              spikeVal = transientPulse * (N_s / N_p) * V_p_slider * 1.5 * Math.exp(-dist * 0.03);
                            }
                            const y = 75 - spikeVal;
                            return `${x === 0 ? 'M' : 'L'} ${x} ${y}`;
                          }).join(' ')}
                          fill="none"
                          stroke="#22D3EE"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </>
                    )}
                  </svg>
                </div>

                {/* Color Legend & Scale */}
                <div className="flex items-center justify-between mt-3 text-xs font-semibold text-slate-400">
                  <div className="flex space-x-4">
                    <span className="flex items-center space-x-1.5">
                      <span className="w-3 h-1 bg-yellow-500 rounded-full"></span>
                      <span>{activeText.sim.scopePri}</span>
                    </span>
                    <span className="flex items-center space-x-1.5">
                      <span className="w-3 h-1 bg-cyan-400 rounded-full"></span>
                      <span>{activeText.sim.scopeSec}</span>
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 3. MISCONCEPTIONS TAB */}
        {activeTab === 'misconceptions' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid md:grid-cols-2 gap-6">
              {activeText.miscon.map((m, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Common Myth Column */}
                    <div className="p-4 bg-rose-50/70 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-2xl flex items-start space-x-3">
                      <div className="p-2 bg-rose-500 text-white rounded-xl mt-0.5 shadow-sm">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-rose-800 dark:text-rose-400 text-sm md:text-base">
                          {lang === 'EN' ? "Common Student Myth" : "學生的常犯誤解"}
                        </h4>
                        <p className="text-xs md:text-sm font-semibold text-rose-900/80 dark:text-rose-300 mt-1 leading-relaxed">
                          {m.myth}
                        </p>
                      </div>
                    </div>

                    {/* Reality Column */}
                    <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 rounded-2xl flex items-start space-x-3">
                      <div className="p-2 bg-emerald-500 text-white rounded-xl mt-0.5 shadow-sm">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-emerald-800 dark:text-emerald-400 text-sm md:text-base">
                          {lang === 'EN' ? "Scientific Physics Reality" : "正確物理科學常識"}
                        </h4>
                        <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                          {m.reality}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. EXERCISE TAB */}
        {activeTab === 'exercise' && (
          <div className="grid lg:grid-cols-12 gap-8 animate-fade-in">
            
            {/* Left side: Formula Helper */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm sticky top-6">
                <h3 className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400 mb-4 flex items-center gap-2">
                  <IconBook />
                  {lang === 'EN' ? 'Revision Guide' : '公式複習手冊'}
                </h3>
                <div className="space-y-4 text-xs md:text-sm">
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-900">
                    <span className="font-bold text-slate-400 uppercase tracking-wider block mb-1">Turns & Voltage Relationship</span>
                    <span className="font-semibold block font-serif">Vp/Vs = Np/Ns</span>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-900">
                    <span className="font-bold text-slate-400 uppercase tracking-wider block mb-1">Ideal Power Conservation</span>
                    <span className="font-semibold block font-serif">Vp * Ip = Vs * Is</span>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-900">
                    <span className="font-bold text-slate-400 uppercase tracking-wider block mb-1">Transformer Efficiency</span>
                    <span className="font-semibold block font-serif">η = (Vs * Is) / (Vp * Ip) * 100%</span>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-900">
                    <span className="font-bold text-slate-400 uppercase tracking-wider block mb-1">Transmission Power loss</span>
                    <span className="font-semibold block font-serif">Ploss = I² * Rcable</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Questions - 8 Columns */}
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm">
                <h3 className="text-xl md:text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">
                  {activeText.exercise.title}
                </h3>
                
                <div className="space-y-10">
                  {activeText.exercise.questions.map((q, idx) => {
                    const isAnswered = selectedAnswers[q.id] !== undefined;
                    const isCorrect = selectedAnswers[q.id] === q.ansIdx;

                    return (
                      <div key={q.id} className="border-b border-slate-100 dark:border-slate-800/60 pb-8 last:border-b-0 last:pb-0">
                        <div className="flex items-start space-x-3">
                          <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs mt-1 shrink-0">
                            {idx + 1}
                          </span>
                          <p className="font-bold text-slate-800 dark:text-slate-100 text-sm md:text-base leading-relaxed">
                            {q.q}
                          </p>
                        </div>

                        {/* Multiple Choice Options Grid */}
                        <div className="grid md:grid-cols-2 gap-3 mt-4 ml-9">
                          {q.options.map((opt, optIdx) => {
                            const isThisSelected = selectedAnswers[q.id] === optIdx;
                            const isThisCorrectOpt = q.ansIdx === optIdx;
                            let optionStyles = "bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 border-slate-100 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800";

                            if (isThisSelected) {
                              if (isCorrect) {
                                optionStyles = "bg-emerald-500 text-white border-emerald-500 shadow-md";
                              } else {
                                optionStyles = "bg-rose-500 text-white border-rose-500 shadow-md";
                              }
                            } else if (isAnswered && isThisCorrectOpt) {
                              optionStyles = "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800/80 font-bold";
                            }

                            return (
                              <button
                                key={optIdx}
                                disabled={isAnswered}
                                onClick={() => handleAnswerSelect(q.id, optIdx)}
                                className={`w-full text-left px-5 py-3.5 text-xs md:text-sm rounded-2xl border transition duration-150 flex justify-between items-center ${optionStyles}`}
                              >
                                <span>{opt}</span>
                                {isThisSelected && (
                                  <span>{isCorrect ? "✓" : "✗"}</span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Expandable Hint and Solutions Block */}
                        <div className="ml-9 mt-4 flex flex-col gap-3">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => toggleHint(q.id)}
                              className="px-4 py-1.5 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition flex items-center gap-1"
                            >
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              {activeText.exercise.hintBtn}
                            </button>
                          </div>

                          {/* Render Hint Content */}
                          {showHints[q.id] && (
                            <div className="p-4 bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 rounded-2xl text-xs md:text-sm leading-relaxed text-indigo-700 dark:text-indigo-300">
                              💡 <strong>{lang === 'EN' ? 'Hint:' : '提示：'}</strong> {q.hint}
                            </div>
                          )}

                          {/* Render Detailed DSE Marking Scheme Solutions */}
                          {showExplanation[q.id] && (
                            <div className={`p-5 rounded-2xl border text-xs md:text-sm space-y-2 leading-relaxed ${
                              isCorrect 
                                ? "bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-300"
                                : "bg-rose-50/40 dark:bg-rose-950/20 border-rose-100 dark:border-rose-900/30 text-slate-700 dark:text-slate-300"
                            }`}>
                              <p className="font-extrabold flex items-center gap-1.5">
                                <span className={`w-1.5 h-1.5 rounded-full ${isCorrect ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                                {isCorrect ? activeText.exercise.correct : activeText.exercise.incorrect}
                              </p>
                              <p className="font-semibold text-slate-500 dark:text-slate-400 block pt-1 uppercase tracking-wider text-xs">
                                {activeText.exercise.explanation}
                              </p>
                              <p className="whitespace-pre-line font-medium text-slate-600 dark:text-slate-300">
                                {q.explain}
                              </p>
                            </div>
                          )}
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>
            </div>

          </div>
        )}

        {/* 5. CONSOLIDATION TAB */}
        {activeTab === 'consolidation' && (
          <div className="space-y-8 animate-fade-in">
            
            {/* Step-Up vs Step-Down Comparative Table */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm">
              <h3 className="text-xl md:text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">
                {activeText.consolidation.tableTitle}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-sm">
                      <th className="pb-3 pr-4 font-semibold w-1/3">{activeText.consolidation.colParam}</th>
                      <th className="pb-3 px-4 font-semibold w-1/3 text-amber-600 dark:text-amber-400">{activeText.consolidation.colUp}</th>
                      <th className="pb-3 pl-4 font-semibold w-1/3 text-emerald-600 dark:text-emerald-400">{activeText.consolidation.colDown}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs md:text-sm">
                    {activeText.consolidation.rows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition">
                        <td className="py-4 pr-4 font-bold text-slate-800 dark:text-slate-100">{row.param}</td>
                        <td className="py-4 px-4 text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">{row.up}</td>
                        <td className="py-4 pl-4 text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">{row.down}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Interactive Revision Checklist */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    {activeText.consolidation.checklistTitle}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                    {activeText.consolidation.checklistDesc}
                  </p>
                </div>

                {/* Progress Circle or Bar */}
                <div className="shrink-0 flex items-center space-x-3 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 p-4 rounded-2xl">
                  <div className="text-right">
                    <span className="text-xs text-slate-400 uppercase tracking-wider block font-bold">{activeText.consolidation.progress}</span>
                    <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">{checklistProgress}%</span>
                  </div>
                  <div className="w-16 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${checklistProgress}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Checklist Items list */}
              <div className="space-y-3">
                {activeText.consolidation.items.map((item, idx) => (
                  <label
                    key={idx}
                    className={`flex items-start space-x-4 p-4 rounded-2xl border cursor-pointer select-none transition duration-150 ${
                      checkedItems[idx]
                        ? "bg-emerald-50/40 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-900/50 text-slate-700 dark:text-slate-200"
                        : "bg-slate-50 dark:bg-slate-800/20 border-slate-100 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checkedItems[idx]}
                      onChange={() => toggleChecklistItem(idx)}
                      className="w-4.5 h-4.5 rounded text-indigo-600 accent-indigo-600 mt-0.5 shrink-0"
                    />
                    <span className="text-xs md:text-sm font-semibold leading-relaxed">
                      {item}
                    </span>
                  </label>
                ))}
              </div>

            </div>

          </div>
        )}

      </main>

      <footer className="border-t border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950 text-slate-400 py-6 text-center text-xs font-semibold">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 HKDSE Physics Academy & Educational Web Creators. Created for Electromagnetism Mastery.</p>
        </div>
      </footer>
      
    </div>
  );
}