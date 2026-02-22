import { useMemo, useState } from 'react';

type CopyFieldProps = {
  label: string;
  value: string;
  copyLabel: string;
  copiedLabel: string;
  href?: string;
};

export default function CopyField({ label, value, copyLabel, copiedLabel, href }: CopyFieldProps) {
  const [copied, setCopied] = useState(false);

  const displayValue = useMemo(() => {
    if (!href) {
      return value;
    }
    return href.replace(/^mailto:/, '').replace(/^tel:/, '');
  }, [href, value]);

  const onCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="copy-line">
      <strong>{label}:</strong>
      {href ? (
        <a href={href} rel="noreferrer">{displayValue}</a>
      ) : (
        <span>{displayValue}</span>
      )}
      <button className="copy-button" type="button" onClick={onCopy}>
        {copied ? copiedLabel : copyLabel}
      </button>
    </div>
  );
}
