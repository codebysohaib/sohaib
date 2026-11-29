interface TagChipProps {
  children: React.ReactNode;
  accent?: 'violet' | 'peach' | 'default';
  className?: string;
}

export default function TagChip({
  children,
  accent = 'default',
  className = '',
}: TagChipProps) {
  return (
    <span className={`tag-chip tag-chip--${accent} ${className}`.trim()}>
      {children}
    </span>
  );
}
