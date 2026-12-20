// variant: "s" (soft), "a" (accent), "ok" (success). size: "sm".
export default function Button({ variant, size, className, children, ...rest }) {
  const classes = ['btn', variant, size, className].filter(Boolean).join(' ');
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
