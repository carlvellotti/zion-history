// Paleontology + Human history chapters

function ChapterPaleo() {
  return (
    <section className="chapter" id="paleo">
      <div className="chapter__kicker"><span className="n">04</span> Dinosaurs, Fish, and Forests</div>
      <h2 className="chapter__title">The <em>early Jurassic</em> walked across future Zion.</h2>
      <p className="chapter__lede">
        The Moenave and Kayenta formations — two of the layers under Zion — are
        among the richest Early Jurassic fossil beds on Earth. This is where the
        age of dinosaurs really takes off, and where you can, in a few places, put
        your hand in a real one's footprint.
      </p>
      <div className="split split--asymmetric">
        <div className="prose">
          <p>
            When the Moenave was deposited — roughly 200 million years ago — the
            End-Triassic mass extinction had just rewritten the rulebook. Crocodile-line
            archosaurs that had dominated the Triassic were dead or dying. Dinosaurs,
            which had been a subordinate clade, suddenly had the planet. The Moenave
            records the first generation of large, confident Jurassic theropods moving
            into ecosystems emptied by disaster.
          </p>
          <p>
            The star fossil of the Moenave–Kayenta interval is <em>Dilophosaurus
            wetherilli</em>, a 23-foot-long predator named for the two parallel thin
            crests on its skull. Despite its Jurassic Park casting, real Dilophosaurus
            was larger, lacked a neck frill, and — based on careful anatomical study
            published in 2020 — was a formidable bite-force animal, not the
            sickly leaper of early paleoart. It hunted along floodplains, probably
            targeting smaller theropods and early thyreophorans.
          </p>
          <p>
            We know Dilophosaurus hunted HERE, specifically, because of tracks. The
            St. George Dinosaur Discovery Site at Johnson Farm, just south of the
            park, preserves one of the best early Jurassic trackway records on the
            planet — hundreds of Eubrontes footprints (the size-class Dilophosaurus
            would make) organized into actual walking sequences. You can trace
            individual animals moving across a Jurassic mudflat.
          </p>
          <h3>Why so many tracks?</h3>
          <p>
            The Moenave and Kayenta were floodplains — mudflats alongside shallow
            rivers and lakes. An animal stepping in soft mud leaves a footprint; if
            the sun bakes that print before the next flood covers it in a fresh
            layer of sediment, the print is preserved. At Zion, this cycle ran
            continuously for several million years. The result is a track-rich rock
            record that dwarfs the skeletal record.
          </p>
          <p>
            Paleontologists name tracks separately from their likely makers — because
            we almost never have both. <em>Grallator</em> and <em>Eubrontes</em> are
            the names of tracks, not of animals. They are stand-ins for "three-toed
            theropod, hand-sized" and "three-toed theropod, foot-sized," which could
            have been made by several species. The maker-track distinction is one
            of paleontology's tidier rigors.
          </p>
        </div>
        <div>
          <Figure src="dilophosaurus-skeleton" variant="portrait"
            caption="Dilophosaurus wetherilli, skeletal reconstruction. Note the parallel crests — delicate structures, probably display ornaments." 
            credit="23 feet of Jurassic trouble"/>
          <Figure src="dinosaur-tracks-moenave"
            caption="Theropod trackway in Moenave sandstone — the footprints of one animal walking across a mudflat 200 million years ago."
            credit="A real walk" />
        </div>
      </div>
      
      <h3 style={{ fontFamily: 'var(--display)', fontSize: 30, marginTop: 60, marginBottom: 20, color: 'var(--ink)' }}>A Zion-area fossil bestiary</h3>
      <CardGrid items={window.ZION_DINOS} />
      
      <Fact label="The Jurassic World problem">
        The Dilophosaurus of Jurassic Park had a retractable neck frill and spat
        acidic venom at Wayne Knight. Neither feature has any fossil support —
        they were added to the film because Steven Spielberg wanted a surprising
        "small" dinosaur. Real Dilophosaurus was nearly twice the film's size and
        was a far more serious predator. The Johnson Farm site's trackways show
        adult animals moving purposefully — not chasing frogs in the rain.
      </Fact>
      
      <Fullbleed src="petrified-wood-chinle"
        caption="Petrified wood from the Chinle Formation. The tree died in the Triassic, was buried in volcanic ash, and silica percolated through it cell-by-cell — replacing cellulose with quartz, atom by atom, until the whole thing was stone." />
    </section>
  );
}

function ChapterArchaic() {
  return (
    <section className="chapter" id="archaic">
      <div className="chapter__kicker"><span className="n">05</span> The First People</div>
      <h2 className="chapter__title">Archaic foragers, Fremont, and the <em>Virgin Anasazi</em>.</h2>
      <p className="chapter__lede">
        The human story of Zion is at least 8,000 years old, and for the vast
        majority of it, Zion has been lived-in. The idea of the canyon as a
        "wilderness" is recent, and mostly incorrect.
      </p>
      <div className="split">
        <div className="prose">
          <p>
            The oldest confirmed human evidence in the Zion region is a collection
            of split-twig figurines — small animal effigies made from single
            willow twigs, split and folded into the shape of a deer or bighorn. They've
            been recovered from dry caves across the Grand Canyon and southern Utah
            and consistently date to 3,000–4,000 BCE. They are tiny, deliberate, and
            ceremonial. Archaic hunter-gatherers placed them in remote caves intentionally
            — a behavior that says, clearly, these people already had a spiritual
            relationship with the canyons that would become their successors' home.
          </p>
          <p>
            Between roughly 500 BCE and 1300 CE, two distinct farming cultures lived
            in the Zion area at different times. The <strong>Fremont culture</strong>, to
            the north, were highland farmers who grew corn on the Markagunt Plateau and
            left distinctive rock-art figures — tall, trapezoidal anthropomorphs with
            horns and necklaces — carved onto sandstone across southern and central Utah.
          </p>
          <p>
            South of them, and overlapping in time, were the <strong>Virgin Anasazi</strong> —
            the westernmost branch of the Ancestral Puebloan culture whose eastern
            relatives built Mesa Verde and Chaco Canyon. The Virgin Anasazi farmed
            the floodplains of the Virgin River itself, built small pueblos on benches
            above flood reach, and constructed dozens of cliff granaries — small,
            mortar-and-stone storage cells tucked under Navajo overhangs, still
            visible today if you know where to look.
          </p>
          <p>
            Their trade network was long. Pacific shell and Gulf of California
            parrot feathers arrived at Virgin Anasazi sites; Utah-quarried stone went
            the other direction. These were not isolated people; they were a node
            in a continental-scale exchange system.
          </p>
          <h3>The departure</h3>
          <p>
            Sometime in the late 1100s CE, Puebloan populations across the entire
            Colorado Plateau began consolidating and then departing. The Virgin
            Anasazi were gone by about 1250. Cause: probably a convergent crisis
            of megadrought (tree-ring records show a 23-year drought starting 1276),
            soil exhaustion from centuries of floodplain agriculture, and disruption
            of the regional trade network as adjacent Puebloan areas collapsed.
          </p>
          <p>
            They did not die out. They moved — their descendants live today among
            the Hopi, Zuni, and Rio Grande pueblos. For those communities, the
            Zion region is ancestral homeland, and the ruins here are not abandoned
            but ancestral.
          </p>
        </div>
        <div>
          <Figure src="ancestral-puebloan-pictograph" variant="portrait"
            caption="Rock art panel, Zion region. Figures, handprints, and concentric spirals — a typical Puebloan-period inventory."
            credit="In the rock" />
          <Figure src="ancestral-puebloan-granary"
            caption="Puebloan cliff granary tucked under a Navajo overhang. Dry, cool, and invisible unless you're looking for it — a working design still in place a thousand years later."
            credit="Storage" />
        </div>
      </div>
    </section>
  );
}

function ChapterPaiute() {
  return (
    <section className="chapter" id="paiute">
      <div className="chapter__kicker"><span className="n">06</span> The Southern Paiute</div>
      <h2 className="chapter__title"><em>Mukuntuweap</em> — straight-up land.</h2>
      <p className="chapter__lede">
        By 1200 CE, Numic-speaking Southern Paiute bands had arrived in the Zion region.
        They are still here. Their relationship with the canyon — spiritual, economic,
        and specific — has continued unbroken for eight centuries.
      </p>
      <div className="split split--asymmetric">
        <div>
          <Figure src="southern-paiute-historical" variant="portrait"
            caption="Southern Paiute family, late 19th century. Historical photograph from the Powell expedition era."
            credit="The Nuwuvi" />
        </div>
        <div className="prose">
          <p>
            The Southern Paiute — <em>Nuwuvi</em> in their own language, meaning
            "the people" — moved into the eastern Great Basin and Colorado Plateau
            fringes around 1100–1300 CE, probably from the west. They spoke (and
            speak) a Numic language in the Uto-Aztecan family — related more
            closely to Hopi than to the languages of the Puebloan groups they
            partially replaced.
          </p>
          <p>
            The Paiute organization was band-based, not tribal. Each band occupied
            a defined territory with specific water sources, pine-nut groves, deer
            grounds, and farming strips. The Zion region was shared by at least
            two bands — the Tonaquint (along the Virgin), and the Shivwits (to the
            west). Their seasonal round integrated the canyon intimately: pine nuts
            in fall from the Markagunt above, winter game in the sheltered canyon,
            spring agriculture (corn, squash, amaranth, winter wheat they picked
            up from Puebloan neighbors) along the river.
          </p>
          <p>
            Paiute names for features in the park survive in several forms.
            The canyon itself was <em>Mukuntuweap</em> — "straight-up land," a
            direct reference to the vertical walls. The Great White Throne and
            several side canyons had specific spiritual associations. Some were
            taboo to enter after dark; at least one was understood as the dwelling
            place of <em>Waiko'tsuguskaip</em>, a cannibalistic spirit whose name
            translates roughly as "man-eater of the canyons." When Nephi Johnson
            asked his Paiute guides to help him enter the canyon in 1858, their
            warnings against camping overnight were specific and serious.
          </p>
          <h3>The 19th century disaster</h3>
          <p>
            The Paiute population of the Zion area before European contact was
            probably 5,000–8,000 people in the broader region. By 1900, after
            forty years of Mormon settlement and federal policy, it was below 800.
            The reasons were grim and familiar: smallpox and measles epidemics;
            systematic conversion of their key water sources and farming benches
            to Mormon settler use; the slow asphyxiation of the seasonal-round
            economy by fenced livestock.
          </p>
          <p>
            Today the Paiute Indian Tribe of Utah, federally reconstituted in 1980
            after an earlier termination era, maintains active stewardship
            relationships with the National Park Service. Ethnographic surveys by
            the tribe in the 1990s and 2000s have recovered and re-mapped hundreds
            of named places, plant-use sites, and ceremonial areas within Zion —
            some of which are now protected from park development as a result.
          </p>
        </div>
      </div>
      <Pullquote cite="Traditional Paiute description recorded in ethnographic surveys">
        The canyon has its own mind. You ask permission before you enter. You do not
        camp where you were not invited.
      </Pullquote>
    </section>
  );
}

function ChapterSettlement() {
  return (
    <section className="chapter" id="settlement">
      <div className="chapter__kicker"><span className="n">07</span> Mormon Settlement</div>
      <h2 className="chapter__title">Cotton, tobacco, and <em>cathedrals of stone</em>.</h2>
      <p className="chapter__lede">
        In 1858, Mormon scouts entered Zion Canyon looking for farmland. Within
        fifteen years, homesteads lined the canyon floor, cotton was growing under
        the Watchman, and a biblical place-name had stuck.
      </p>
      <div className="split">
        <div className="prose">
          <p>
            Brigham Young's expansion strategy for the Utah Territory was systematic:
            identify a watershed, send scouts, send settlers, establish a toehold.
            In the 1850s, the Cotton Mission sent Mormon families south to the warm
            lower valleys of the Virgin River drainage — "Utah's Dixie" — to grow
            crops that couldn't survive further north. The canyon that would become
            Zion sat at the extreme upstream edge of this effort.
          </p>
          <p>
            <strong>Nephi Johnson</strong>, a young Mormon scout and Paiute-language
            speaker, was the first Euro-American documented inside Zion Canyon. In
            November 1858, guided by Paiute informants (who warned him vigorously
            about entering), he rode a horse up the canyon as far as the Temple of
            Sinawava — the spot where the canyon narrows into the Narrows and horse
            travel ends. His report was what Young wanted to hear: arable floor,
            water, year-round shelter.
          </p>
          <p>
            <strong>Isaac Behunin</strong> homesteaded the canyon floor in 1863,
            planting corn, tobacco, and fruit trees on a bench near the modern
            Zion Lodge. Local tradition — well-sourced but not definitively
            documented — credits Behunin with giving the canyon its biblical name.
            The story goes that Behunin, viewing the towering walls, said "A man
            can worship God among these great cathedrals as well as in any
            man-made church; this is Zion."
          </p>
          <p>
            By 1875, a half-dozen Mormon families were farming inside the canyon.
            The community of Springdale took shape at the mouth. Upstream, the
            settlements of Grafton and Rockville held on against flash floods that
            repeatedly destroyed their diversion dams. Grafton was abandoned multiple
            times and finally given up after 1907 — its ghost buildings still stand,
            and are among the most photographed pioneer structures in the West.
          </p>
          <h3>Life in the canyon</h3>
          <p>
            Mormon settlers made the canyon productive under difficult constraints.
            Soils were thin; floods unpredictable; and the growing season, though
            warm, was limited by the high walls shading the canyon floor. The river
            was diverted via hand-cut ditches for irrigation. Cotton, the keystone
            crop of Utah's Dixie, had mixed success in Zion — too shaded, too prone
            to flood. The crop that actually flourished was the humble fruit tree,
            and the canyon became famous for its apricots, peaches, and apples well
            into the 1920s.
          </p>
          <p>
            The sandstone cliffs, for their part, were treated with an interesting
            mix of reverence and pragmatism. The Mormon settlers named features in
            biblical terms — the Three Patriarchs, the Great White Throne, the Court
            of the Patriarchs, Angels Landing, Mount Moroni — and then, in a move
            that would be unthinkable today, began logging the forest off the top
            of the East Rim and hauling the lumber down a two-thousand-foot gravity
            cable (see: <em>Cable Mountain</em>).
          </p>
        </div>
        <div>
          <Figure src="mormon-pioneers-virgin-river" variant="portrait"
            caption="Mormon pioneer settlement along the Virgin River, late 19th century. Grafton and Rockville were similar."
            credit="Dixie Mission" />
          <Figure src="nephi-johnson-or-isaac-behunin" variant="portrait"
            caption="A Mormon pioneer of the southern Utah mission era. Nephi Johnson portraits are rare; many early scouts sat for only one daguerreotype in their lives."
            credit="The first visitor" />
          <Fact label="Tobacco">
            One of the first crops grown in Zion Canyon was not corn or cotton but
            tobacco — tried in the 1870s as a high-value export. It grew, but never
            made money; the canyon's shade and limited acreage kept yields below
            break-even.
          </Fact>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { ChapterPaleo, ChapterArchaic, ChapterPaiute, ChapterSettlement });
