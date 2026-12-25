import { DemoTile } from "./DemoTile";
import { StartOver } from "./StartOver";

export function DemoPage() {
  return (
    <main>
      <div className="mx-auto w-full max-w-[1100px] space-y-10 px-4 pt-4 pb-8">
        {/* Fits as many columns as there is room for, up to 3 at the max width */}
        {/* Practical demos first, then the playful ones */}
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-6">
          <DemoTile name="Bounce in" demoName="Bounce">
            Drop down and bounce to a stop.
          </DemoTile>

          <DemoTile name="Nope" demoName="Nope">
            Shake off a wrong answer.
          </DemoTile>

          <DemoTile name="Success message" demoName="CourseClear">
            Show a brief status message, then slide it away.
          </DemoTile>

          <DemoTile name="Ring ring" demoName="RingRing">
            Wiggle for attention, pause, then repeat.
          </DemoTile>

          <DemoTile name="Heartbeat" demoName="Heartbeat">
            Lub-dub. Lub-dub.
          </DemoTile>

          <DemoTile name="Floating in space" demoName="Floating">
            Slowly bob up and down in place.
          </DemoTile>

          <DemoTile name="Black hole" demoName="BlackHole">
            Spin and shrink a deleted element into oblivion.
          </DemoTile>

          <DemoTile name="Home run" demoName="HomeRun">
            Smash an element into the distance.
          </DemoTile>

          <DemoTile name="Blast off" demoName="BlastOff">
            Crouch, rumble, and launch off the screen.
          </DemoTile>
        </ul>

        <StartOver />
      </div>
    </main>
  );
}
