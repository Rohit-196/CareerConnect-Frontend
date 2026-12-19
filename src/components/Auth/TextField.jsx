import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Label + input + hint/error, with the aria wiring done once.
// `id` is also used as the input's name unless `name` is passed.
const TextField = ({
  id,
  label,
  error,
  hint,
  trailing,
  className = "",
  ...inputProps
}) => {
  const describedBy = error
    ? `${id}-error`
    : hint
      ? `${id}-hint`
      : undefined;

  return (
    <div>
      <Label htmlFor={id}>{label}</Label>

      <div className="relative mt-2">
        <Input
          id={id}
          name={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`h-11 ${trailing ? "pr-11" : ""} ${className}`}
          {...inputProps}
        />
        {trailing}
      </div>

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

export default TextField;