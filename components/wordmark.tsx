/*
 * "Lip" in ExtraLight, "sum" in Medium, -3% tracking. The weight on "sum"
 * (Latin for "I am") is the meaning of the name, so the split never changes.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={["tracking-[-0.03em] leading-none", className]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="font-extralight">Lip</span>
      <span className="font-medium">sum</span>
    </span>
  );
}
