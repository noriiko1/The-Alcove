import { PullQuote } from "../components/PullQuote";
import { SpecSidebar } from "../components/SpecSidebar";
import { Spread } from "../components/Spread";
import { site } from "../content/site";
import { isTodo } from "../content/types";
import styles from "./layouts.module.css";
import { Decision, Intro, Kicker, type LayoutProps, LeadArt, MoreShots, NextUp, Problem, Result, Stack, Title } from "./parts";

/** Art alone on a black page, facing the words. */
export function Portrait({ feature }: LayoutProps) {
  const hasMore = !isTodo(feature.screenshots) && feature.screenshots.length > 1;
  return (
    <>
      <Spread
        page={feature.page}
        tones={["black", "ice"]}
        left={
          <>
            <Kicker feature={feature} />
            <div className={styles.plinth}>
              <LeadArt feature={feature} empty="deep" />
            </div>
          </>
        }
        right={
          <Stack>
            <header className={styles.head}>
              <Title feature={feature} finish="chrome" />
              <Intro feature={feature} />
            </header>
            <Problem feature={feature} />
          </Stack>
        }
      />
      <Spread
        page={feature.page + 2}
        tones={["ice", "cobalt"]}
        left={
          <Stack>
            <Decision feature={feature} />
            <Result feature={feature} />
          </Stack>
        }
        right={
          <Stack pinned={!hasMore}>
            <PullQuote quote={feature.pullQuote} by={site.owner} />
            <MoreShots feature={feature} />
            <SpecSidebar specs={feature.specs} />
            <NextUp feature={feature} />
          </Stack>
        }
      />
    </>
  );
}
