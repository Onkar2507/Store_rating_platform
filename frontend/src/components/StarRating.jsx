// interactive=true -> clickable, used for submitting/modifying a rating
// interactive=false -> read-only display of a numeric rating (may be null)
export default function StarRating({ value, onChange, interactive = false, size = 'md' }) {
  const stars = [1, 2, 3, 4, 5];
  const sizeClass = size === 'sm' ? 'text-base' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-0.5" role={interactive ? 'radiogroup' : undefined}>
      {stars.map((star) => {
        const filled = value != null && star <= Math.round(value);
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange?.(star)}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
            className={`${sizeClass} leading-none ${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}
              ${filled ? 'text-amber-500' : 'text-ink-300'}`}
          >
            ★
          </button>
        );
      })}
      {value == null && !interactive && (
        <span className="text-sm text-ink-500 ml-1">No ratings yet</span>
      )}
    </div>
  );
}
