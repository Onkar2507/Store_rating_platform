const variants = {
  primary: 'bg-ink-900 text-white hover:bg-ink-950',
  secondary: 'bg-white text-ink-900 border border-ink-300 hover:bg-ink-100',
  danger: 'bg-danger-600 text-white hover:bg-red-700',
};

export default function Button({
  children,
  variant = 'primary',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-medium
        transition-colors disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${className}`}
      {...rest}
    >
      {loading ? 'Please wait…' : children}
    </button>
  );
}
