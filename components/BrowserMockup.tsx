interface BrowserMockupProps {
  url?: string;
  className?: string;
  children?: React.ReactNode;
  variant?: 'default' | 'pos';
}

export default function BrowserMockup({
  url = 'codebysohaib.dev',
  className = '',
  children,
  variant = 'default',
}: BrowserMockupProps) {
  return (
    <div className={`browser-mockup ${className}`.trim()} aria-hidden="true">
      <div className="browser-topbar">
        <div className="mockup-dots">
          <span className="dot-red" />
          <span className="dot-yellow" />
          <span className="dot-green" />
        </div>
        <div className="browser-url-pill">{url}</div>
      </div>

      <div className="browser-body">
        {children ? (
          children
        ) : variant === 'pos' ? (
          <div className="pos-skeleton">
            <div className="pos-grid-left">
              <div className="pos-tile pos-tile-accent" />
              <div className="pos-tile" />
              <div className="pos-tile" />
              <div className="pos-tile" />
              <div className="pos-tile pos-tile-peach" />
              <div className="pos-tile" />
            </div>
            <div className="pos-sidebar">
              <div className="skel-line skel-accent" style={{ width: '70%' }} />
              <div className="skel-line" style={{ width: '90%' }} />
              <div className="skel-line" style={{ width: '60%' }} />
              <div className="pos-total-bar" />
            </div>
          </div>
        ) : (
          <>
            <div className="skel-gradient-block" />
            <div className="skel-lines">
              <div className="skel-line skel-accent" style={{ width: '58%' }} />
              <div className="skel-line" style={{ width: '85%' }} />
              <div className="skel-line" style={{ width: '72%' }} />
            </div>
            <div className="skel-tiles">
              <div className="skel-tile" />
              <div className="skel-tile" />
              <div className="skel-tile" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
