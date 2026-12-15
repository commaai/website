<script>
  import { FOUR_TRADE_IN_CREDIT } from '$lib/constants/prices.js';
  import wordmark from '$lib/images/banner/op-1-0.svg?raw';
</script>

<div class="banner">
  <a href="https://blog.comma.ai/openpilot1.0/" class="announce">
    <span class="wm" aria-label="openpilot 1.0">{@html wordmark}</span>
    <strong>is here.</strong>
  </a>
  <a href="/shop/comma-four" class="upgrade">
    Trade in your old device for <b>${FOUR_TRADE_IN_CREDIT}</b> off a comma four <u>Upgrade ⟶</u>
  </a>
</div>

<style>
  .banner {
    position: relative;
    z-index: 4;
    padding: 1rem;
    text-align: center;
    font-size: 1.25rem;
    line-height: 1.4;
    background-color: black;
  }

  /* On the desktop home page, float over the top of the full-viewport hero (like the nav) instead of pushing it below the fold.
     Not on mobile: the portrait hero isn't viewport-locked, and the taller wrapped banner would cover the comma four in the video. */
  @media screen and (min-width: 769px) {
    :global(body:has(.hero-image)) .banner {
      left: 0;
      position: absolute;
      right: 0;
      top: 66px;
    }
  }

  a {
    color: white;
    text-decoration: none;
  }

  .announce {
    margin-right: 0.5em;
  }

  /* nick's wordmark svg, its baseline is at 194/245 of its height */
  .wm {
    display: inline-block;
    height: 1.55em;
    line-height: 0;
    margin-right: 0.15em;
    vertical-align: calc(-1.55em * 51 / 245 - 0.05em);
  }

  .wm :global(svg) {
    display: block;
    height: 100%;
    width: auto;
  }

  b {
    color: var(--color-accent);
  }

  u {
    font-weight: 700;
    margin-left: 0.35em;
    text-underline-offset: 0.15em;
    white-space: nowrap;
  }

  .upgrade:hover u,
  .upgrade:focus-visible u {
    text-decoration-thickness: 2px;
  }

  @media screen and (max-width: 768px) {
    .banner {
      font-size: 1rem;
    }
  }
</style>
