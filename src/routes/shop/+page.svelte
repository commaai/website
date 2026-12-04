<script>
  import Seo from "$lib/components/Seo.svelte";
  import LinkButton from "$lib/components/LinkButton.svelte";
  import Grid from "$lib/components/Grid.svelte";
  import ProductCard from "$lib/components/ProductCard.svelte";
  import Accordion from "$lib/components/Accordion.svelte";
  import Button from "$lib/components/Button.svelte";
  import Badge from "$lib/components/Badge.svelte";
  import ShopPayInstallments from "$lib/components/ShopPayInstallments.svelte";
  import { goto } from "$app/navigation";
  import FourImage from "$lib/images/products/comma-four/four_screen_on.png";
  import ChestnutImage from "$lib/images/products/chestnut/bnut_34.png";

  import RecordingsIcon from "$lib/icons/features/recordings.svg?raw";
  import CalendarIcon from "$lib/icons/features/calendar.svg?raw";
  import CarIcon from "$lib/icons/features/car.svg?raw";
  import BusinessIcon from "$lib/icons/features/business.svg?raw";
  import ContactIcon from "$lib/icons/features/contact.svg?raw";
  import ImmediateIcon from "$lib/icons/features/immediate.svg?raw";
  import AdaptiveCruiseIcon from "$lib/icons/features/adaptive-cruise.svg?raw";
  import LaneCenteringIcon from "$lib/icons/features/lane-centering.svg?raw";
  import CableIcon from "$lib/icons/features/cable.svg?raw";
  import ProcessorIcon from "$lib/icons/features/processor.svg?raw";

  import { FOUR_PRICE, FOUR_TRADE_IN_CREDIT, NO_HARNESS_DISCOUNT, FOUR_SALE, FOUR_STRIKETHROUGH_PRICE } from '$lib/constants/prices.js';
  import { vehicleCountText } from '$lib/constants/vehicles.js';

  import { addToCart } from "../../store";
  import { products as productsData } from '$lib/data/products.js';
  import { resolveImages } from '$lib/utils/images.js';

  const componentOrder = [
    'car-harness', 'replacement-mounts', 'red-panda', 'harness-connector',
    'harness-box', 'obd-c-cable', 'comma-power', 'comma-prime-sim',
    'panda-jungle', 'comma-ai-hoodie', 'comma-ai-beanie',
    'comma-ai-t-shirt', 'comma-power-extender', 'comma-device-screen',
  ];

  $: accessoryProducts = componentOrder
    .map(name => {
      const product = productsData[name];
      if (!product || product.category !== 'accessories') return null;
      return {
        ...product,
        images: resolveImages(product.images)
      };
    })
    .filter(Boolean);
</script>

<Seo
  title="comma shop: comma four, chestnut, car harnesses and more"
  description="Shop comma four, chestnut, car harnesses, and accessories, or hire the openpilot team to port your car. Try comma four with a 30-day money-back trial."
/>

<section class="dark" id="devices">
  <div class="container">
    <h1 class="sr-only">comma shop</h1>
    <article>
      <div class="product-display gradient-bg">
        <Grid columns={2} alignItems="center" size="large">
          <div class="product-content">
            <Badge style="accent">NEW DEVICE!</Badge>
            <hgroup>
              <h2 class="type-h2" translate="no">comma four</h2>
              <span class="type-lead">
                {#if FOUR_STRIKETHROUGH_PRICE}
                  <span class="strikethrough-price">${FOUR_STRIKETHROUGH_PRICE}</span>
                {/if}
                <span class:sale-price={FOUR_SALE} class:type-strong={FOUR_SALE}>${FOUR_PRICE}</span>
              </span>
              <span class="muted">or ${FOUR_PRICE - FOUR_TRADE_IN_CREDIT - NO_HARNESS_DISCOUNT} after trade-in of any <span translate="no">comma</span> device</span>
              <div class="muted installments">
                <ShopPayInstallments split inline amount={FOUR_PRICE} onCheckout={() => goto("/shop/comma-four")} />
              </div>
            </hgroup>
            <LinkButton href="/shop/comma-four" style="secondary" fullWidth>
              Buy now
            </LinkButton>
            <p class="type-large">
              Works with {vehicleCountText} cars from 27 brands.
              <a class="highlight muted" href="/vehicles">Is your car compatible?</a>
            </p>
          </div>
          <div class="mobile-first">
            <img src={FourImage} fetchpriority="high" alt="comma four device" />
          </div>
        </Grid>
      </div>
      <div class="traits light">
        <Grid columns={3} alignItems="stretch" columnGap="0" rowGap="0">
          <div class="trait">
            <div>{@html CarIcon}</div>
            <hgroup>
              <h2 class="type-caps type-small">Works with {vehicleCountText} cars</h2>
              <div>
                Compatible with {vehicleCountText} vehicles.
                <a class="highlight" href="/vehicles">Check compatibility</a>.
              </div>
            </hgroup>
          </div>
          <div class="trait">
            <div>{@html RecordingsIcon}</div>
            <hgroup>
              <h2 class="type-caps type-small">Easy to plug in</h2>
              <div>
                Check out our step-by-step guide. Get set up in your car in 15 minutes.
              </div>
            </hgroup>
          </div>
          <div class="trait">
            <div>{@html CalendarIcon}</div>
            <hgroup>
              <h2 class="type-caps type-small">30-day money-back trial</h2>
              <div>
                See for yourself why Consumer Reports rated us as the
                <a class="highlight" href="https://data.consumerreports.org/wp-content/uploads/2020/11/consumer-reports-active-driving-assistance-systems-november-16-2020.pdf" target="_blank">top ADAS system</a>.
              </div>
            </hgroup>
          </div>
        </Grid>
      </div>
    </article>

    <article class="chestnut-card">
      <div class="product-display">
        <Grid columns={2} alignItems="center" size="large">
          <div class="product-content">
            <Badge style="accent">NEW!</Badge>
            <hgroup>
              <h2 class="type-h2" translate="no">chestnut</h2>
              <span class="type-lead">from $249</span>
              <span class="muted">run <span translate="no">openpilot</span>’s biggest models in your car</span>
            </hgroup>
            <LinkButton href="/shop/chestnut" style="secondary" fullWidth>
              Buy now
            </LinkButton>
            <p class="type-large muted">
              <span translate="no">chestnut</span> turns USB into PCIe, so you can connect a full desktop
              GPU to a <a class="highlight muted" href="/shop/comma-four" translate="no">comma four</a>
              or your computer.
            </p>
          </div>
          <div class="chestnut-image mobile-first">
            <img src={ChestnutImage} loading="lazy" alt="chestnut GPU interface" />
          </div>
        </Grid>
      </div>
      <div class="traits light">
        <Grid columns={3} alignItems="stretch" columnGap="0" rowGap="0">
          <div class="trait">
            <div>{@html CarIcon}</div>
            <hgroup>
              <h2 class="type-caps type-small">Ready to drive</h2>
              <div>
                Comes with everything you need to add desktop-class GPU compute
                to your <span translate="no">comma four</span>.
              </div>
            </hgroup>
          </div>
          <div class="trait">
            <div>{@html ProcessorIcon}</div>
            <hgroup>
              <h2 class="type-caps type-small">Bring your own GPU</h2>
              <div>
                Use tiny <span translate="no">chestnut</span> with your own GPU and power supply.
              </div>
            </hgroup>
          </div>
          <div class="trait">
            <div>{@html CableIcon}</div>
            <hgroup>
              <h2 class="type-caps type-small">Any computer, any USB</h2>
              <div>
                With <a class="highlight" href="https://github.com/tinygrad/tinygrad">tinygrad</a>,
                use your GPU over USB4, USB3, or USB2 on Linux or macOS.
              </div>
            </hgroup>
          </div>
        </Grid>
      </div>
    </article>
  </div>
</section>

<section class="light" id="accessories">
  <div class="container">
    <hr />
    <h2 class="type-h1">Accessories</h2>
    <div class="products-list">
      <Grid columns={3} alignItems="stretch">
        {#each accessoryProducts as product}
          <ProductCard {product} />
        {/each}
      </Grid>
    </div>
  </div>
</section>

<section class="light" id="services">
  <div class="container">
    <hr />
    <h2 class="type-h1">Services</h2>
    <div class="service-item">
      <Accordion style="dark">
        <div class="service-label" slot="label">
          <hgroup>
            <h2 class="type-h3">Custom car ports</h2>
            <p class="type-large">
              Hire the <span translate="no">openpilot</span> team to add support for additional car brands
              and models.
            </p>
            <span class="type-large type-strong">See pricing</span>
          </hgroup>
        </div>
        <div class="service-details" slot="content">
          <Grid columns={2}>
            <div>
              <h3>Overview</h3>
              <p>
                <span translate="no">comma openpilot</span> is an open source driver-assistance system.
                Currently, <span translate="no">openpilot</span> performs the functions of Adaptive Cruise
                Control (ACC) and Automated Lane Centering (ALC) and Lane Change
                Assist for <a class="highlight" href="/vehicles" tabindex="0">compatible vehicles</a>.
                It performs similarly to Tesla Autopilot and GM Super Cruise.
                <span translate="no">openpilot</span> can steer, accelerate, and brake automatically for other vehicles within its lane.
              </p>
              <p>
                Hire the <span translate="no">comma openpilot</span> team to add dedicated support for a new
                make or model vehicle that has electronically controllable gas,
                brake, and steering. We will work until the port is upstreamed,
                or on a branch for non production cars.<br />
              </p>
              <p>
                A car must be provided to <span translate="no">comma</span> prior to beginning the project.
                The porting fee includes an installed working <span translate="no">comma four</span> when the
                car is returned and open sourcing of the required interface
                hardware.<br />
              </p>
              <p>
                This service is intended for pre/non production vehicles. For
                production vehicles on the market today, we will likely do the
                port much cheaper, perhaps as cheap as the cost of the car.
              </p>
              <strong>Included</strong>
              <ul>
                <li>Fully working port for <span translate="no">openpilot</span></li>
                <li><span translate="no">comma four</span> installed in returned car</li>
                <li>Completed in 12 weeks</li>
              </ul>
              <strong>Pricing</strong>
              <ul>
                <li>$50,000 Down Payment (immediate)</li>
                <li>$500,000 Total (due at start of project)</li>
              </ul>
              <hr />
              <span class="price type-strong">$50,000.00</span>
              <Button
                style="accent"
                on:click={() => {
                  addToCart("gid://shopify/ProductVariant/31864934662207");
                }}
              >
                Add to cart
              </Button>
            </div>
            <div>
              <div class="side-by-side">
                {@html AdaptiveCruiseIcon}
                <hgroup>
                  <h4>Adaptive Cruise</h4>
                  <p>
                    Adjusts speed to maintain a safe distance from vehicles
                    ahead.
                  </p>
                </hgroup>
              </div>
              <hr />
              <div class="side-by-side">
                {@html LaneCenteringIcon}
                <hgroup>
                  <h4>Auto Lane Centering</h4>
                  <p>
                    Steers and brakes to continually center the vehicle in its
                    lane.
                  </p>
                </hgroup>
              </div>
              <hr />
              <div class="side-by-side">
                {@html ImmediateIcon}
                <hgroup>
                  <h4>Completed in 12 Weeks</h4>
                  <p>Get the fully working port for <span translate="no">openpilot</span> upstreamed.</p>
                </hgroup>
              </div>
            </div>
          </Grid>
        </div>
      </Accordion>
    </div>
  </div>
</section>

<style>
  section {
    background-color: unset;
  }

  #devices {
    padding-bottom: 0;

    & article {
      border: 1px solid #000;

      &:first-of-type {
        margin-bottom: 4rem;
      }
    }

    & .gradient-bg {
      background: linear-gradient(135deg, #111 50%, #023807);
    }

    & .chestnut-card {
      overflow: hidden;

      & .product-display {
        background: linear-gradient(135deg, #111 50%, #023807);
      }

      & .chestnut-image {
        overflow: hidden;

        & img {
          display: block;
          width: 100%;
          aspect-ratio: 4 / 3;
          object-fit: contain;
          transform: scale(1.15);
        }
      }
    }

    & .product-display {
      padding: 6rem;
      background-color: black;

      & hgroup {
        margin-bottom: 2rem;

        & > span {
          display: block;

          & .strikethrough-price {
            display: block;
            text-decoration: line-through;
          }

          & .sale-price {
            color: var(--color-sale-red);
          }

          &.muted {
            margin-top: 0.25rem;
          }
        }

        & .installments {
          --installments-rest-font-size: var(--text-base); /* type deviation: D3, ShopPay's size API into its shadow root */
          margin-top: 0.25rem;
        }

      }

      & p {
        color: white;
      }

      & .muted {
        color: white;
        opacity: 0.75;
      }
    }

    & .traits {
      align-items: stretch;

      & .trait {
        display: flex;
        align-content: flex-start;
        padding: 1.5rem;

        & svg {
          margin-right: 1rem;
        }

        & h2 {
          margin-bottom: 0.5rem;
        }

        border-right: 1px solid #000;

        &:last-of-type {
          border-right: none;
        }
      }
    }

    @media only screen and (max-width: 1160px) {
      & .product-display {
        padding: 2rem;
        text-align: center;

        & .product-content {
          display: flex;
          flex-direction: column;
          align-items: center;

          & > a {
            width: 100%;
            box-sizing: border-box;
          }
        }
      }

      & .trait {
        flex-wrap: wrap;

        & svg {
          margin-right: 0;
          margin-bottom: 1rem;
        }
      }
    }

    @media only screen and (max-width: 768px) {
      & .trait {
        flex-wrap: nowrap;

        border-right: none !important;
        border-bottom: 1px solid #000;
      }

      & .trait:last-of-type {
        border-bottom: none;
      }
    }
  }

  section .container > hr {
    margin-top: 0rem;
    margin-bottom: 2rem;

    & + h2 {
      margin-bottom: 3rem;
    }
  }

  .products-list {
    margin: 2rem 0;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  .service-item {
    margin-bottom: 3rem;

    & .service-label {
      color: white;
      background-color: black;
      padding: 2rem;

      & hgroup {
        & * {
          color: white;
        }

        & h2 {
          margin-bottom: 0.25rem;
        }

        & p {
          opacity: 0.65;
          margin-top: 0;
        }

        & span {
          margin-top: 0.875rem;
        }
      }

      color: white;
    }

    & .service-details {
      border: 1px solid #000;
      padding: 3rem 2rem;
      color: black;

      & h3 {
        margin-top: 0;
      }

      & hr {
        margin: 1.5rem 0;
      }

      & .side-by-side {
        display: flex;
        align-items: center;
        color: black;

        & hgroup {
          margin-left: 1rem;

          & * {
            margin: 0;
          }
        }
      }

      & .price {
        display: block;
        margin-bottom: 1rem;
        color: #4a4a4a;
      }
    }
  }
</style>
