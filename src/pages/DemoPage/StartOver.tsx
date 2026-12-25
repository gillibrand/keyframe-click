import { useDemo } from "./useDemo";

/** Resets to a basic timeline. This is saved like a demo, but isn't something to show off. */
export function StartOver() {
  const { openDemo, confirmDialog } = useDemo("NewTimeline", {
    confirmLabel: "Start over?",
    okLabel: "Replace timeline",
    action: "Starting over",
    doneNote: "Started a new timeline",
  });

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 text-black">
      <p>Want a blank slate?</p>
      <button className="button is-secondary" onClick={openDemo}>
        Start over
      </button>
      {confirmDialog}
    </div>
  );
}
