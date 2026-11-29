import { codeToHtml } from 'shiki';
import CodeCopyButton from './CodeCopyButton';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export default async function CodeBlock({
  code,
  language = 'bash',
  filename,
}: CodeBlockProps) {
  let highlightedHtml = '';
  try {
    highlightedHtml = await codeToHtml(code, {
      lang: language,
      theme: 'catppuccin-mocha',
    });
  } catch {
    highlightedHtml = '';
  }

  return (
    <div className="prose-codeblock">
      <div className="prose-codeblock-bar">
        <div className="prose-codeblock-left">
          <div className="mockup-dots" aria-hidden="true">
            <span className="dot-red" />
            <span className="dot-yellow" />
            <span className="dot-green" />
          </div>
          {filename && <span className="prose-codeblock-file">{filename}</span>}
        </div>
        <div className="prose-codeblock-right">
          <span className="prose-codeblock-lang">{language}</span>
          <CodeCopyButton code={code} />
        </div>
      </div>

      {highlightedHtml ? (
        <div
          className="prose-codeblock-shiki"
          dangerouslySetInnerHTML={{ __html: highlightedHtml }}
        />
      ) : (
        <pre className="prose-codeblock-fallback">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}
