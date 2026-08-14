/* Route 66 Market — Premium Spirits data
   Sourced from the store's actual inventory listing + researched from official
   distillery/brand sites and reputable spirits publications. No prices; no
   invented facts. See /assets/img/spirits/raw/ research notes for full sourcing. */

const SPIRITS_DATA = [
  {
    id: "blantons-original-single-barrel",
    name: "Blanton's Original Single Barrel",
    brand: "Blanton's · Buffalo Trace Distillery",
    category: "Bourbon",
    tag: "Single Barrel",
    region: "Frankfort, Kentucky, USA",
    featured: true,
    image: "assets/img/spirits/blantons-original-single-barrel.png",
    alt: "Blanton's Original Single Barrel bourbon bottle with horse-and-jockey stopper",
    history: [
      "Blanton's holds a genuine “first” in bourbon history: created in 1984 as the first bourbon ever bottled and sold as a single barrel product, named for Colonel Albert B. Blanton, who worked at the distillery for decades and eventually became its president.",
      "Every bottle comes from a single barrel aged in Warehouse H, Buffalo Trace's only metal-clad rickhouse, whose bigger temperature swings are credited with more dynamic maturation. Made from the distillery's higher-rye Mash Bill #2 and bottled at 93 proof, each bottle is hand-dumped, hand-bottled, and hand-labeled.",
      "The horse-and-jockey stopper is the bottle's signature: there are eight different designs, each capturing a different stage of a horse race, and the letters across all eight spell out “BLANTONS” — assigned at random, which has made the stoppers a collectible in their own right."
    ]
  },
  {
    id: "george-t-stagg",
    name: "George T. Stagg",
    brand: "Buffalo Trace Antique Collection",
    category: "Bourbon",
    tag: "Barrel Proof",
    region: "Frankfort, Kentucky, USA",
    featured: true,
    image: "assets/img/spirits/george-t-stagg.png",
    alt: "George T. Stagg barrel proof bourbon bottle",
    history: [
      "Named for George Thomas Stagg, a whiskey salesman who rose to lead the distillery now known as Buffalo Trace after the Civil War — the operation was renamed in his honor in 1904, decades before it became Buffalo Trace.",
      "The bourbon carrying his name is the flagship heavyweight of the annual Buffalo Trace Antique Collection, one of the most sought-after releases among collectors. Aged at least 15 years in new charred oak, it's bottled straight from the barrel — uncut and unfiltered — so its proof shifts release to release depending on how the whiskey concentrated over its long sleep in the rickhouse.",
      "Expect a powerhouse pour: toffee, dark chocolate, vanilla, and molasses, all at full barrel strength."
    ]
  },
  {
    id: "eh-taylor-barrel-proof",
    name: "E.H. Taylor, Jr. Barrel Proof",
    brand: "Colonel E.H. Taylor · Buffalo Trace Distillery",
    category: "Bourbon",
    tag: "Cask Strength",
    region: "Frankfort, Kentucky, USA",
    featured: true,
    image: "assets/img/spirits/eh-taylor-barrel-proof.png",
    alt: "E.H. Taylor Jr. Barrel Proof bourbon bottle",
    history: [
      "This line honors Colonel Edmund Haynes Taylor, Jr., a genuinely pivotal figure in bourbon history. Taylor built Buffalo Trace's original distillery in the 1870s, pioneered temperature-controlled aging warehouses, and personally lobbied Congress for the Bottled-in-Bond Act of 1897 — the first federal consumer-protection law for American whiskey.",
      "Barrel Proof is the boldest expression in his namesake collection: bottled straight from hand-selected barrels with no water added and no chill filtration, so proof varies release to release and typically lands well over 125. It's whiskey the way it would have tasted before proof reduction was standard practice — bigger, spicier, and more concentrated, with cooked berries, rich caramel, and a long spice-and-oak finish."
    ]
  },
  {
    id: "wl-weller-cypb",
    name: "W.L. Weller C.Y.P.B.",
    brand: "W.L. Weller · Buffalo Trace Distillery",
    category: "Bourbon",
    tag: "Wheated",
    region: "Frankfort, Kentucky, USA",
    featured: true,
    image: "assets/img/spirits/wl-weller-cypb.png",
    alt: "W.L. Weller C.Y.P.B. wheated bourbon bottle",
    history: [
      "W.L. Weller is one of the foundational names in wheated bourbon — using wheat instead of rye as the secondary grain, a lineage that also runs through the Pappy Van Winkle family history.",
      "C.Y.P.B. (Craft Your Perfect Bourbon) has an unusually democratic origin: in 2015, Buffalo Trace launched an interactive site where visitors could choose their own hypothetical recipe, warehouse placement, age, and proof. Over two years, more than 100,000 people weighed in — and the distillery built a real bourbon from the most popular combination: a wheated recipe, aged on the highest warehouse floors, bottled at 95 proof.",
      "Released as one small batch per year, it was named both Best Kentucky Bourbon and World's Best Bourbon at the 2021 World Whiskies Awards."
    ]
  },
  {
    id: "old-fitzgerald-bib-9yr",
    name: "Old Fitzgerald Bottled in Bond, 9 Year",
    brand: "Old Fitzgerald · Heaven Hill Distillery",
    category: "Bourbon",
    tag: "Bottled in Bond",
    region: "Kentucky, USA",
    featured: true,
    image: "assets/img/spirits/old-fitzgerald-bottled-in-bond-9yr.png",
    alt: "Old Fitzgerald Bottled in Bond 9 Year decanter-style bourbon bottle",
    history: [
      "First registered in 1884, Old Fitzgerald is one of the few pre-Prohibition bourbon names still on shelves today. The brand passed through several owners over the 20th century — including a stretch under Julian “Pappy” Van Winkle — before Heaven Hill Distillery acquired it in 1999.",
      "This bottle comes from Heaven Hill's Bottled-in-Bond Decanter Series, released each spring and fall in packaging inspired by the ornate 1950s Old Fitzgerald diamond decanter. It's a wheated bourbon — wheat instead of rye as the secondary grain, for a softer, sweeter profile — aged 9 years and bottled at exactly 100 proof to meet the federal Bottled-in-Bond standard: one distillery, one season, at least four years in a bonded warehouse, water and nothing else added.",
      "Expect brown sugar, molasses, butterscotch, and baking spice, with a long, warm finish."
    ]
  },
  {
    id: "joseph-magnus-bourbon",
    name: "Joseph Magnus Bourbon",
    brand: "Jos. A. Magnus & Co.",
    category: "Bourbon",
    tag: "Triple-Cask Finish",
    region: "Washington, D.C. heritage · Kentucky-Indiana sourced",
    featured: true,
    image: "assets/img/spirits/joseph-magnus-bourbon.png",
    alt: "Joseph Magnus Bourbon bottle",
    history: [
      "The name comes from Joseph Magnus, who ran a whiskey business in Washington, D.C. around the turn of the 20th century. In 2007, a descendant found a sealed, century-old bottle of the original Joseph Magnus whiskey among family memorabilia — a discovery that inspired the modern founders to relaunch the brand.",
      "The signature move is triple-cask finishing: straight bourbon married across Oloroso sherry, Pedro Ximénez sherry, and cognac casks, bottled at 100 proof. The result layers orange citrus, dried dark fruit, and vanilla over the base bourbon character, and has picked up multiple competition medals, including Double Gold at the San Francisco World Spirits Competition."
    ]
  },
  {
    id: "jeffersons-ocean-aged-at-sea",
    name: "Jefferson's Ocean Aged at Sea",
    brand: "Jefferson's Bourbon",
    category: "Bourbon",
    tag: "Ocean-Finished",
    region: "Kentucky-sourced · finished at sea",
    featured: true,
    image: "assets/img/spirits/jeffersons-ocean-aged-at-sea.png",
    alt: "Jefferson's Ocean Aged at Sea bourbon bottle",
    history: [
      "Founded in 1997 by Trey Zoeller, Jefferson's built its reputation on unconventional finishing experiments. Ocean Aged at Sea is the standout: the idea reportedly came to Zoeller in 2008 aboard a research vessel, watching whiskey rock in a glass and wondering what constant motion would do to a full barrel.",
      "Mature bourbon is loaded into barrels and sent on ocean voyages — a typical trip covers more than 25 ports across five continents and crosses the equator multiple times. The nonstop rocking keeps the whiskey in far more active contact with the wood than a still rickhouse, while swings in temperature and humidity add further maturation.",
      "The result is a 90-proof bourbon with the usual butterscotch and brown sugar character, plus a briny, sea-salt edge that land-aged bourbon doesn't develop. It has won Double Gold at the New York International Spirits Competition and Gold at the San Francisco World Spirits Competition."
    ]
  },
  {
    id: "don-julio-1942",
    name: "Don Julio 1942",
    brand: "Don Julio",
    category: "Tequila",
    tag: "Añejo",
    region: "Jalisco, Mexico",
    featured: true,
    image: "assets/img/spirits/don-julio-1942.jpg",
    alt: "Don Julio 1942 Anejo tequila bottle",
    history: [
      "Don Julio González founded his distillery in the highlands of Jalisco in 1942 — the year that gives this expression its name — starting with borrowed money and a personal conviction about how tequila should be made.",
      "Aged a minimum of 24 months in ex-bourbon American white oak, well beyond the legal minimum for an añejo, 1942 is produced in small batches from 100% Blue Weber agave. The extended aging brings more color, body, and oak character — caramel, vanilla, and roasted agave — and has made it one of the tequila category's original prestige bottles."
    ]
  },
  {
    id: "hennessy-xo",
    name: "Hennessy X.O",
    brand: "Hennessy",
    category: "Cognac",
    tag: "X.O",
    region: "Cognac, France",
    featured: true,
    image: "assets/img/spirits/hennessy-xo.png",
    alt: "Hennessy X.O cognac decanter",
    history: [
      "Created in 1870 by Maurice Hennessy for his own circle of friends and family, X.O is widely credited as the first cognac ever designated “Extra Old” — the X.O category itself takes its name from this blend, not the other way around.",
      "The blend draws on more than 100 individually selected eaux-de-vie from across the four Cognac crus, some aged for decades before blending. The distinctive pear-shaped decanter was commissioned as a deliberate departure from the traditional flat-sided cognac bottle of its era, and the current bottle still echoes that original design."
    ]
  },
  {
    id: "remy-martin-xo",
    name: "Rémy Martin XO",
    brand: "Rémy Martin",
    category: "Cognac",
    tag: "Fine Champagne XO",
    region: "Cognac, France",
    featured: true,
    image: "assets/img/spirits/remy-martin-xo.png",
    alt: "Rémy Martin XO cognac bottle",
    history: [
      "Rémy Martin has operated since 1724, and the house holds itself to an unusually strict standard: it produces exclusively “Fine Champagne” cognac, meaning its eaux-de-vie come only from the two most prized crus in the region — Grande Champagne and Petite Champagne — roughly an 85/15 blend. Most cognac houses draw from a much wider mix of crus.",
      "XO is a blend of up to 400 different eaux-de-vie assembled by the house's Cellar Master, a lineage that includes Pierrette Trichet, who in 2003 became the first woman appointed Cellar Master at a major cognac house. Under Cognac appellation rules, any XO must be aged a minimum of 10 years — Rémy Martin notes some components of this blend run considerably older."
    ]
  },

  /* ---- Whiskey & Bourbon (category, non-featured) ---- */
  {
    id: "eh-taylor-bottled-in-bond",
    name: "E.H. Taylor, Jr. Bottled in Bond",
    brand: "Colonel E.H. Taylor · Buffalo Trace Distillery",
    category: "Bourbon",
    tag: "Bottled in Bond",
    region: "Frankfort, Kentucky, USA",
    featured: false,
    image: "assets/img/spirits/eh-taylor-bottled-in-bond.png",
    alt: "E.H. Taylor Jr. Bottled in Bond bourbon bottle",
    history: [
      "Part of the same namesake collection as Barrel Proof, Bottled in Bond is the expression most directly tied to Colonel Taylor's own legacy — literally bottled to the 100-proof, single-season, single-distillery standard he fought Congress to establish in 1897.",
      "Built on Buffalo Trace's low-rye Mash Bill #1 and aged at least four years in a federally bonded warehouse, it carries caramel corn sweetness, butterscotch, and licorice, finishing with soft pepper and tobacco spice."
    ]
  },
  {
    id: "basil-haydens",
    name: "Basil Hayden's",
    brand: "Basil Hayden's · Jim Beam",
    category: "Bourbon",
    tag: "High-Rye",
    region: "Clermont, Kentucky, USA",
    featured: false,
    image: "assets/img/spirits/basil-haydens.png",
    alt: "Basil Hayden's Kentucky Straight Bourbon bottle",
    history: [
      "Created in 1992 by Booker Noe — Jim Beam's sixth-generation master distiller — as part of the original Small Batch Bourbon Collection. It's named for Meredith Basil Hayden, Sr., a Maryland-born distiller who settled in Kentucky around 1792 and became known for an unusually high-rye mash bill.",
      "In tribute, Noe built this bourbon on the same high-rye recipe used for Old Grand-Dad. That extra rye gives Basil Hayden's a lighter body and more delicate mouthfeel than most straight bourbons, with peppermint and baking spice over the usual caramel and vanilla — bottled at 80 proof, the lowest in the Small Batch Collection."
    ]
  },
  {
    id: "knob-creek-18-year",
    name: "Knob Creek 18 Year",
    brand: "Knob Creek · Jim Beam",
    category: "Bourbon",
    tag: "18 Years Aged",
    region: "Clermont, Kentucky, USA",
    featured: false,
    image: "assets/img/spirits/knob-creek-18-year.png",
    alt: "Knob Creek 18 Year Old Small Batch bourbon bottle",
    history: [
      "Knob Creek launched in 1992 as the flagship of Jim Beam's new Small Batch Bourbon Collection, built to revive pre-Prohibition-style, full-flavored bourbon. Three decades later, in 2022, the brand marked its 30th anniversary by releasing its oldest expression yet.",
      "Matured in Kentucky rackhouses for 18 years — more than twice as long as the standard Knob Creek — this limited release takes on deep copper color and notes of caramelized oak, vanilla, and baking spice that only come with extended aging. Bottled at Knob Creek's standard 100 proof."
    ]
  },
  {
    id: "angels-envy-port-finish",
    name: "Angel's Envy Port Wine Barrel Finish",
    brand: "Angel's Envy",
    category: "Bourbon",
    tag: "Port Finished",
    region: "Louisville, Kentucky, USA",
    featured: false,
    image: "assets/img/spirits/angels-envy-port-finish.png",
    alt: "Angel's Envy Port Wine Barrel Finished bourbon bottle",
    history: [
      "Founded in 2010 by Lincoln Henderson — a Kentucky Bourbon Hall of Fame master distiller — and his son Wes, Angel's Envy built its identity on an idea that was unusual for bourbon at the time: finishing fully matured whiskey in secondary wine barrels. Their first fill, a ruby port cask, went in that August; the finished bourbon reached shelves in March 2011.",
      "The brand's name nods to the “angel's share” — the whiskey lost to evaporation during aging — with Henderson reportedly joking that after tasting the port-finished result, they'd finally gotten the better deal on the angels. The finish layers in raisin, maple syrup, toasted nuts, and a touch of Madeira."
    ]
  },
  {
    id: "elijah-craig-toasted-barrel",
    name: "Elijah Craig Toasted Barrel",
    brand: "Elijah Craig · Heaven Hill Distillery",
    category: "Bourbon",
    tag: "Twice-Barreled",
    region: "Kentucky, USA",
    featured: false,
    image: "assets/img/spirits/elijah-craig-toasted-barrel.png",
    alt: "Elijah Craig Toasted Barrel bourbon bottle",
    history: [
      "The Elijah Craig name honors the Baptist preacher and distiller popularly credited as the first to age whiskey in charred oak barrels in 1789 — a claim historians debate, but one Heaven Hill has built the brand's identity around.",
      "Toasted Barrel takes the brand's award-winning Small Batch and gives it a second act: after full maturation, it's transferred into a custom second barrel — built in partnership with Independent Stave Company from oak air-dried 18 months, then toasted rather than charred. That toasting adds a different layer of sweet oak, caramel, and baking spice, along with milk chocolate and a hint of smoke. It has won gold medals at the International Spirits Challenge and San Francisco World Spirits Competition."
    ]
  },
  {
    id: "michters-us1",
    name: "Michter's US*1 Small Batch",
    brand: "Michter's Distillery",
    category: "Bourbon",
    tag: "Small Batch",
    region: "Louisville, Kentucky, USA",
    featured: false,
    image: "assets/img/spirits/michters-us1.jpg",
    alt: "Michter's US*1 Small Batch bourbon bottle",
    history: [
      "Michter's traces its roots to a Pennsylvania distilling operation dating back to the 1750s. After that original operation closed in the 1980s, Joseph J. Magliocco revived the brand in the early 1990s and later built a new distillery in Louisville, Kentucky, where the whiskey is made today.",
      "US*1 Small Batch is produced in genuinely small batches — a maximum of 20 barrels, well below what “small batch” means for many larger producers — so no single off barrel can be hidden in a larger blend. The whiskey enters the barrel at a lower-than-industry-standard proof, an approach Michter's says draws more flavor from the wood at a gentler pace."
    ]
  },
  {
    id: "weller-antique-107",
    name: "W.L. Weller Antique 107",
    brand: "W.L. Weller · Buffalo Trace Distillery",
    category: "Bourbon",
    tag: "Wheated · 107 Proof",
    region: "Frankfort, Kentucky, USA",
    featured: false,
    image: "assets/img/spirits/weller-antique-107.png",
    alt: "W.L. Weller Antique 107 bourbon bottle",
    history: [
      "The Weller name traces to William Larue Weller, a 19th-century Kentucky distiller credited as one of the first to use wheat instead of rye as a bourbon's secondary grain — a softer, rounder style whose lineage also runs through Buffalo Trace's own Pappy Van Winkle line.",
      "Antique 107 is the highest-proof, most robust expression in the standard Weller range, bottled at 107 proof and marketed by Buffalo Trace as “The Original Wheated Bourbon” — a direct continuation of Weller's 1800s approach, produced today at Buffalo Trace Distillery in Frankfort."
    ]
  },
  {
    id: "eagle-rare-12-year",
    name: "Eagle Rare Aged 12 Years",
    brand: "Eagle Rare · Buffalo Trace Distillery",
    category: "Bourbon",
    tag: "Single Barrel",
    region: "Frankfort, Kentucky, USA",
    featured: false,
    image: "assets/img/spirits/eagle-rare-12-year.png",
    alt: "Eagle Rare Aged 12 Years bourbon bottle",
    history: [
      "Eagle Rare traces back to 1975, originally produced at the old Seagram's-owned Old Prentice Distillery in Lawrenceburg, Kentucky. Production moved to what's now Buffalo Trace in 1989, where the whiskey was refined into the smoother expression that built the brand's reputation as an exceptional value in aged bourbon.",
      "In June 2025, Buffalo Trace expanded the lineup with this permanent 12 Year expression — built from Mash Bill #1, aged a minimum of 12 years, and bottled at 95 proof, a step up from the classic 10 Year that remains in the range alongside it."
    ]
  },
  {
    id: "kentucky-owl-confiscated",
    name: "Kentucky Owl Confiscated",
    brand: "Kentucky Owl",
    category: "Bourbon",
    tag: "Blended Straight Bourbon",
    region: "Bardstown, Kentucky, USA",
    featured: false,
    image: "assets/img/spirits/kentucky-owl-confiscated.png",
    alt: "Kentucky Owl Confiscated bourbon bottle",
    history: [
      "Kentucky Owl was founded in 1879 by C.M. Dedman. As Prohibition approached, the U.S. government seized roughly $40 million worth of Dedman's aging barrels under the pretense of “safekeeping” — barrels reportedly later lost to fire and never seen again. The brand sat dormant for nearly a century until Dedman's great-great-grandson, Dixon Dedman, revived it in 2014.",
      "Confiscated, released in 2019, is named directly for that Prohibition-era seizure and serves as Kentucky Owl's standard expression — the first made available in all 50 states, where earlier releases were small, limited batches."
    ]
  },

  /* ---- Premium Tequila (category, non-featured) ---- */
  {
    id: "don-julio-anejo",
    name: "Don Julio Añejo",
    brand: "Don Julio",
    category: "Tequila",
    tag: "Añejo",
    region: "Jalisco, Mexico",
    featured: false,
    image: "assets/img/spirits/don-julio-anejo.jpg",
    alt: "Don Julio Anejo tequila bottle",
    history: [
      "Don Julio's core, standard Añejo sits between the brand's Reposado and its 1942 tribute bottling. The house says it was “among the first to age tequilas beyond standard regulations,” positioning extended barrel time as a founding-era point of difference, not a recent addition.",
      "Aged 18+ months in ex-bourbon American white oak and made from 100% Blue Weber agave, it balances agave, wood, and vanilla — citrus and caramel on the nose, cooked agave, wild honey, and oak-infused butterscotch on the palate."
    ]
  },
  {
    id: "casamigos-cristalino-reposado",
    name: "Casamigos Cristalino Reposado",
    brand: "Casamigos",
    category: "Tequila",
    tag: "Cristalino",
    region: "Jalisco, Mexico",
    featured: false,
    image: "assets/img/spirits/casamigos-cristalino-reposado.png",
    alt: "Casamigos Cristalino Reposado tequila bottle",
    history: [
      "Casamigos was founded in 2013 by George Clooney, Rande Gerber, and Mike Meldman, who were building neighboring vacation homes in Cabo San Lucas and wanted a tequila that didn't need salt or lime to mask the taste. They reportedly worked through roughly 700 recipe iterations over nearly two years before landing on a final formula — originally just for themselves and friends, which is where the name (roughly, “house of friends”) comes from.",
      "Cristalino Reposado starts as a standard barrel-aged reposado, then is charcoal-filtered to strip out the color the wood imparted, leaving a clear spirit that keeps some oak character while presenting like a blanco. It's twice-distilled from 100% Blue Weber agave grown in Jalisco's red clay soil."
    ]
  },

  /* ---- Cognac (category, non-featured) ---- */
  {
    id: "dusse-xo",
    name: "D'USSÉ XO",
    brand: "D'USSÉ",
    category: "Cognac",
    tag: "X.O",
    region: "Cognac, France",
    featured: false,
    image: "assets/img/spirits/dusse-xo.png",
    alt: "D'USSE XO cognac bottle",
    history: [
      "D'USSÉ launched in 2012 as a joint venture between Jay-Z and Bacardi, with the goal of setting a new standard for cognac. The blend was conceived by cellar master Michel Casavecchia at Château de Cognac, a roughly 200-year-old production house the brand calls one of the oldest in the region.",
      "Eaux-de-vie are aged a minimum of ten years in French oak at Château de Cognac, whose riverside location gives both humid and dry cellar environments that shape the aging character differently across barrels — resulting in notes of ripe blackberry and apricot with dark chocolate and walnut."
    ]
  }
];
