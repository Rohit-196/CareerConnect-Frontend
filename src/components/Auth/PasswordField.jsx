import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import TextField from "./TextField";

// TextField with a show/hide toggle. Takes the same props as TextField.
const PasswordField = (props) => {
  const [show, setShow] = useState(false);

  return (
    <TextField
      {...props}
      type={show ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setShow((prev) => !prev)}
          aria-label={show ? "Hide password" : "Show password"}
          aria-pressed={show}
          className="absolute right-0 top-0 grid size-11 place-items-center text-muted-foreground transition-colors duration-150 hover:text-foreground"
        >
          {show ? (
            <EyeOff className="size-5" aria-hidden="true" />
          ) : (
            <Eye className="size-5" aria-hidden="true" />
          )}
        </button>
      }
    />
  );
};

export default PasswordField;