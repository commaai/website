export const products = {
  "chestnut": {
    title: "chestnut",
    id: "gid://shopify/Product/8304058433599",
    route: "/shop/chestnut",
    category: "device",
    price: "from $249",
    images: [
      "/src/lib/images/products/chestnut/bnut_34.png",
      "/src/lib/images/products/chestnut/bnut_front.png",
      "/src/lib/images/products/chestnut/cnut_34.png"
    ],
    variantSubtitles: {
      "ready to drive": "Everything you need to use chestnut with comma four.",
      "eGPU dock only": "Use chestnut with your own GPU and power supply."
    },
    // TODO: put this in a gui in shopify
    variantBackordered: {
      "ready to drive": "4-12 weeks",
      "eGPU dock only": "2-6 weeks"
    },
    notes: []
  },

  "comma-four": {
    title: "comma four",
    id: "gid://shopify/Product/7964554231871",
    route: "/shop/four",
    category: "device",
    price: "$999",
    freeRush: true,
    images: [
      "/src/lib/images/products/comma-four/four_screen_on.png",
      "/src/lib/images/products/comma-four/four_angled.png",
      "/src/lib/images/products/comma-four/four_back.png",
      "/src/lib/images/products/comma-four/four_side.png"
    ],
    notes: [],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        comma four is the next generation comma hardware designed to live in your car. It works on 350+ car models and adds the best driver assistance in the world to your existing car.
      </p>
      <p>
        It runs <a href="https://github.com/commaai/openpilot" target="_blank">openpilot</a>, which can drive for hours without driver intervention.
      </p>
      <p>
        You need a <a href="/shop/car-harness" target="_blank">car harness</a> if you don't already have one, which is free with purchase of comma four. The car harness is our universal interface to your car. Use the car harness to connect your comma device to your vehicle.
      </p>
    `.trim(),
    hasCustomComponent: true
  },

  "car-harness": {
    title: "car harness",
    id: "gid://shopify/Product/4447447908415",
    route: "/shop/car-harness",
    category: "accessories",
    price: "$99",
    images: [
      "/src/lib/images/products/car-harness/car-harness.jpg",
      "/src/lib/images/products/car-harness/harness-includes.jpg",
      "/src/lib/images/products/car-harness/connectors.jpg",
      "/src/lib/images/products/car-harness/OBD-II.png"
    ],
    hasCustomComponent: true
  },

  "red-panda": {
    title: "red panda",
    id: "gid://shopify/Product/10933316813",
    route: "/shop/red-panda",
    category: "accessories",
    price: "$99",
    images: [
      "/src/lib/images/products/panda/red-panda.jpg"
    ],
    notes: [
      {
        title: "Note",
        content: `A panda is not necessary if purchasing a
        <a href="/shop/comma-four" target="_blank">comma four</a>.
        <br /><br />
        A red panda is required if using a comma three on a CAN FD vehicle. Check
        <a href="https://github.com/commaai/openpilot/blob/master/docs/CARS.md" target="_blank" rel="noopener noreferrer">compatibility</a> to see if your car requires
        a red panda with comma three.`,
      }
    ],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        pandas are the nicest universal car interfaces ever. They give you full
        access to the many communication buses of your car.
      </p>
      <p>
        A panda + <a
          href="https://github.com/commaai/openpilot/tree/master/tools/cabana"
          target="_blank">cabana</a>
        is like fitbit for your car. Track your RPMs, MPG, cornering G-force, battery
        life, and so much more. pandas also work as a CAN to USB adapter.
      </p>
      <p>
        pandas are designed for cars from 2008 and newer. <a
          href="https://github.com/commaai/panda"
          target="_blank">panda firmware</a> is released under the MIT license.
      </p>
      <hr />
      <div>
        <hgroup>
          <div>
            <span class="type-label">variant</span>
            <strong class="type-h5">red panda</strong>
          </div>
        </hgroup>
        <p>
          The red panda is the future of panda technology. Using a STM32H725, it
          has a 4x faster CPU and support for CAN FD on all 3 buses + the one we
          multiplex.
        </p>
        <p>
          If you have a comma three, a red panda is needed to talk to CAN FD cars.
        </p>
        <p>
          A red panda is not required for the <a href="/shop/comma-four">comma four</a>.
        </p>
        <p>
          The red panda does not have GPS support. It is not compatible with the
          comma two.
        </p>
      </div>
    `.trim()
  },

  "panda-jungle": {
    title: "panda jungle v2",
    id: "gid://shopify/Product/4598987325503",
    route: "/shop/panda-jungle",
    category: "accessories",
    price: "$199",
    images: [
      "/src/lib/images/products/panda-jungle/panda-jungle-v2.jpeg",
      "/src/lib/images/products/panda-jungle/power-adapter.jpeg"
    ],
    notes: [],
    description: `
      <strong class="type-h5">Description</strong>
      <p>What's better than debug board? pandas in a jungle! (pandas not included, only panda jungle)</p>
      <p>Plug up to 6 comma devices or pandas in at once. Use provided switch to "start" all panda ignitions at once.</p>
      <p>Great for comma device development and debugging!</p>
      <p>
        Firmware for the jungle is located in the panda repository and can be
        <a href="https://github.com/commaai/panda/tree/master/board/jungle" target="_blank">obtained here</a>.
      </p>
    `.trim()
  },

  "comma-power": {
    title: "comma power",
    id: "gid://shopify/Product/341670756365",
    route: "/shop/comma-power",
    category: "accessories",
    price: "$20",
    images: [
      "/src/lib/images/products/comma-power/comma-power.jpg"
    ],
    notes: [
      {
        title: "Note",
        content: "A comma power is included with a purchase of a car harness.",
      }
    ],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        Use your car's OBD-II port to power your car harness.
      </p>
    `.trim()
  },

  "comma-power-extender": {
    title: "comma power extender",
    id: "gid://shopify/Product/7626118266943",
    route: "/shop/comma-power-extender",
    category: "accessories",
    price: "$20",
    images: [
      "/src/lib/images/products/comma-power-extender/POWER-EXTENDER.jpg"
    ],
    notes: [],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        Use to extend the cable range of your comma power.
      </p>
    `.trim()
  },

  "comma-prime-sim": {
    title: "comma prime SIM",
    id: "gid://shopify/Product/1923405250623",
    route: "/shop/comma-prime-sim",
    category: "accessories",
    price: "$20",
    images: [
      "/src/lib/images/products/comma-prime-sim/comma-prime-sim.jpg",
      "/src/lib/images/products/comma-prime-sim/comma-prime-sim-installation.png"
    ],
    notes: [
      {
        title: "Product Compatibility",
        content: "This product is only for the comma three and comma 3X.",
      },
      {
        title: "Note",
        content: `For US customers only, requires $24/month comma prime subscription you can purchase at
        <a href="https://connect.comma.ai/" target="_blank">connect.comma.ai</a>.`,
      }
    ],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        This is a replacement for the SIM that ships with the comma four to support <a href="https://connect.comma.ai/" target="_blank">comma prime</a>.
      </p>
      <p>
        See how to replace the SIM card in a comma three or comma 3X
        <a href="/support/replace-comma-3x-sim-card" target="_blank">here</a>.
      </p>
    `.trim()
  },

  "obd-c-cable": {
    title: "OBD-C cable",
    id: "gid://shopify/Product/4826822639679",
    route: "/shop/obd-c-cable",
    category: "accessories",
    price: "$20",
    useVariantRadioSelector: true,
    images: [
      "/src/lib/images/products/obd-c-cable/obd-c-cable-four.png",
      "/src/lib/images/products/obd-c-cable/obd-c-long-cable.jpg"
    ],
    notes: [],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        The OBD-C cable is the standard cable for connecting your comma device to
        your car.
      </p>
      <p>
        Check out the OBD-C spec <a
          href="https://github.com/commaai/hardware/blob/master/harness/OBD-C.sch.pdf"
          target="_blank">here</a>.
      </p>
      <hr />
      <div>
        <hgroup>
          <div>
            <span class="type-label">variant</span>
            <strong class="type-h5">comma long (9.5 ft)</strong>
          </div>
        </hgroup>
        <p>
          Check the <a href="../shop/car-harness" target="_blank">car harness page</a>
          to determine if your car harness kit requires this cable instead of the
          standard cable. This is the same cable from the comma three/3X car harness kit.
        </p>
      </div>
    `.trim()
  },

  "harness-connector": {
    title: "harness connector",
    id: "gid://shopify/Product/4310075310143",
    route: "/shop/harness-connector",
    category: "accessories",
    price: "$50",
    useVariantBackorderStatus: true,
    images: [
      "/src/lib/images/products/harness-connector/harness-connector.jpg",
      "/src/lib/images/products/car-harness/connectors.jpg"
    ],
    notes: [
      {
        title: "Compatibility",
        content: "Harness connector compatibility based on the US car market.",
      }
    ],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        The harness connector does <b>not</b> include the car harness box and only
        ships with the wires and connectors needed to install an existing car harness
        into another car.
      </p>
      <p>
        Give your car harness more flexibility with another harness connector. The
        harness connector replaces the connector in your existing car harness for
        use in multiple cars. Already using a comma device and car harness in your
        Toyota and want to try it out in your Honda? Simply swap out the connector
        in your car harness, install, and drive!
      </p>
      <p>
        For a harness connector with all the wires and only the 18 pin molex
        connector, choose "Development".
      </p>
      <hr />
      <strong class="type-h5">Open Source</strong>
      <p>
        Buy it here or build it yourself. Harness connectors are <a
        href="https://github.com/commaai/hardware/tree/master/harness"
        target="_blank">open source</a>.
      </p>
    `.trim()
  },

  "harness-box": {
    title: "harness box",
    id: "gid://shopify/Product/4826851573823",
    route: "/shop/harness-box",
    category: "accessories",
    price: "$50",
    images: [
      "/src/lib/images/products/harness-box/harness-box.jpg"
    ],
    notes: [
      {
        title: "Note",
        content: `The harness box is included with the <a href="/shop/car-harness">car harness</a>.`,
      }
    ],
    description: ""
  },

  "replacement-mounts": {
    title: "replacement mounts",
    id: "gid://shopify/Product/4576073482303",
    route: "/shop/replacement-mounts",
    category: "accessories",
    price: "$20",
    useVariantRadioSelector: true,
    images: [
      "/src/lib/images/products/replacement-mounts/replacement-mounts-four.png",
    ],
    notes: [
      {
        title: "Note",
        content: "comma four mounts are not compatible with comma three or comma 3X.",
      }
    ],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        comma four mounts are compatible with every vehicle openpilot supports.
      </p>
      <hr />
      <hgroup>
        <div>
          <span class="type-label">Variant</span>
          <strong class="type-h5">comma four</strong>
        </div>
      </hgroup>
      <p>
        Mount compatible with all vehicles.<br /><br />
        <strong>Includes:</strong>
      </p>
      <p>
        (2) mounts with adhesive backing
      </p>
      <p>
        (1) alcohol wipe
      </p>
      <hr />
      <hgroup>
        <div>
           <span class="type-label">Variant</span>
          <strong class="type-h5">comma 3X</strong>
        </div>
      </hgroup>
      <p>
        Standard mount compatible with most vehicles.<br /><br />
        <strong>Includes:</strong>
      </p>
      <p>
        (1) standard mount with adhesive backing
      </p>
      <p>
        (1) alcohol wipe
      </p>
      <hr />
      <hgroup>
        <div>
          <span class="type-label">Variant</span>
          <strong class="type-h5">comma 3X (8°)</strong>
        </div>
      </hgroup>
      <p>
        Vehicles with steeper windshields require an alternative mount for
        openpilot to work correctly.<br /><br />
        <strong>Includes:</strong>
      </p>
      <p>
        (1) 8° mount with adhesive backing
      </p>
      <p>
        (1) alcohol wipe
      </p>
      <hr />
      <strong class="type-h5">DIY Mounts</strong>
      <p>
        3D print comma two, three, and 3X mounts from our <a
          href="https://github.com/commaai/hardware"
          target="_blank">open source</a> files.
      </p>
    `.trim(),
    hideOutOfStockVariants: true,
    variantSubtitles: {
      "comma four": "Includes 2 mounts.",
      "comma 3X": "Includes 1 mount.",
      "comma 3X (8\u00B0)": "Includes 1 mount. For vehicles with steeper windshields."
    }
  },

  "comma-device-screen": {
    title: "comma device screen",
    id: "gid://shopify/Product/6786322858047",
    route: "/shop/comma-device-screen",
    category: "accessories",
    price: "$100",
    images: [
      "/src/lib/images/products/comma-three-device-screen/comma-three-device-screen.jpg"
    ],
    notes: [
      {
        title: "Note: final sale",
        content: `Open and repair your comma three or comma 3X at your own risk.
        comma is not responsible for damages that may occur while repairing devices.
        No warranty except DOA.`,
      }
    ],
    description: `
      <strong class="type-h5">comma three and comma 3X - screen only</strong>
      <ul>
        <li>Display only, for comma three and comma 3X</li>
        <li>does not include the front case</li>
      </ul>
    `.trim(),
    hideOutOfStockVariants: true,
    useVariantBackorderStatus: true
  },

  "comma-ai-hoodie": {
    title: "comma hoodie",
    id: "gid://shopify/Product/11027682317",
    route: "/shop/comma-ai-hoodie",
    category: "accessories",
    price: "$89",
    images: [
      "/src/lib/images/products/comma-ai-hoodie/comma-hoodie.jpg",
      "/src/lib/images/products/comma-ai-hoodie/comma-hoodie-back.jpeg",
      "/src/lib/images/products/comma-ai-hoodie/comma-hoodie-print.jpeg",
      "/src/lib/images/products/comma-ai-hoodie/comma-hoodie-packaging.jpeg"
    ],
    notes: [],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        The perfect mid-weight hoodie. Made from a polyester cotton blend,
        they're not too heavy and not too warm. They have a double-lined hood for warmth,
        a soft interior lining, and - get this - the pocket is also lined with soft fleece!
        Men's sizing. Black fabric with a white printed comma on the front, and
        <a href="https://comma.ai/" target="_blank">comma.ai</a> graphic on the back.
        Hoodie comes stringless.
      </p>
    `.trim()
  },

  "comma-ai-beanie": {
    title: "comma beanie",
    id: "gid://shopify/Product/4863559663679",
    route: "/shop/comma-ai-beanie",
    category: "accessories",
    price: "$69",
    images: [
      "/src/lib/images/products/comma-ai-beanie/comma-beanie.jpg"
    ],
    notes: [],
    description: `
      <strong class="type-h5">Description</strong>
      <p>A black beanie with a comma on it.</p>
      <p><b>The beanie will never ever be sold for less than $69.</b></p>
    `.trim()
  },

  "comma-ai-t-shirt": {
    title: "comma t-shirt",
    id: "gid://shopify/Product/339835518989",
    route: "/shop/comma-ai-t-shirt",
    category: "accessories",
    price: "$35",
    images: [
      "/src/lib/images/products/comma-ai-t-shirt/comma-t-shirt.jpg",
      "/src/lib/images/products/comma-ai-t-shirt/comma-t-shirt-pose.jpeg",
      "/src/lib/images/products/comma-ai-t-shirt/comma-t-shirt-print.jpeg"
    ],
    notes: [],
    description: `
      <strong class="type-h5">Description</strong>
      <p>Okay, okay we heard you. We aren't a high end fashion brand, we are a tech company. We sell a company t-shirt—for a reasonable price.</p>
      <p>
        This signature t-shirt is markedly soft, unisex that is versatile and lends itself to daily wear.
        Spun from a plush fabric that is made up of cotton and polyester fibers,
        this shirt features an up-to-date fit. Choose yours from the single white color we offer.
      </p>
    `.trim()
  },

  "openpilot-hoodie": {
    title: "openpilot 1.0 hoodie",
    id: "gid://shopify/Product/8627408011327",
    route: "/shop/openpilot-hoodie",
    category: "accessories",
    price: "$95",
    images: [
      "/src/lib/images/products/openpilot-hoodie/front.jpg",
      "/src/lib/images/products/openpilot-hoodie/back.jpg"
    ],
    notes: [],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        A really nice heavyweight hoodie to celebrate the release of openpilot 1.0.
        Made from a 450 GSM cotton blend, it's thick, warm, and soft on the inside.
        Black with embroidered artwork on both the front and back.
      </p>
      <p>Men's standard fit. Available in XS–XXL. Limited edition.</p>
      <p><em>Some sizes are currently out of stock but available to order. Shipping times may vary depending on size availability.</em></p>
    `.trim()
  },

  "openpilot-t-shirt": {
    title: "openpilot 1.0 t-shirt",
    id: "gid://shopify/Product/8627407716415",
    route: "/shop/openpilot-t-shirt",
    category: "accessories",
    price: "$50",
    images: [
      "/src/lib/images/products/openpilot-t-shirt/back.jpg",
      "/src/lib/images/products/openpilot-t-shirt/front.jpg"
    ],
    notes: [],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        End to end. Pixel art, binary code, and the abstract from our research paper,
        screen-printed on a black 100% Supima cotton T-shirt to celebrate the release of openpilot 1.0.
      </p>
      <p>The world is beautiful. Open source everything.</p>
      <p><em>Some sizes are currently out of stock but available to order. Shipping times may vary depending on size availability.</em></p>
    `.trim()
  },

  "openpilot-hat": {
    title: "openpilot 1.0 hat",
    id: "gid://shopify/Product/8627407487039",
    route: "/shop/openpilot-hat",
    category: "accessories",
    price: "$35",
    images: [
      "/src/lib/images/products/openpilot-hat/hat.jpg"
    ],
    notes: [],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        Classic black dad hat with embroidered openpilot 1.0 branding.
        Made from 100% cotton with a relaxed, low-profile fit and an adjustable metal buckle closure.
        One size fits most.
      </p>
    `.trim()
  },

  "comma-four-trade-in": {
    title: "comma four trade-in",
    id: "gid://shopify/Product/8627259441215",
  },

  "body": {
    title: "comma body",
    id: "gid://shopify/Product/6920331296831",
    route: "/shop/body",
    category: "device",
    price: "$999",
    images: [
      "/src/lib/images/products/body/comma-body.jpg",
      "/src/lib/images/products/body/comma-body-devkit.jpeg",
      "/src/lib/images/products/body/comma-body-display.jpeg",
      "/src/lib/images/products/body/comma-body-size.png",
      "/src/lib/images/products/body/comma-body-wheels.jpg"
    ],
    notes: [
      {
        title: "Compatibility Notice",
        content: "comma body is not yet compatible with comma four."
      }
    ],
    description: `
      <strong class="type-h5">Description</strong>
      <p>
        The body is a robotics dev kit that can run <a href="https://github.com/commaai/openpilot" target="_blank">openpilot</a>,
        open source software with over a million hours of usage in the field.
      </p>
      <p>
        We believe that in order to solve AI, you must be embedded in the real world.
        The body is human scale, and has a human usable development environment.
      </p>
      <p>
        It runs the same camera and logging software, so we'll be able to learn from the fleet of bodies in the same way we learn from our fleet of cars.
      </p>
    `.trim(),
    forceOutOfStock: true
  }
};
