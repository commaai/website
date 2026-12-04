<div class="banner">
  <div class="wrapper">
    <a href="/shop/chestnut" class="headline type-large">
      <strong>Big GPU, big models.</strong>
      <span>Meet chestnut ⟶</span>
    </a>
  </div>
</div>

<style>
  .banner {
    color: black;
    position: relative;
    z-index: 4;
    background-color: var(--color-card-background-hover);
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

  .wrapper {
    padding: 1rem 0;
    margin-left: auto;
    margin-right: auto;
    width: 85%;
    max-width: 90rem;
    text-align: center;

    display: flex;
    flex-direction: column;
    grid-row-gap: 0.5rem;
  }

  .headline {
    color: black;
    margin: 0 0.5rem;
    text-decoration: none;
  }

  .headline span {
    color: black;
    margin-left: 0.35em;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 0.15em;
    white-space: nowrap;
  }

  .headline:hover span,
  .headline:focus-visible span {
    text-decoration-thickness: 2px;
  }
</style>
