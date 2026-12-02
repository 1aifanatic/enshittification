<script lang="ts">
  import Crumbs from '#lib/components/Crumbs.svelte';
  import Seo from '#lib/components/Seo.svelte';
  import Tag from '#lib/components/Tag.svelte';
  import {
    categories,
    levelKeys,
    levelOf,
    levels,
    severityKeys,
    type Category,
    type Level
  } from '#lib/data/types.ts';
  import { relatedApps, site, suggestionUrl } from '#lib/site.ts';

  const kinds = Object.keys(categories) as Category[];
  const gradesIn = (level: Level) =>
    severityKeys.filter((severity) => levelOf(severity) === level).join(' or ');
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' }
  ];
</script>

<Seo
  title="How the index is made and sourced"
  description="What counts as a change, where the sources come from, how every claim gets checked against an archived copy, and how to tell us we got it wrong."
  path="/about"
  {crumbs}
/>

<header class="page-head">
  <Crumbs {crumbs} />
  <h1>About the index</h1>
  <p>
    A dated, sourced list of the decisions that made big tech services worse for the people using
    them. Not a ranking, not a rant, just the receipts.
  </p>
</header>

<section class="prose">
  <p>
    "Enshittification" is Cory Doctorow's word for the way platforms go off: good to their users
    first, then good to their business customers at the users' expense, then good only to
    themselves. Everyone's watched it happen. This is the paper trail, one change at a time, so the
    next time someone asks when YouTube started blocking ad blockers, the answer comes with a date
    and a link.
  </p>

  <h2>What goes in</h2>
  <p>
    A decision by the company that made the service worse for its users: one of
    {Object.values(categories).join(', ').toLowerCase()}. Climbdowns and ended tests stay in, shown
    without colour, because they still happened. Changes for the better don't, unless they undo one
    of ours.
  </p>

  <h2>Reading the signs</h2>
  <p>
    A sign's picture says what kind of change it was, and its colour says how bad. Each change is
    graded from 1 to 5, and the colour shows which band its grade falls in.
  </p>
  <ul class="signs">
    {#each kinds as category (category)}
      <li><Tag {category} link /></li>
    {/each}
  </ul>
  <dl class="levels">
    {#each levelKeys as level (level)}
      <div>
        <dt>
          <span class="swatch" data-level={level}></span>{levels[level].name}
        </dt>
        <dd>{levels[level].means}, graded {gradesIn(level)}.</dd>
      </div>
    {/each}
  </dl>

  <h2>How an entry is made</h2>
  <ul>
    <li>Every entry is written from the source itself, never from memory or a search summary.</li>
    <li>
      The company's own post, help page or filing comes first. Decent press fills in when there
      isn't one. A forum post, a "best of" list or another tracker is never the source of a fact.
    </li>
    <li>
      Each source carries a quote copied from the page and a copy saved in the
      <a href="https://web.archive.org" rel="external">Wayback Machine</a>, so it can't quietly
      change underneath us.
    </li>
    <li>
      Every number in an entry has to turn up in one of its sources, and every price rise has to
      start from the price before it. Both are checked by a script on every change and again every
      four weeks.
    </li>
    <li>
      Titles say what happened in plain words. The opinions live on this page, not in the entries.
    </li>
  </ul>

  <h2>What it isn't</h2>
  <p>
    It isn't a score. Each change gets a grade, but no service gets a total to quote.
    <a href="/the-wall">The wall</a> does put the worst at the top, with each grade worth double the
    one below: one 5, like a gadget switched off for good, outweighs fifteen price rises. Reversals
    and tests don't count. The <a href="/prices">price league</a> ranks plans by numbers nobody here made
    up.
  </p>

  <h2>Who's behind it</h2>
  <p>
    It's an open project on <a href={site.repo} rel="external">GitHub</a>, kept up by a small team
    and anyone who fancies helping. No ads, no affiliate links, no tracking beyond a cookie-free
    visitor count. It'd be a bit rich otherwise.
  </p>

  <h2>Something missing or wrong?</h2>
  <p>
    <a href={suggestionUrl} rel="external">Suggest a change to add</a>, or see
    <a href="/corrections">how corrections work</a>.
  </p>
</section>

<section class="related" aria-labelledby="related">
  <h2 id="related">Other projects, not enshittified (yet)</h2>
  <ul>
    {#each relatedApps as app (app.slug)}
      <li>
        <a href={app.url} rel="external">
          <img
            src="https://portfolio.peng.ly/logos/{app.slug}.svg"
            alt=""
            width="32"
            height="32"
            loading="lazy"
          />
          <b>{app.name}</b>
          <span>{app.about}</span>
        </a>
      </li>
    {/each}
  </ul>
</section>

<style>
  .related {
    display: grid;
    gap: var(--space-4);
    margin-top: var(--space-7);

    & h2 {
      font-size: var(--text-lg);
    }

    & ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
      gap: var(--space-4);
      padding: 0;
      list-style: none;
    }

    & a {
      display: grid;
      grid-template-columns: auto 1fr;
      align-content: start;
      gap: var(--space-1) var(--space-3);
      height: 100%;
      padding: var(--space-4);
      border: var(--medium) solid var(--edge);
      background: var(--paper);
      text-decoration: none;

      &:hover b {
        text-decoration: underline 2px;
      }
    }

    & img {
      grid-row: span 2;
    }

    & b {
      font-family: var(--font-sign);
      font-size: var(--text-md);
      line-height: 1.1;
    }

    & span {
      font-size: var(--text-sm);
      color: var(--ink-soft);
    }
  }

  .signs {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2) var(--space-5);
    padding: 0;
    list-style: none;
  }

  .levels {
    display: grid;
    gap: var(--space-2);

    & div {
      display: grid;
      grid-template-columns: 7rem 1fr;
      gap: var(--space-3);
    }

    & dt {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      font-weight: 700;
    }
  }
</style>
