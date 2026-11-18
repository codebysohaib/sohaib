'use client';

import { useState } from 'react';

const menuOptions = [
  { name: 'Network Tools', icon: '🌐', cmd: 'cbs ip', output: '✔ Public IP: 104.28.21.10\n✔ Country: United States\n✔ ISP: Cloudflare, Inc.\n✔ Latency: 18ms (ICMP Reachable)' },
  { name: 'Developer Tools', icon: '🛠', cmd: 'cbs jwt <token>', output: '✔ Header: {"alg": "HS256", "typ": "JWT"}\n✔ Payload: {"sub": "dev_10928", "role": "admin"}\n✔ Token Status: Valid (Decoded 100% locally)' },
  { name: 'Generators', icon: '⚡', cmd: 'cbs password --length 24', output: '✔ Generated Secret: K9#mP$2vL@8xQ!4wN&7zB*0e\n✔ Generated UUID v7: 018e3a4f-5b6c-7d8e-9f0a-1b2c3d4e5f6a' },
  { name: 'File Tools', icon: '📁', cmd: 'cbs organizer --path ./downloads', output: '✔ Organized 42 files into /images, /documents, /archives\n✔ Dry-Run Preview: 0 errors encountered' },
  { name: 'System Tools', icon: '💻', cmd: 'cbs system', output: '✔ OS: macOS Sonoma 14.5 (arm64)\n✔ CPU: Apple M2 Max (12 Cores)\n✔ RAM: [████████░░] 16.4GB / 32.0GB (51%)\n✔ Uptime: 4 days 12 hrs' },
  { name: 'Web Tools', icon: '🌍', cmd: 'cbs dns google.com', output: '✔ A Record: 142.250.190.46\n✔ AAAA Record: 2607:f8b0:4004:835::200e\n✔ MX Record: smtp.google.com (Priority 10)' },
  { name: 'Exit', icon: '👋', cmd: 'cbs exit', output: 'Goodbye! Thank you for using CBS DevTools.' },
];

export default function InteractiveTerminal() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeOption = menuOptions[selectedIndex];

  return (
    <div className="terminal cli-demo-terminal">
      <div className="terminal-bar">
        <div className="dot dot-red"></div>
        <div className="dot dot-yellow"></div>
        <div className="dot dot-green"></div>
        <span className="terminal-title">CBS DevTools CLI — Interactive Demo</span>
      </div>
      
      <div className="terminal-body cli-demo-body">
        <div className="cli-brand">
          <span className="t-cyan">CBS DevTools</span> <span className="t-comment">v1.2.0</span>
        </div>
        <div className="cli-sub">Select a utility category to test:</div>

        <div className="cli-grid-layout">
          <div className="cli-menu">
            {menuOptions.map((opt, i) => {
              const isSelected = i === selectedIndex;
              return (
                <div
                  key={opt.name}
                  className={`cli-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedIndex(i)}
                >
                  <span className="cli-pointer">{isSelected ? '❯' : ' '}</span>
                  <span className="cli-icon">{opt.icon}</span>
                  <span className={isSelected ? 't-cmd-active' : 't-menu-text'}>
                    {opt.name}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="cli-preview-box">
            <div className="cli-preview-header">
              <span className="t-comment">$ Command Execution</span>
            </div>
            <div className="cli-prompt-line">
              <span className="t-prompt">$ </span>
              <span className="t-cmd">{activeOption.cmd}</span>
            </div>
            <pre className="cli-output-text">
              {activeOption.output}
            </pre>
          </div>
        </div>

        <div className="cli-hint">
          <i className="fas fa-mouse-pointer hint-icon"></i>
          <span className="t-comment">Click any category above to simulate live CLI execution</span>
        </div>
      </div>
    </div>
  );
}
