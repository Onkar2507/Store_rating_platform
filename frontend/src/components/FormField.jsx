export default function FormField({
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  as = 'input',
  ...rest
}) {
  const Component = as;
  return (
    <label className="block mb-4">
      <span className="block text-sm font-medium text-ink-700 mb-1.5">{label}</span>
      <Component
        type={as === 'input' ? type : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-lg border px-3.5 py-2.5 text-ink-900 placeholder:text-ink-500/60
          outline-none transition-colors
          ${error ? 'border-danger-600 bg-danger-50' : 'border-ink-300 bg-white focus:border-ink-700'}`}
        {...rest}
      />
      {error && <span className="block text-sm text-danger-600 mt-1.5">{error}</span>}
    </label>
  );
}
