import { Label } from "@/components/ui/label";

// Multi-line sibling of TextField: label + textarea + hint/error, aria wired once.
// `id` is also used as the textarea's name unless `name` is passed.
const TextareaField = ({
  id,
  label,
  error,
  hint,
  rows = 4,
  className = "",
  ...textareaProps
}) => {
  const describedBy = error
    ? `${id}-error`
    : hint
      ? `${id}-hint`
      : undefined;

  return (
    <div>
      <Label htmlFor={id}>{label}</Label>

      <textarea
        id={id}
        name={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`mt-2 w-full resize-y rounded-lg border border-input bg-transparent px-2.5 py-2 text-base outline-none transition-colors duration-150 placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-destructive md:text-sm ${className}`}
        {...textareaProps}
      />

      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted-foreground">
            {hint}
          </p>
        )
      )}
    </div>
  );
};

export default TextareaField;