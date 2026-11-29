interface CodeCardMockupProps {
  filename?: string;
  className?: string;
}

export default function CodeCardMockup({
  filename = 'developer.js',
  className = '',
}: CodeCardMockupProps) {
  return (
    <div className={`code-card-mockup ${className}`.trim()} aria-hidden="true">
      <div className="browser-topbar">
        <div className="mockup-dots">
          <span className="dot-red" />
          <span className="dot-yellow" />
          <span className="dot-green" />
        </div>
        <div className="code-card-title">{filename}</div>
      </div>
      <pre className="code-card-body">
        <code>
          <span className="cc-kw">const</span> <span className="cc-id">developer</span> = {'{\n'}
          {'  '}<span className="cc-key">name</span>: <span className="cc-str">&ldquo;Sohaib&rdquo;</span>,{'\n'}
          {'  '}<span className="cc-key">role</span>: <span className="cc-str">&ldquo;Web &amp; Android&rdquo;</span>,{'\n'}
          {'  '}<span className="cc-key">stack</span>: [<span className="cc-str">&ldquo;Next.js&rdquo;</span>, <span className="cc-str">&ldquo;Kotlin&rdquo;</span>],{'\n'}
          {'  '}<span className="cc-key">available</span>: <span className="cc-ok">true</span>{'\n'}
          {'}'};
        </code>
      </pre>
    </div>
  );
}
