const styles = {
  error: 'bg-danger-50 text-danger-600 border-danger-600/20',
  success: 'bg-success-50 text-success-600 border-success-600/20',
};

export default function Banner({ type = 'error', children }) {
  if (!children) return null;
  return (
    <div className={`rounded-lg border px-4 py-3 text-sm mb-4 ${styles[type]}`}>
      {children}
    </div>
  );
}
