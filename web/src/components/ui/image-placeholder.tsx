type ImagePlaceholderProps = {
  label: string;
  className?: string;
};

export function ImagePlaceholder({ label, className = "" }: ImagePlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center px-4 text-center text-xs font-medium text-gray-400 ${className}`}
    >
      {label}
    </div>
  );
}
