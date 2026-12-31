import { PullQuote } from "../components/PullQuote";
import { SpecSidebar } from "../components/SpecSidebar";
import { Spread } from "../components/Spread";
import { site } from "../content/site";
import styles from "./layouts.module.css";
import { Decision, Intro, Kicker, type LayoutProps, LeadArt, MoreShots, NextUp, Problem, Result, Stack, Title } from "./parts";

/** One wide picture and a one-line title, both running over the fold. */
export function Panorama({ feature }: LayoutProps) {
  return (
    <>
      <Spread
        page={feature.page}
        tones={["ice", "ice"]}
        banner={{
          tone: "metal",
          content: (
            <div className={styles.vista}>
              <header>
                <Kicker feature={feature} />
                <Title feature={feature} finish="chrome" oneLine />
              </header>
              <LeadArt feature={feature} empty="shallow" />
              <Intro feature={feature} />
            </div>
          ),
        }}
        left={
          <Stack>
            <Problem feature={feature} />
          </Stack>
        }
        right={
          <Stack>
            <Decision feature={feature} />
          </Stack>
        }
      />
      <Spread
        page={feature.page + 2}
        tones={["black", "ice"]}
        left={
          <Stack>
            <PullQuote quote={feature.pullQuote} by={site.owner} />
            <MoreShots feature={feature} />
          </Stack>
        }
        right={
          <Stack>
            <Result feature={feature} />
            <SpecSidebar specs={feature.specs} />
            <NextUp feature={feature} />
          </Stack>
        }
      />
    </>
  );
}
