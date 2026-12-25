export function NudgeConnect() {
  return (
    <section className="nudge-how" aria-labelledby="connect-title">
      <h2 id="connect-title">Connect your assistant</h2>
      <ol>
        <li>
          <span className="nudge-n" aria-hidden="true">
            1
          </span>
          <h3>Copy Nudge’s address</h3>
          <p>In Nudge, tap + on Home and pick your assistant.</p>
        </li>
        <li>
          <span className="nudge-n" aria-hidden="true">
            2
          </span>
          <h3>Add it as a connector</h3>
          <p>
            Paste the address in your assistant’s settings, sign in and tap
            Allow.
          </p>
        </li>
        <li>
          <span className="nudge-n" aria-hidden="true">
            3
          </span>
          <h3>Ask for a plan</h3>
          <p>
            Say what you want to do. The plan shows up on Home in a moment.
          </p>
        </li>
      </ol>
    </section>
  );
}
