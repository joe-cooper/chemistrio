/* =========================================================
   CONTENT DATA
   Add a simulation: add an object to `simulations`.
     - topic groups it into a collapsible category. The categories
       appear on the sims page in the order given by `topicOrder`
       below; any topic missing from that list is appended after the
       listed ones, in the order it first appears in `simulations`.
     - file: path to your simulation's HTML (leave "" for a placeholder)
     - added: "YYYY-MM-DD" the sim was published (optional). Shows a
       "New" badge next to it on the sims list and home page for
       NEW_BADGE_DAYS days afterwards, then stops on its own — no
       need to remember to remove a flag later.
     - tour: true to show a "Take the tour" button in the viewer bar
       for a simulation that calls ChemTour.init(...) in its own
       script (see assets/js/tour.js).
     - seoTitle: a shorter stand-in for `title`, used only in the
       <title> tag that scripts/build-seo-pages.js generates. Set it
       when the real title would push that tag past ~60 characters
       and get truncated in search results; the on-page heading and
       the site's own lists always use `title`. The build prints a
       warning listing any titles that are still over.
     - notes: path to a Markdown file with teaching notes for the
       viewer's "Teaching notes" panel (leave "" to hide the panel).
       LaTeX is supported inside notes files: use $...$ for inline
       maths and $$...$$ for display maths.
       For a question with its answer hidden behind a "show answer"
       toggle, write plain HTML directly in the .md file:
         <details class="qa">
         <summary>Show answer</summary>

         The answer, in **Markdown** with $LaTeX$ if needed.

         </details>
       The blank lines around the answer are required — they're what
       makes the Markdown parser treat that line as its own paragraph
       (and so still render bold/italic/maths) instead of swallowing
       it as part of the raw <details> HTML.
   Add a quiz: add an object to `quizzes`. Same fields as a
   simulation (id, title, topic, level, desc, file, optional seoTitle,
   featured and added), minus notes and tour. The file is a self-contained page
   like a simulation's, kept under simulations/quizzes/ rather than
   quizzes/: /quizzes/<id> is the quiz's route, and a quizzes/<id>.html
   beside it would be served in its place.
   Add a resource: add an object to `resources`.
     - file: path to the PDF (leave "" to disable the download link)
     - url: link to an external website instead of a file — opens in a
       new tab rather than downloading. If both are set, url wins.
       e.g. { title:"RSC Periodic Table", type:"Website", desc:"...",
              url:"https://www.rsc.org/periodic-table" }
   ========================================================= */

// Order of the collapsible topic categories on the sims page. The
// first one is opened by default. A topic not listed here still shows
// up, after these, so a typo can't hide a simulation.
const topicOrder = [
  "Kinetic Theory of Matter",
    "Atomic Structure",
    "Periodic Table",
    "Chemical Analysis",
      "Bonding & Structure",
        "Organic",
        "Acids & Bases",
  "Rates/Kinetics",
  "Equilibrium",



  "Quantum",

];

const simulations = [
  { id:"phase-transitions-sim", title:"State Changes", topic:"Kinetic Theory of Matter", level:"GCSE",
    desc:"Simulations of particles and their state changes.", featured:true, file:"/simulations/phase-transitions-sim.html", notes:"/simulations/notes/phase-transitions-sim.md", tour:true },
  { id:"rates-collision-sim", title:"Collision Theory", topic:"Rates/Kinetics", level:"GCSE",
    desc:"How concentration, temperature and surface area affect the rate of reaction shown using collision theory", file:"/simulations/rates-collision-sim.html",
    notes:"/simulations/notes/rates-collision-sim.md" },
  { id:"maxwell-boltzmann", title:"Maxwell–Boltzmann Distribution", topic:"Rates/Kinetics", level:"A-level",
    desc:"Distribution of molecular speeds and how it shifts with temperature.", file:"/simulations/mb-sim.html",
    notes:"/simulations/notes/maxwell-boltzmann.md" },

  // { id:"rates-collision", title:"Collision Theory & Rates", topic:"Kinetics", level:"GCSE",
  //   desc:"How concentration, temperature and catalysts affect the rate of reaction.", featured:false, file:"", notes:"" },
  { id:"eqm-sim", title:"Chemical Equilibrium", topic:"Equilibrium", level:"A-level",
    desc:"See how concentrations, rates and the reaction quotient change over time for different equilibria. Allows the equilibrium to be disturbed to see how it is restored.", file:"/simulations/eqm-sim.html", notes:"" },
  // { id:"le-chatelier", title:"Le Chatelier's Principle", topic:"Equilibrium", level:"A-level",
  //   desc:"Shift a reversible reaction by changing pressure, concentration and temperature.", featured:false, file:"", notes:"" },
  { id:"diffusion-tube-sim", title:"HCl and NH3 Diffusion Tube", topic:"Kinetic Theory of Matter", level:"GCSE",
    desc:"Animated diffusion tube for the reaction between hydrogen chloride and ammonia. Temperature, air particles and reactant particles can be adjusted.", file:"/simulations/diffusion-tube-sim.html", notes:"/simulations/notes/diffusion-tube-sim.md" },
  { id:"brownian-motion-sim", title:"Brownian Motion", topic:"Kinetic Theory of Matter", level:"GCSE",
    desc:"Brown's 1827 experiment of a pollen grain moving on the surface of water.", file:"/simulations/brownian-motion-sim.html", notes:"/simulations/notes/brownian-motion-sim.md", added:"2026-08-04" },
  { id:"covalent-bonding-sim", title:"Covalent Bonding", topic:"Bonding & Structure", level:"GCSE",
    desc:"Drag atoms together to share electrons and build simple molecules. Dot-and-cross diagrams form as the outer shells overlap, and each atom stops bonding once its outer shell is full.", file:"/simulations/covalent-bonding-sim.html", notes:"", added:"2026-09-19" },
  { id:"giant-structures-sim", title:"Simple Molecules and Giant Structures", seoTitle:"Molecules vs Giant Structures", topic:"Bonding & Structure", level:"GCSE",
    desc:"A simple 2D illustration of the difference between simple and giant structures. Zoom out from a single particle to a whole crystal, side by side, and follow the connections between particles through the lattice.", file:"/simulations/giant-structures-sim.html", notes:"", added:"2026-09-13" },
  { id:"molecule-shapes-sim", title:"Shapes of Molecules (VSEPR)", topic:"Bonding & Structure", level:"A-level",
    desc:"Shapes of simple molecules up to six electron pairs. Electron pairs can be moved to show their repulsion. Bond angles and geometries calculated using VSEPR theory.", featured:true, file:"/simulations/molecule-shapes-sim.html",
    notes:"/simulations/notes/molecule-shapes-sim.md", added:"2026-08-06", tour:true },
  { id:"ph-curve-sim", title:"Acid–Base Titration", topic:"Acids & Bases", level:"A-level",
    desc:"Run a virtual titration for a range of acids, alkalis and indicators, and plot the pH curve.", featured:true, file:"/simulations/ph-curve-sim.html",
    notes:"/simulations/notes/ph-curve-sim.md", added:"2026-07-24" },
  { id:"buffer-sim", title:"Buffer Solutions", topic:"Acids & Bases", level:"A-level",
    desc:"Add acid or base to a buffer and compare it with water and with an unbuffered solution.", file:"/simulations/buffer-sim.html",
    notes:"/simulations/notes/buffer-sim.md", added:"2026-07-27", tour:true },
  { id:"weak-acid-sim", title:"Weak Acid pH — Approximation vs Exact", seoTitle:"Weak Acid pH Calculations", topic:"Acids & Bases", level:"A-level",
    desc:"Compare the simplifying assumption [H+]=[A-], [HA]=[HA]0 against the exact pH for a weak acid. Ka and acid concentration can be varied.", file:"/simulations/weak-acid-sim.html",
    notes:"/simulations/notes/weak-acid-sim.md", added:"2026-07-27" },
    { id:"curly-arrows-sim", title:"Organic Mechanisms", topic:"Organic", level:"A-Level",
    desc:"Interactive diagrams of organic reaction mechanisms on the A-Level syllabus and beyond. Shows the actual products for incorrect arrows.", featured:true, file:"/simulations/curly-arrows-sim.html", notes:"/simulations/notes/curly-arrows-sim.md" },
    { id:"ao-density-sim", title:"Atomic Orbitals Density", seoTitle:"Atomic Orbitals", topic:"Quantum", level:"Pre-University",
    desc:"Density plots of atomic orbitals as electron positions are sampled.", file:"/simulations/ao-density-sim.html",
    notes:"/simulations/notes/ao-density-sim.md" },
    { id:"mo-formation-sim", title:"Molecular Orbital Formation - Hydrogen", seoTitle:"Molecular Orbitals: Hydrogen", topic:"Quantum", level:"Pre-University",
    desc:"Formation of molecular orbitals from two 1s orbitals for hydrogen and helium molecules.", file:"/simulations/mo-formation-sim.html",
    notes:"/simulations/notes/mo-formation-sim.md", added:"2026-07-23" },
    { id:"mo-formation-sp-sim", title:"Molecular Orbital Formation - s and p Orbitals", seoTitle:"Molecular Orbitals: s and p", topic:"Quantum", level:"Pre-University",
    desc:"Formation of molecular orbitals from two 1s and 2p orbitals.", file:"/simulations/mo-formation-sp-sim.html",
    notes:"/simulations/notes/mo-formation-sp-sim.md", added:"2026-07-23" },
    { id:"mo-formation-homonuclear-sim", title:"Molecular Orbital Formation - Homonuclear Diatomic Molecules", seoTitle:"Molecular Orbitals: Homonuclear", topic:"Quantum", level:"Pre-University",
    desc:"Molecular orbital diagrams for H₂ and the Period 2 homonuclear diatomic molecules.", file:"/simulations/mo-formation-homonuclear-sim.html",
    notes:"/simulations/notes/mo-formation-homonuclear-sim.md", added:"2026-07-23" },
    { id:"mo-formation-heteronuclear-sim", title:"Molecular Orbital Formation - Heteronuclear Diatomic Molecules", seoTitle:"Molecular Orbitals: Heteronuclear", topic:"Quantum", level:"Pre-University",
    desc:"Molecular orbital diagrams for Period 2 heteronuclear diatomic molecules.",  file:"/simulations/mo-formation-heteronuclear-sim.html",
    notes:"/simulations/notes/mo-formation-heteronuclear-sim.md", added:"2026-07-24" },
  { id:"madelung-sim", title:"The Madelung Constant", seoTitle:"The Madelung Constant", topic:"Bonding & Structure", level:"Pre-University",
    desc:"Build the Madelung constant up term by term for alternating lattices of ions in one, two and three dimensions. Sum shell by shell, over expanding cubes, or over Evjen's neutral blocks, and see why the order of summation decides whether the series converges at all.", file:"/simulations/madelung-sim.html", notes:"/simulations/notes/madelung-sim.md", added:"2026-10-24" },
  { id:"electronic-structure-sim", title:"Electronic Structure", topic:"Atomic Structure", level:"GCSE",
    desc:"Electron shell diagram for every element up to calcium. Step through the elements one at a time to watch the shells fill by the 2,8,8 rule. The outer shell tells you the group, and electrons can be added or removed to form ions.", file:"/simulations/electronic-structure-sim.html", notes:"", added:"2026-09-20" },
  { id:"electron-config-sim", title:"Electron Configuration", topic:"Atomic Structure", level:"A-level",
    desc:"Orbital energy-level diagram for every element up to krypton. Electrons fill shells, sub-shells and orbitals according to the Aufbau principle and Hund's rule, including the awkward cases. Ions can be built by adding or removing electrons.", file:"/simulations/electron-config-sim.html", notes:"", added:"2026-09-16" },
    { id:"ms-deflection-sim", title:"Mass Spectrometry - Deflection", seoTitle:"Mass Spectrometry - Deflection", topic:"Atomic Structure", level:"A-Level",
    desc:"Simulation of deflection-based mass spectrometry.",  file:"/simulations/ms-deflection-sim.html",
    notes:"", added:"2026-09-16" },
  { id:"periodic-table-sim", title:"Periodic Table Explorer", seoTitle:"Periodic Table Trends", topic:"Periodic Table", level:"GCSE / A-level",
    desc:"Colour the periodic table by ionisation energy, electronegativity, covalent radius, melting point and more, then turn the table into a graph against atomic number or another property. Mark the features exams ask about, compare up to four elements side by side, and open any element for its electron configuration and successive ionisation energies.", file:"/simulations/periodic-table-sim.html",
    notes:"", added:"2026-11-21" },
  { id:"group-1-7-sim", title:"Group 1 and Group 7", topic:"Periodic Table", level:"GCSE",
    desc:"Drop lithium, sodium and potassium into water and record what you see, burn them in oxygen to see their flame colours, and predict what rubidium and caesium would do. Compare the halogens, test displacement reactions between them, and see why reactivity rises down Group 1 but falls down Group 7.", file:"/simulations/group-1-7-sim.html",
    notes:"", added:"2026-11-21" },
  { id:"group-2-7-sim", title:"Group 2 and Group 7", topic:"Periodic Table", level:"A-level",
    desc:"Trends in Group 2 and Group 7 for A-level. Race magnesium to barium in water, compare the solubility of the hydroxides and sulfates, and time the thermal decomposition of carbonates and nitrates. Use cyclohexane to see halogen displacement, test silver halides with ammonia, and watch sulfuric acid oxidise the halide ions.", file:"/simulations/group-2-7-sim.html",
    notes:"", added:"2026-11-21" },
  { id:"tm-complexes-sim", title:"Transition Metal Complexes", topic:"Periodic Table", level:"A-level",
    desc:"Build complexes of transition metal ions and turn them in 3D: octahedral, tetrahedral, square planar and linear. See which light each one absorbs, and how the ligand, the oxidation state and the coordination number change the colour. Then add chloride ions or ammonia to watch ligands swap, and count particles to see why chelates are so stable.", file:"/simulations/tm-complexes-sim.html",
    notes:"", added:"2026-11-22" },
  { id:"crystal-field-sim", title:"Crystal Field Theory", topic:"Periodic Table", level:"Pre-University",
    desc:"See why ligands split the five d orbitals in octahedral, tetrahedral and square planar complexes, with each orbital drawn in 3D among the ligands. Compare high-spin and low-spin arrangements against the pairing energy, watch a Jahn-Teller distortion lower the energy of copper(II), and see why some complexes absorb light 100 000 times more strongly than others.", file:"/simulations/crystal-field-sim.html",
    notes:"", added:"2026-11-22" },
  { id:"ion-tests-sim", title:"Tests for Ions", topic:"Chemical Analysis", level:"GCSE / A-level",
    desc:"Add sodium hydroxide, ammonia, acids, barium chloride and silver nitrate to solutions drop by drop and watch the precipitates form and dissolve. Run flame tests with a spectroscope, see how a skipped step gives a false result, then identify an unknown salt with a limited sample.", file:"/simulations/ion-tests-sim.html",
    notes:"", added:"2026-11-21" },
];

const quizzes = [
  { id:"ionic-formulae", title:"Ionic Formulae", topic:"Formulae & Equations", level:"GCSE",
    desc:"Write the formulae of ionic compounds from their names. GCSE, A-Level and extension ions can be selected.",
    featured:true, file:"/simulations/quizzes/ionic-formulae.html", added:"2026-10-26" },
  { id:"reacting-masses", title:"Reacting Masses", topic:"Amount of Substance", level:"GCSE / A-Level",
    desc:"Work out the mass of one substance that reacts with, or is made from, a given mass of another. Answer step by step or give the final answer only.",
    featured:true, file:"/simulations/quizzes/reacting-masses.html", added:"2026-10-27" },
  { id:"empirical-formulae", title:"Empirical Formulae", topic:"Amount of Substance", level:"GCSE / A-Level",
    desc:"Work out the empirical formula of a compound from the percentage by mass of each element. Answer step by step or give the formula only.",
    file:"/simulations/quizzes/empirical-formulae.html", added:"2026-10-29" },
  { id:"covalent-dot-and-cross", title:"Covalent Dot-and-Cross Diagrams", topic:"Bonding & Structure", level:"GCSE",
    desc:"Complete the dot-and-cross diagram of a named molecule. The atoms are in place; add the shared pairs to each bond and the lone pairs to each atom. Each answer is checked atom by atom for a full outer shell and the right number of its own electrons, with the correct diagram to compare.",
    file:"/simulations/quizzes/covalent-dot-and-cross.html", added:"2026-12-16" },
  { id:"ionic-dot-and-cross", title:"Ionic Dot-and-Cross Diagrams", topic:"Bonding & Structure", level:"GCSE",
    desc:"Draw the dot-and-cross diagram of an ionic compound from its name: how many of each ion, the electrons in each ion's outer shell, and each ion's charge. Each part is marked, with the correct diagram to compare.",
    file:"/simulations/quizzes/ionic-dot-and-cross.html", added:"2026-12-16" },
];

const resources = [
  // { topic:"Formulae & Equations (Edexcel IGCSE)", items:[
  //   { title:"Structured Workbook", type:"PDF", desc:"Worked examples and graded practice.", file:"" },
  //   { title:"Extension Booklet", type:"PDF", desc:"Harder content for stretch and challenge.", file:"" },
  //   { title:"Single-sheet Handout", type:"PDF", desc:"Minimal one-page classroom reference.", file:"" }
  // ]},
  // { topic:"Kinetics", items:[
  //   { title:"Rates of Reaction — Practice Set", type:"PDF", desc:"Exam-style questions on factors affecting rate.", file:"" },
  //   { title:"Maxwell–Boltzmann Worksheet", type:"PDF", desc:"Accompanies the distribution simulation.", file:"" }
  // ]},
  // { topic:"Equilibrium", items:[
  //   { title:"Equilibrium Problem Booklet", type:"PDF", desc:"Kc and Le Chatelier problems with answers.", file:"" }
  // ]},
  // { topic:"Competition Preparation", items:[
  //   { title:"C3L6 Extension Notes", type:"PDF", desc:"Beyond-A-level topics for the Cambridge Chemistry Challenge.", file:"" }
  // ]}
  { topic:"Recommended Books", items:[
    { title:"Why Chemical Reactions Happen by Keeler and Wothers", type:"Visit Website", level:"Pre-University", desc:"Excellent pre-university transition textbook for A-Level students", url:"https://global.oup.com/academic/product/why-chemical-reactions-happen-9780199249732?cc=gb&lang=en&"}
  ]},
  { topic:"Useful Links", items:[
    { title:"Cambridge Chemistry Challenge Lower Sixth", type:"Visit Website", level:"Pre-University", desc:"Extension competition for Lower Sixth students.", url:"https://www.c3l6.com"},
    { title:"UK Chemistry Olympiad", type:"Visit Website", level:"Pre-University", desc:"Extension competition for Upper Sixth students.", url:"https://www.rsc.org/competitions/uk-chemistry-olympiad/"},
  ]}
];

// Lets scripts/build-seo-pages.js read this data with plain `require()`
// without loading it as a browser script (where `module` is undefined).
if (typeof module !== "undefined") module.exports = { simulations, quizzes, resources, topicOrder };
