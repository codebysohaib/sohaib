interface PhoneMockupProps {
  className?: string;
  children?: React.ReactNode;
}

export default function PhoneMockup({ className = '', children }: PhoneMockupProps) {
  return (
    <div className={`phone-mockup ${className}`.trim()} aria-hidden="true">
      <div className="phone-notch" />
      <div className="phone-body">
        {children ? (
          children
        ) : (
          <>
            <div className="phone-header-row">
              <div className="phone-avatar" />
              <div className="phone-header-lines">
                <div className="skel-line skel-accent" style={{ width: '68%' }} />
                <div className="skel-line" style={{ width: '44%' }} />
              </div>
            </div>
            <div className="phone-gradient-block" />
            <div className="skel-lines">
              <div className="skel-line" style={{ width: '90%' }} />
              <div className="skel-line" style={{ width: '65%' }} />
            </div>
            <div className="phone-tiles">
              <div className="skel-tile" />
              <div className="skel-tile" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
