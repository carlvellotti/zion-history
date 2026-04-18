// Chapter content: all the narrative sections

function ChapterHero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg">
        <SmartImg src="hero-zion-canyon" label="hero-zion-canyon.jpg\nWide Zion Canyon at golden hour" />
      </div>
      <div className="hero__inner">
        <div className="hero__eyebrow">A Field Guide to 270 Million Years</div>
        <h1 className="hero__title">Zion<br/><em>in deep time</em></h1>
        <p className="hero__sub">
          From a Permian sea floor to a cable-skidded lumber chute to the
          most photographed red cliff on Earth — the complete story of a
          canyon and the people who have lived with it.
        </p>
        <div className="hero__meta">
          <div>Elevation<strong>3,666–8,726 ft</strong></div>
          <div>Area<strong>229 sq mi</strong></div>
          <div>Visitors / yr<strong>~4.9 M</strong></div>
          <div>Oldest rock<strong>273 MYA</strong></div>
        </div>
      </div>
      <div className="hero__scroll">Begin reading</div>
    </section>
  );
}

function ChapterOverview() {
  return (
    <section className="chapter" id="overview">
      <div className="chapter__kicker"><span className="n">01</span> The Canyon at a Glance</div>
      <h2 className="chapter__title">A single <em>narrow box</em>, 2,000 feet deep, cut through cross-bedded sand.</h2>
      <p className="chapter__lede">
        Before we dig into 270 million years of geology and 10,000 years of human
        story, here is the shape of the thing — the bone structure of Zion.
      </p>
      <div className="split split--asymmetric">
        <div className="prose">
          <p>
            Zion National Park sits on the southwestern edge of the Colorado Plateau
            — a 130,000-square-mile tableland that covers parts of four states and holds
            more national parks, per capita, than anywhere else on the continent. Zion
            is the lowest of this family, and the wettest, and the most narrowly cut.
            Everything that makes it famous flows from a single fact: an enormous
            ancient desert left a 2,200-foot-thick slab of cemented sand here, and a
            small river has been slicing straight through it for five million years.
          </p>
          <p>
            The park has two distinct geographic lobes. The main canyon — Zion Canyon
            proper — is the north–south cut of the Virgin River, walled by Navajo
            Sandstone and backed by the high Markagunt Plateau. Sixteen miles
            northwest, the Kolob Canyons section is a series of shorter, redder,
            finger-shaped box canyons cut into the same sandstone by the Taylor Creek
            drainage. The two are connected by the Kolob Terrace in the middle — a
            high, quieter sandstone plain full of subsidiary peaks, flash-flood slots,
            and the Subway.
          </p>
          <p>
            What you notice first, arriving in Springdale: the canyon walls are a
            great deal closer than you expect. Zion Canyon is a third the width of
            Yosemite's and twice as intimate. The Virgin is a drought-scale river —
            fordable on most days, ankle-deep in many places — and the cliffs
            crowd its channel so tightly that the canyon floor is about 300 feet
            across at its narrowest inhabited point. This is why Zion feels like a
            corridor rather than a basin.
          </p>
          <p>
            And then there is the color. The Navajo Sandstone is white at the top
            where groundwater has stripped its iron, pink and orange in the middle
            where hematite survives, and cherry-red at the base. No filter, no
            enhancement; the whole gradient is original. A place this chromatically
            stratified doesn't require artistic interpretation — it narrates itself.
          </p>
        </div>
        <div>
          <Figure src="zion-canyon-overlook" variant="portrait"
            caption="View southwest from Canyon Overlook Trail: the main canyon cut squarely into Navajo Sandstone, with the Towers of the Virgin on the horizon."
            credit="The lay of the land" />
          <Stats items={[
            { val: "229", unit: "mi²", label: "Park area" },
            { val: "2,200", unit: "ft", label: "Canyon depth at deepest point" },
            { val: "5", unit: "M yrs", label: "Time to cut the canyon" },
            { val: "3,666", unit: "ft", label: "Lowest elevation" },
            { val: "8,726", unit: "ft", label: "Highest point (Horse Ranch Mtn.)" },
            { val: "~270", unit: "MYA", label: "Age of bedrock beneath" },
          ]} />
        </div>
      </div>
      <Pullquote cite="Clarence Dutton, Tertiary History of the Grand Cañon District, 1880">
        There is an eloquence in their forms which stirs the imagination with a singular power,
        and kindles in the mind of the dullest observer a glowing response.
      </Pullquote>
    </section>
  );
}

function ChapterGrandStaircase() {
  return (
    <section className="chapter" id="staircase">
      <div className="chapter__kicker"><span className="n">02</span> The Grand Staircase</div>
      <h2 className="chapter__title">Nine layers, <em>five colors of cliff</em>, one enormous stairway.</h2>
      <p className="chapter__lede">
        From the rim of the Grand Canyon you can, in theory, walk north across the
        top of a single geological layer cake — climbing five enormous steps over
        150 miles of desert and arriving on the rim of Bryce. That staircase is
        the Grand Staircase, and Zion is step number three.
      </p>
      <div className="split split--asymmetric">
        <div className="prose">
          <p>
            Clarence Dutton, riding a mule through this country in the 1870s, was the
            first person to see the region as a single object. What the Mormon settlers
            and Paiute bands knew in pieces, Dutton assembled in full: from the Grand
            Canyon rim at the south to the Bryce plateau at the north, the land rises
            in five coherent cliff-steps, each cliff built of a specific, identifiable
            rock formation. Dutton named them by color.
          </p>
          <p>
            The <strong>Chocolate Cliffs</strong> are the lowest step — the red-brown
            Moenkopi, a thinly layered mudstone recording Triassic tidal flats. Above
            that rise the <strong>Vermilion Cliffs</strong>, the red-brown Moenave and
            Kayenta formations, recording early Jurassic rivers. Next come the
            <strong> White Cliffs</strong> — and these are Zion. The white, pink, and
            salmon faces of Angels Landing, the Great White Throne, and the Temples of
            the Virgin are all the same layer: the massive eolian Navajo Sandstone.
            Above Zion rise the <strong>Gray Cliffs</strong> of the Cretaceous Dakota
            Sandstone and Tropic Shale; and finally the <strong>Pink Cliffs</strong> of
            the Eocene Claron Formation, the pink-and-white limestone hoodoos that
            make Bryce Canyon.
          </p>
          <p>
            Here's the dizzying part: at each step, the top of the previous formation
            becomes the ground you walk on. The top of the Kaibab Limestone (the rim
            of the Grand Canyon) is the bedrock floor beneath Zion. The top of the
            Navajo Sandstone (the rim of Zion) is the bedrock floor beneath Bryce.
            The staircase isn't a metaphor — it's the literal geometry of the layer
            cake, tilted gently northward and beveled off by erosion.
          </p>
          <p>
            Tap a layer to read its story. They are arranged here top-to-bottom exactly
            as they stack in the field, youngest to oldest, with each layer's height
            roughly proportional to its thickness at Zion.
          </p>
        </div>
        <div>
          <Figure src="grand-staircase-diagram"
            caption="The Grand Staircase, schematic. Kaibab at the bottom (the floor beneath everything), Claron at the top (Bryce Canyon). Zion is in the White Cliffs tier."
            credit="Cross-section" />
          <Figure src="grand-staircase-aerial" variant="wide"
            caption="Aerial view of the stepped cliff topography — the Staircase is a real landscape, not a textbook idea."
            credit="From the air" />
        </div>
      </div>
      
      <h3 style={{ fontFamily: 'var(--display)', fontSize: 30, marginTop: 60, marginBottom: 10, color: 'var(--ink)' }}>The stratigraphy of Zion</h3>
      <p style={{ maxWidth: '70ch', color: 'var(--ink-soft)', marginBottom: 20 }}>
        What you see when you look up at a Zion cliff is a slice through the middle
        of the Staircase — nine formations stacked, with the Navajo dominating.
        Tap any layer:
      </p>
      <StratColumn />
      
      <Fact label="The color question">
        <strong>Why is the Navajo white on top and red at the bottom?</strong> Iron.
        When the dunes were first deposited, the entire formation was tinted reddish
        by hematite coating each sand grain. Later, groundwater percolating down from
        above reduced and stripped the iron from the upper portion, leaving it white.
        The zone where stripped meets unstripped drifts up or down depending on local
        groundwater history — so individual cliffs can have wildly different
        red/white boundaries. Angels Landing's dramatic swirl of color is a cross-section
        of an ancient water table.
      </Fact>
    </section>
  );
}

function ChapterGeology() {
  return (
    <section className="chapter" id="geology">
      <div className="chapter__kicker"><span className="n">03</span> How the Canyon Was Made</div>
      <h2 className="chapter__title">A sand sea, a plateau, <em>a river that doesn't quit</em>.</h2>
      <p className="chapter__lede">
        Zion took 270 million years to deposit and five million years to cut. This
        is the compressed story, starting with shallow water in the Permian and
        ending with the Virgin River eating its way through sand today.
      </p>
      
      <TimelineDeep />
      
      <div className="split">
        <div className="prose">
          <h3>Depositing Zion (270–150 MYA)</h3>
          <p>
            The first thing to understand about Zion's rock is that it was not made
            here. The Navajo Sandstone's grains were wind-sorted across a continent — blown
            from sources as far away as the Appalachian Mountains of what is now the
            U.S. East Coast. For 15 million years in the Early Jurassic, a Sahara-scale
            erg (sand sea) covered what is now Utah, Arizona, Colorado, Nevada, and
            Wyoming. Prevailing northwesterly winds pushed dunes southward across this
            entire region; the dunes that became Zion's cliffs were once 30-story
            slip faces marching through a bone-dry landscape.
          </p>
          <p>
            How do we know? Cross-bedding. Every exposed Navajo cliff shows the
            internal layering of dune slip faces — curved, sweeping strata tilted
            up to 34° from horizontal. The direction each set tilts tells us which
            way the wind was blowing when that particular dune migrated. A statistical
            survey of thousands of these readings produced a map of Jurassic wind
            patterns.
          </p>
          <h3>Lifting the plateau (70–20 MYA)</h3>
          <p>
            After the Navajo was deposited, more layers piled on — the Carmel, Entrada,
            Morrison, Dakota, Tropic — eventually burying Zion under two additional
            miles of rock. Then the Laramide Orogeny and subsequent Basin-and-Range
            stretching flexed the whole region upward as a coherent block. The
            Colorado Plateau rose nearly a mile without significantly deforming — a
            rare tectonic trick.
          </p>
          <p>
            Uplift alone doesn't carve canyons; uplift plus a determined river does.
            As the Plateau rose, the Virgin River's gradient steepened. The river
            kept cutting downward, faster and faster, because the hard Navajo
            Sandstone resisted widening. The canyon narrows.
          </p>
          <h3>Cutting the canyon (5 MYA–now)</h3>
          <p>
            For the last five million years, the Virgin River has been eroding at
            one of the highest documented rates of any river on the planet: in
            places, up to 1,300 feet per million years of downcutting. That's not
            fast geologically speaking, but it's fast for a bedrock river. The
            Virgin carries a remarkable sediment load — up to 3 million tons per
            year past the Zion gauge, enough to fill a football stadium every
            nine months.
          </p>
          <p>
            Why so productive? The Navajo's sand grains, once the sandstone cracks,
            slide apart easily. The rock isn't weak — it's the opposite — but
            it's frangible: it yields by massive block-failure along joints rather
            than by grain-by-grain abrasion. So the canyon widens by sudden
            rockfall events, not gradual wear.
          </p>
        </div>
        
        <div>
          <Figure src="navajo-crossbedding"
            caption="Cross-bedding in the Navajo Sandstone, Checkerboard Mesa area. Each curving sweep records an individual dune slip face — you are looking at a still frame of the Jurassic wind."
            credit="Frozen wind" />
          <Fact label="Uplift">
            The Colorado Plateau sits 1 to 2 miles higher than the surrounding
            country, but has resisted deformation so well that its sedimentary
            layers are still nearly horizontal. It's the largest intact block of
            ancient crust in North America.
          </Fact>
          <Figure src="zion-from-above" variant="wide"
            caption="From above, the geometry is clear: a narrow meandering slot cut by a thin river through a flat-topped plateau."
            credit="Plan view" />
          <Fact label="Rockfall">
            In 2019, a 3,000-ton slab fell from the Great White Throne. Park staff
            felt it at the lodge. The canyon widens by these spasms — years of
            nothing, then a building reshapes itself in six seconds.
          </Fact>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { ChapterHero, ChapterOverview, ChapterGrandStaircase, ChapterGeology });
