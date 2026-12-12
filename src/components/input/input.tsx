import { forwardRef } from "react";
import { InputProps } from "../types";
import "./input.css";

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", value, name, rtl = false, ...props }, ref) => {
    const Container = label ? "label" : "div";
    return (
      <Container
        className={`wd-input-container ${
          rtl ? "wd-input-rtl" : ""
        } ${className}`}
      >
        {label && <span className="wd-input-label">{label}</span>}
        <input
          ref={ref}
          readOnly
          className={`wd-input-field ${error ? "wd-input-error" : ""}`}
          type="text"
          value={value}
          dir={rtl ? "rtl" : "ltr"}
          name={name || 'date'}
          aria-invalid={error ? true : undefined}
          aria-description={error}
          {...props}
        />
        {error && <span className="wd-input-error-message">{error}</span>}
      </Container>
    );
  }
);

Input.displayName = "Input";

export default Input;
