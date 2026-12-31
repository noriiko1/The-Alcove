import { PullQuote } from "../components/PullQuote";
import { SpecSidebar } from "../components/SpecSidebar";
import { Spread } from "../components/Spread";
import { site } from "../content/site";
import styles from "./layouts.module.css";
import { Decision, Intro, Kicker, type LayoutProps, LeadArt, MoreShots, NextUp, Problem, Result, Stack, Title } from "./parts";

/** The cover story. Two sides squaring off: blood against black, then a quote straight across the fold. */
export function Versus({ feature }: LayoutProps) {
  return (
    <>
      <Spread
        page={feature.page}
        tones={["blood", "black"]}
        left={
          <div className={styles.corner}>
            <Kicker feature={feature} />
            <Title feature={feature} finish="plain" />
            <Intro feature={feature} />
          </div>
        }
        right={
          <Stack>
            <LeadArt feature={feature} empty="shallow" />
            <Problem feature={feature} />
          </Stack>
        }
      />
      <Spread
        page={feature.page + 2}
        tones={["ice", "ice"]}
        banner={{
          tone: "cobalt",
          content: (
            <div className={styles.shout}>
              <PullQuote quote={feature.pullQuote} by={site.owner} />
            </div>
          ),
        }}
        left={
          <Stack>
            <Decision feature={feature} />
            <MoreShots feature={feature} half="first" />
          </Stack>
        }
        right={
          <Stack>
            <Result feature={feature} />
            <MoreShots feature={feature} half="second" />
            <SpecSidebar specs={feature.specs} />
            <NextUp feature={feature} />
          </Stack>
        }
      />
    </>
  );
}
