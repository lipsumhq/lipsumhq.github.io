import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import duoPlanOpenDark from "@/assets/nudge/screens/duo-plan-open-dark.png";
import duoPlanOpenLight from "@/assets/nudge/screens/duo-plan-open-light.png";
import homeDark from "@/assets/nudge/screens/home-dark.png";
import homeLight from "@/assets/nudge/screens/home-light.png";
import liveLock from "@/assets/nudge/screens/live-lock.png";
import planDark from "@/assets/nudge/screens/plan-dark.png";
import planLight from "@/assets/nudge/screens/plan-light.png";
import tabletHomeDark from "@/assets/nudge/screens/tablet-home-dark.png";
import tabletHomeLight from "@/assets/nudge/screens/tablet-home-light.png";
import wgHome from "@/assets/nudge/screens/wg-home.png";

/**
 * Light and dark versions of a screen, switched in pure CSS so the right
 * picture shows without JavaScript and lazy loading fetches only one.
 */
function Screen({
  light,
  dark,
  alt,
  className,
}: {
  light: StaticImageData;
  dark?: StaticImageData;
  alt: string;
  className: string;
}) {
  if (!dark) {
    return <Image src={light} alt={alt} className={className} />;
  }
  return (
    <>
      <Image src={light} alt={alt} className={`${className} nudge-img-light`} />
      <Image src={dark} alt={alt} className={`${className} nudge-img-dark`} />
    </>
  );
}

const cardStyle = (ground: string, ink: string) =>
  ({ "--g": ground, "--i": ink }) as CSSProperties;

export function NudgeCards() {
  return (
    <section className="nudge-cards" aria-label="What it does">
      <article className="nudge-card nudge-wide" style={cardStyle("#2b41c2", "#fff")}>
        <div className="nudge-words">
          <h2>Ask for anything you’d do in steps</h2>
          <p>
            A workout, a packing list, four weeks of Spanish, a savings goal.
            Claude, ChatGPT and other assistants send it straight to your phone.
          </p>
        </div>
        <div className="nudge-ask">
          <p className="nudge-say">
            Plan my leg day. I’ve got about 50 minutes and a barbell.
          </p>
          <Screen
            light={homeLight}
            dark={homeDark}
            alt="Home, with a cover for each plan"
            className="nudge-phone"
          />
          <Screen
            light={planLight}
            dark={planDark}
            alt="The leg day plan, open"
            className="nudge-phone nudge-two"
          />
        </div>
      </article>

      <article className="nudge-card nudge-hang" style={cardStyle("#f6bd4d", "#17161f")}>
        <div className="nudge-words">
          <h2>Keep going with your hands full</h2>
          <p>
            Start a session and the step, the timer and Next stay on your Lock
            Screen and in the Dynamic Island.
          </p>
        </div>
        <div className="nudge-crop">
          <Screen
            light={liveLock}
            alt="A running session on the Lock Screen"
            className="nudge-phone"
          />
        </div>
      </article>

      <article className="nudge-card" style={cardStyle("#bfe5d3", "#17161f")}>
        <div className="nudge-words">
          <h2>See what’s next without opening it</h2>
          <p>
            Widgets show the cover, what’s left and the next three things. Tick
            them right there.
          </p>
        </div>
        <div className="nudge-crop nudge-top">
          <Screen
            light={wgHome}
            alt="Nudge widgets on the Home Screen"
            className="nudge-phone"
          />
        </div>
      </article>

      <article className="nudge-card nudge-wide" style={cardStyle("#a9d6f5", "#17161f")}>
        <div className="nudge-words">
          <h2>Your list on the left, the plan on the right</h2>
          <p>
            On tablets and unfolded phones. Stand a foldable up like a tent and
            the timer fills the screen.
          </p>
        </div>
        <div className="nudge-big">
          <Screen
            light={tabletHomeLight}
            dark={tabletHomeDark}
            alt="Nudge on an Android tablet"
            className="nudge-pad"
          />
          <Screen
            light={duoPlanOpenLight}
            dark={duoPlanOpenDark}
            alt="Nudge on an unfolded iPhone Duo"
            className="nudge-duo"
          />
        </div>
      </article>

      <article className="nudge-card nudge-half" style={cardStyle("#ee6d52", "#17161f")}>
        <h2>It works offline</h2>
        <p>
          Tick, log and time anything without a connection. It catches up later.
        </p>
      </article>

      <article className="nudge-card nudge-half" style={cardStyle("#231a2c", "#fff")}>
        <h2>Your assistant sees how it went</h2>
        <p>
          Ask for a change and it starts from what you really did. Only
          assistants you allow can see your plans.
        </p>
      </article>
    </section>
  );
}
