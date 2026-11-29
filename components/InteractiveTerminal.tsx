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
    <div className="cli-demo-terminal">
      <div className="prose-codeblock-bar">
        <div className="prose-codeblock-left">
          <div className="mockup-dots" aria-hidden="true">
            <span className="dot-red" />
            <span className="dot-yellow" />
            <span className="dot-green" />
          </div>
          <span className="prose-codeblock-file">CBS DevTools CLI — Interactive Demo</span>
        </div>
        <span className="prose-codeblock-lang">interactive</span>
      </div>

      <div className="cli-demo-body">
        <div className="cli-brand">
          <span className="cli-brand-accent">CBS DevTools</span>{' '}
          <span className="cli-brand-ver">v1.2.0</span>
        </div>
        <div className="cli-sub">Select a utility category to test:</div>

        <div className="cli-grid-layout">
          <div className="cli-menu" role="tablist" aria-label="CLI categories">
            {menuOptions.map((opt, i) => {
              const isSelected = i === selectedIndex;
              return (
                <button
                  key={opt.name}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`cli-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedIndex(i)}
                >
                  <span className="cli-pointer" aria-hidden="true">
                    {isSelected ? '❯' : ' '}
                  </span>
                  <span className="cli-icon" aria-hidden="true">{opt.icon}</span>
                  <span className={isSelected ? 'cli-label-active' : 'cli-label'}>
                    {opt.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="cli-preview-box" role="tabpanel">
            <div className="cli-preview-header">
              <span>$ Command Execution</span>
            </div>
            <div className="cli-prompt-line">
              <span className="cli-prompt-sigil">$ </span>
              <span className="cli-prompt-cmd">{activeOption.cmd}</span>
            </div>
            <pre className="cli-output-text">{activeOption.output}</pre>
          </div>
        </div>

        <div className="cli-hint">
          <span>Click any category above to simulate live CLI execution</span>
        </div>
      </div>
    </div>
  );
}
