import { useHelp } from "@app/useHelp";
import { useRouter } from "@router/useRouter";
import { PropsWithChildren } from "react";
import CreatedBy from "./CreatedBy.mdx";

interface StepProps extends PropsWithChildren {
  number: number;
  title: string;
}

/** A numbered instruction. No shadow or hover style, so it doesn't look clickable like a demo card. */
function Step({ number, title, children }: StepProps) {
  return (
    <li className="border-neo flex gap-3 rounded-2xl bg-white p-4">
      <span
        className="bg-neo-blue border-neo grid size-8 flex-none place-items-center rounded-full leading-none font-bold text-white"
        aria-hidden="true"
      >
        {number}
      </span>
      <div className="space-y-1">
        <h3 className="text-lg leading-8 font-bold text-black">{title}</h3>
        <p className="j-prose text-pretty">{children}</p>
      </div>
    </li>
  );
}

function Tip({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <div>
      <dt className="font-bold text-black">{title}</dt>
      <dd className="text-pretty">{children}</dd>
    </div>
  );
}

export function AboutPage() {
  const { gotoTimeline } = useRouter();
  const { openHelp } = useHelp();

  /** Use the router for a clean URL, but let the browser handle things like opening a new tab. */
  function handleTimelineClick(e: React.MouseEvent) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    gotoTimeline();
  }

  return (
    <main className="flex grow flex-col">
      <div className="mx-auto flex w-full max-w-4xl grow flex-col px-4">
        <div className="tile flex grow flex-col gap-10 py-8 sm:px-10">
          <section className="space-y-4 text-center text-black">
            <h2 className="text-3xl font-bold text-balance sm:text-4xl">
              Draw CSS animations as curves
            </h2>
            <p className="text-lg text-balance">
              Place points on a timeline, shape the motion, and copy the keyframes.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <a href="#/" className="link-button" onClick={handleTimelineClick}>
                Open the timeline
              </a>
              <a href="#/demos" className="link-button is-secondary">
                See the demos
              </a>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-black">Getting started</h2>
            {/* Safari needs the role since it ignores lists without bullets */}
            <ol className="grid gap-4 sm:grid-cols-2" role="list">
              <Step number={1} title="Pick a property">
                Add a CSS property above the timeline, or change the current one in the sidebar.
              </Step>
              <Step number={2} title="Shape the curve">
                Add and drag points to change the property&rsquo;s value over time.
              </Step>
              <Step number={3} title="Smooth it out">
                Change a selected point&rsquo;s style to <b>Round</b> for smooth curves.
              </Step>
              <Step number={4} title="Copy the keyframes">
                Copy the animation as CSS <code>@keyframes</code> or a JavaScript keyframes array.
              </Step>
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-black">Tips</h2>
            <dl className="border-neo space-y-4 rounded-2xl bg-white p-4">
              <Tip title="More keyframes">
                Use this slider to add keyframes to rounded curves for smoother animations.
              </Tip>
              <Tip title="Flip values">
                Check this when working with <b>Translate Y</b> so that &ldquo;up&rdquo; in your
                timeline is &ldquo;up&rdquo; in your animation.
              </Tip>
              <Tip title="Keyboard shortcuts">
                Press <kbd>?</kbd> at any time, or{" "}
                <button
                  className="text-neo-blue focus-visible:focus-outline cursor-pointer rounded-sm font-bold underline decoration-2 underline-offset-2"
                  onClick={openHelp}
                >
                  show keyboard shortcuts
                </button>{" "}
                now.
              </Tip>
            </dl>
          </section>

          <footer className="j-prose mt-auto text-center text-black">
            <CreatedBy />
          </footer>
        </div>
      </div>
    </main>
  );
}
