/* =========================================================
   ELEMENT DATA
   One object per element, shared by the periodic-table simulations.
   Generated once from the sources below and then edited by hand; it
   is not rebuilt automatically, so fix a value here directly.

   Sources
     ie1, ies  NIST Atomic Spectra Database, ionisation energies,
               converted from eV at 96.4853 kJ mol-1 per eV. ies lists
               every successive ionisation energy, up to krypton.
     radius    Covalent radii, B. Cordero et al., Dalton Trans., 2008,
               2832. Carbon is the sp3 value; Mn, Fe and Co are the
               low-spin values. None measured beyond curium.
     everything else  PubChem periodic table (pubchem.ncbi.nlm.nih.gov/
               periodic-table), which takes electronegativity (Pauling),
               electron affinity, melting and boiling points and density
               from the CRC Handbook. ea is the first electron affinity
               as an enthalpy change, so exothermic values are negative;
               null where no value is listed; eaUnbound marks the
               elements whose anion is not bound at all (He, Be, N,
               Mg, Mn, Zn, Cd, Hg and the noble gases).
               mp/bp in K at 1 atm; density in g cm-3.

   Changes from PubChem
     - He has no melting point at 1 atm; C and As sublime (subl, K).
     - Lr configuration ends 7p1 (PubChem gives 6d1).
     - F electron affinity is -328 (3.401 eV); PubChem gives 3.339 eV.
     - British spellings: aluminium, caesium.
     - mass is the CIAAW abridged standard atomic weight (2021, with
       the 2024 revision for Zr), to five significant figures.
     - Electron affinities: Ca, Sr and Ba added (0.025, 0.052 and
       0.145 eV); At is the 2020 measurement, 2.416 eV; the calculated
       values for Po and Fr are removed.
     - Estimated values removed: mp of Fr, At and Z >= 100; density
       of At; electronegativity from Bk (Z = 97) on.
     - Configurations are written in n, l order: [Ar] 3d6 4s2.
     - cat is assigned here: groups 3-12 count as transition metals,
       and Po as a post-transition metal.

   Layout follows IUPAC's 2021 provisional form: Lu and Lr in group 3,
   f-block rows La-Yb and Ac-No (group null, fcol 0-13).
   predicted: true marks Z >= 104, where almost nothing is measured.
   ========================================================= */

const ELEMENTS = [
  {z:1,sym:"H",name:"Hydrogen",period:1,group:1,block:"s",cat:"nonmetal",mass:"1.0080",config:"1s1",en:2.2,radius:31,ie1:1312,ea:-73,mp:13.81,bp:20.28,density:0.00008988,ox:"+1, -1",ies:[1312],note:"Placed in group 1 for its single electron, but it is a non-metal and shares little of the alkali metals' chemistry."},
  {z:2,sym:"He",name:"Helium",period:1,group:18,block:"s",cat:"noble",mass:"4.0026",config:"1s2",en:null,radius:28,ie1:2372,ea:null,eaUnbound:true,mp:null,bp:4.22,density:0.0001785,ox:"0",ies:[2372,5251],note:"Has a 1s² configuration, so it is an s-block element, but it is placed in group 18 with the other noble gases. It does not solidify at atmospheric pressure, however cold it gets."},
  {z:3,sym:"Li",name:"Lithium",period:2,group:1,block:"s",cat:"alkali",mass:"6.94",config:"[He] 2s1",en:0.98,radius:128,ie1:520,ea:-60,mp:453.65,bp:1615,density:0.534,ox:"+1",ies:[520,7298,11815]},
  {z:4,sym:"Be",name:"Beryllium",period:2,group:2,block:"s",cat:"alkaline-earth",mass:"9.0122",config:"[He] 2s2",en:1.57,radius:96,ie1:900,ea:null,eaUnbound:true,mp:1560,bp:2744,density:1.85,ox:"+2",ies:[900,1757,14849,21007]},
  {z:5,sym:"B",name:"Boron",period:2,group:13,block:"p",cat:"metalloid",mass:"10.81",config:"[He] 2s2 2p1",en:2.04,radius:84,ie1:801,ea:-27,mp:2348,bp:4273,density:2.37,ox:"+3",ies:[801,2427,3660,25026,32827]},
  {z:6,sym:"C",name:"Carbon",period:2,group:14,block:"p",cat:"nonmetal",mass:"12.011",config:"[He] 2s2 2p2",en:2.55,radius:76,ie1:1086,ea:-122,mp:null,bp:null,density:2.267,ox:"+4, +2, -4",ies:[1086,2353,4620,6223,37831,47277],subl:3915,note:"Graphite sublimes at atmospheric pressure, at about 3915 K. Liquid carbon only exists at high pressure."},
  {z:7,sym:"N",name:"Nitrogen",period:2,group:15,block:"p",cat:"nonmetal",mass:"14.007",config:"[He] 2s2 2p3",en:3.04,radius:71,ie1:1402,ea:null,eaUnbound:true,mp:63.15,bp:77.36,density:0.001251,ox:"+5, +4, +3, +2, +1, -1, -2, -3",ies:[1402,2856,4578,7475,9445,53266,64360]},
  {z:8,sym:"O",name:"Oxygen",period:2,group:16,block:"p",cat:"nonmetal",mass:"15.999",config:"[He] 2s2 2p4",en:3.44,radius:66,ie1:1314,ea:-141,mp:54.36,bp:90.2,density:0.001429,ox:"-2",ies:[1314,3389,5300,7469,10990,13326,71334,84078]},
  {z:9,sym:"F",name:"Fluorine",period:2,group:17,block:"p",cat:"halogen",mass:"18.998",config:"[He] 2s2 2p5",en:3.98,radius:57,ie1:1681,ea:-328,mp:53.53,bp:85.03,density:0.001696,ox:"-1",ies:[1681,3374,6050,8411,11023,15164,17868,92037,106435]},
  {z:10,sym:"Ne",name:"Neon",period:2,group:18,block:"p",cat:"noble",mass:"20.180",config:"[He] 2s2 2p6",en:null,radius:58,ie1:2081,ea:null,eaUnbound:true,mp:24.56,bp:27.07,density:0.0008999,ox:"0",ies:[2081,3952,6119,9377,12181,15238,19999,23069,115378,131432]},
  {z:11,sym:"Na",name:"Sodium",period:3,group:1,block:"s",cat:"alkali",mass:"22.990",config:"[Ne] 3s1",en:0.93,radius:166,ie1:496,ea:-53,mp:370.95,bp:1156,density:0.97,ox:"+1",ies:[496,4562,6910,9546,13354,16618,20118,25491,28932,141361,159076]},
  {z:12,sym:"Mg",name:"Magnesium",period:3,group:2,block:"s",cat:"alkaline-earth",mass:"24.305",config:"[Ne] 3s2",en:1.31,radius:141,ie1:738,ea:null,eaUnbound:true,mp:923,bp:1363,density:1.74,ox:"+2",ies:[738,1451,7733,10543,13636,18020,21711,25658,31646,35457,169988,189368]},
  {z:13,sym:"Al",name:"Aluminium",period:3,group:13,block:"p",cat:"post-transition",mass:"26.982",config:"[Ne] 3s2 3p1",en:1.61,radius:121,ie1:578,ea:-43,mp:933.437,bp:2792,density:2.7,ox:"+3",ies:[578,1817,2745,11578,14842,18379,23326,27464,31860,38464,42647,201266,222316]},
  {z:14,sym:"Si",name:"Silicon",period:3,group:14,block:"p",cat:"metalloid",mass:"28.085",config:"[Ne] 3s2 3p2",en:1.9,radius:111,ie1:787,ea:-134,mp:1687,bp:3538,density:2.33,ox:"+4, +2, -4",ies:[787,1577,3232,4356,16091,19806,23790,29292,33893,38727,45953,50502,235198,257922]},
  {z:15,sym:"P",name:"Phosphorus",period:3,group:15,block:"p",cat:"nonmetal",mass:"30.974",config:"[Ne] 3s2 3p3",en:2.19,radius:107,ie1:1012,ea:-72,mp:317.3,bp:553.65,density:1.82,ox:"+5, +3, -3",ies:[1012,1907,2914,4964,6274,21268,25431,29872,35922,40948,46259,54092,59024,271790,296195]},
  {z:16,sym:"S",name:"Sulfur",period:3,group:16,block:"p",cat:"nonmetal",mass:"32.06",config:"[Ne] 3s2 3p4",en:2.58,radius:105,ie1:1000,ea:-200,mp:388.36,bp:717.75,density:2.067,ox:"+6, +4, -2",ies:[1000,2252,3363,4556,7004,8496,27108,31724,36649,43196,48682,54457,62905,68215,311047,337138]},
  {z:17,sym:"Cl",name:"Chlorine",period:3,group:17,block:"p",cat:"halogen",mass:"35.45",config:"[Ne] 3s2 3p5",en:3.16,radius:102,ie1:1251,ea:-349,mp:171.65,bp:239.11,density:0.003214,ox:"+7, +5, +1, -1",ies:[1251,2298,3840,5137,6530,9353,11019,33606,38676,44065,51137,57079,63323,72386,78076,352976,380759]},
  {z:18,sym:"Ar",name:"Argon",period:3,group:18,block:"p",cat:"noble",mass:"39.95",config:"[Ne] 3s2 3p6",en:null,radius:106,ie1:1521,ea:null,eaUnbound:true,mp:83.8,bp:87.3,density:0.001784,ox:"0",ies:[1521,2666,3930,5749,7221,8808,12004,13841,40775,46290,52141,59724,66141,72859,82543,88610,397584,427066]},
  {z:19,sym:"K",name:"Potassium",period:4,group:1,block:"s",cat:"alkali",mass:"39.098",config:"[Ar] 4s1",en:0.82,radius:203,ie1:419,ea:-48,mp:336.53,bp:1032,density:0.89,ox:"+1",ies:[419,3051,4419,5878,7975,9594,11343,14943,16964,48597,54572,60892,68958,75866,83066,93369,99818,444875,476063]},
  {z:20,sym:"Ca",name:"Calcium",period:4,group:2,block:"s",cat:"alkaline-earth",mass:"40.078",config:"[Ar] 4s2",en:1,radius:176,ie1:590,ea:-2,mp:1115,bp:1757,density:1.54,ox:"+2",ies:[590,1145,4912,6491,8138,10496,12274,14206,18191,20385,57081,63507,70299,78848,86258,93948,104860,111704,494859,527761]},
  {z:21,sym:"Sc",name:"Scandium",period:4,group:3,block:"d",cat:"transition",mass:"44.956",config:"[Ar] 3d1 4s2",en:1.36,radius:170,ie1:633,ea:-18,mp:1814,bp:3109,density:2.99,ox:"+3",ies:[633,1235,2389,7091,8872,10679,13314,15252,17370,21727,24102,66320,73107,80392,89394,97315,105507,117046,124269,547545,582169],note:"A d-block element, but not a transition metal by the A-level definition: its only ion, Sc³⁺, has an empty 3d subshell."},
  {z:22,sym:"Ti",name:"Titanium",period:4,group:4,block:"d",cat:"transition",mass:"47.867",config:"[Ar] 3d2 4s2",en:1.54,radius:160,ie1:659,ea:-8,mp:1941,bp:3560,density:4.5,ox:"+4, +3, +2",ies:[659,1310,2653,4175,9581,11533,13574,16451,18535,20833,25575,28125,75999,83363,91130,100586,109048,117741,129898,137516,602939,639293]},
  {z:23,sym:"V",name:"Vanadium",period:4,group:5,block:"d",cat:"transition",mass:"50.942",config:"[Ar] 3d3 4s2",en:1.63,radius:153,ie1:651,ea:-51,mp:2183,bp:3680,density:6,ox:"+5, +4, +3, +2",ies:[651,1412,2828,4507,6299,12362,14542,16745,19876,22240,24584,29766,32445,86451,94285,102554,112425,121465,130660,143445,151449,661051,699145]},
  {z:24,sym:"Cr",name:"Chromium",period:4,group:6,block:"d",cat:"transition",mass:"51.996",config:"[Ar] 3d5 4s1",en:1.66,radius:139,ie1:653,ea:-64,mp:2180,bp:2944,density:7.15,ox:"+6, +3, +2",ies:[653,1591,2987,4743,6702,8745,15466,17827,20214,23591,26128,28627,34223,37066,97605,105864,114625,124929,134549,144255,157667,166069,721890,761732],note:"One of the two exceptions in period 4: the configuration is 3d⁵ 4s¹, not 3d⁴ 4s²."},
  {z:25,sym:"Mn",name:"Manganese",period:4,group:7,block:"d",cat:"transition",mass:"54.938",config:"[Ar] 3d5 4s2",en:1.55,radius:139,ie1:717,ea:null,eaUnbound:true,mp:1519,bp:2334,density:7.3,ox:"+7, +4, +3, +2",ies:[717,1509,3248,4941,6987,9224,11501,18863,21409,23986,27604,30335,33152,38879,41988,109385,118108,127390,138061,148317,158545,172583,181380,785466,827068]},
  {z:26,sym:"Fe",name:"Iron",period:4,group:8,block:"d",cat:"transition",mass:"55.845",config:"[Ar] 3d6 4s2",en:1.83,radius:132,ie1:762,ea:-16,mp:1811,bp:3134,density:7.874,ox:"+3, +2",ies:[762,1563,2957,5298,7236,9551,12057,14575,22539,25289,28068,31917,34831,37842,44017,47211,121832,131008,140869,152022,162771,173519,188185,197386,851790,895161]},
  {z:27,sym:"Co",name:"Cobalt",period:4,group:9,block:"d",cat:"transition",mass:"58.933",config:"[Ar] 3d7 4s2",en:1.88,radius:126,ie1:760,ea:-64,mp:1768,bp:3200,density:8.86,ox:"+3, +2",ies:[760,1648,3232,4947,7671,9842,12437,15225,17960,26572,29459,32429,36520,39559,42560,49397,52738,134809,145162,154955,166341,177919,189188,204491,214089,920873,966023]},
  {z:28,sym:"Ni",name:"Nickel",period:4,group:10,block:"d",cat:"transition",mass:"58.693",config:"[Ar] 3d8 4s2",en:1.91,radius:124,ie1:737,ea:-112,mp:1728,bp:3186,density:8.912,ox:"+3, +2",ies:[737,1753,3395,5299,7339,10420,12736,15631,18641,21680,30827,33924,37099,41421,44653,47799,55100,58569,148597,158815,169621,181392,193752,205562,221492,231493,992726,1039667]},
  {z:29,sym:"Cu",name:"Copper",period:4,group:11,block:"d",cat:"transition",mass:"63.546",config:"[Ar] 3d10 4s1",en:1.9,radius:132,ie1:745,ea:-118,mp:1357.77,bp:2835,density:8.933,ox:"+2, +1",ies:[745,1958,3555,5536,7700,9938,13411,16017,19104,22404,25600,35410,38691,42068,46612,50047,53337,61027,64704,163108,173674,185059,197216,210280,222621,239197,249603,1067362,1116106],note:"One of the two exceptions in period 4: the configuration is 3d¹⁰ 4s¹, not 3d⁹ 4s²."},
  {z:30,sym:"Zn",name:"Zinc",period:4,group:12,block:"d",cat:"transition",mass:"65.38",config:"[Ar] 3d10 4s2",en:1.65,radius:122,ie1:906,ea:null,eaUnbound:true,mp:692.68,bp:1180,density:7.134,ox:"+2",ies:[906,1733,3833,5748,7970,10420,12919,16779,19587,22964,26476,29988,40292,43746,47336,52102,55749,59174,67298,71145,178189,189208,201172,213618,227512,240393,257606,268422,1144792,1195351],note:"A d-block element, but not a transition metal by the A-level definition: its only ion, Zn²⁺, has a full 3d subshell."},
  {z:31,sym:"Ga",name:"Gallium",period:4,group:13,block:"p",cat:"post-transition",mass:"69.723",config:"[Ar] 3d10 4s2 4p1",en:1.81,radius:122,ie1:579,ea:-29,mp:302.91,bp:2477,density:5.91,ox:"+3",ies:[579,1979,2965,6102,8299,10874,13585,16393,20358,23542,27016,30779,34349,45464,49092,52903,57872,61751,65321,73879,77893,193935,205417,217864,230696,245449,258870,276720,287953,1225031,1277417],note:"Melts at 29.8 °C, a little above room temperature, so it melts in your hand."},
  {z:32,sym:"Ge",name:"Germanium",period:4,group:14,block:"p",cat:"metalloid",mass:"72.630",config:"[Ar] 3d10 4s2 4p2",en:2.01,radius:120,ie1:762,ea:-130,mp:1211.4,bp:3106,density:5.323,ox:"+4, +2",ies:[762,1537,3286,4411,8732,11183,13981,17020,20503,24324,27595,31454,35410,39270,50935,54736,58769,63950,68186,71785,80768,84950,210164,222302,235328,248450,264090,278061,296596,308202,1308092,1362319]},
  {z:33,sym:"As",name:"Arsenic",period:4,group:15,block:"p",cat:"metalloid",mass:"74.922",config:"[Ar] 3d10 4s2 4p3",en:2.18,radius:119,ie1:944,ea:-78,mp:null,bp:null,density:5.776,ox:"+5, +3, -3",ies:[944,1794,2735,4839,6056,11693,14183,17367,20551,23832,28560,32130,36182,40331,44383,56695,60670,64925,70328,74680,78539,87966,92316,227406,239862,253370,266878,283474,297956,317147,329173,1393989,1450070],subl:887,note:"Grey arsenic sublimes at 887 K at atmospheric pressure. It melts only under pressure (1090 K at 28 atm)."},
  {z:34,sym:"Se",name:"Selenium",period:4,group:16,block:"p",cat:"nonmetal",mass:"78.971",config:"[Ar] 3d10 4s2 4p4",en:2.55,radius:120,ie1:941,ea:-195,mp:493.65,bp:958,density:4.809,ox:"+6, +4, -2",ies:[941,2045,3058,4144,6590,7895,14987,17753,21130,24604,28077,33085,36954,41103,45638,49883,62764,66903,71380,76995,81607,85582,95482,99994,245140,258002,272089,285982,303543,318575,338374,350871,1482737,1540688]},
  {z:35,sym:"Br",name:"Bromine",period:4,group:17,block:"p",cat:"halogen",mass:"79.904",config:"[Ar] 3d10 4s2 4p5",en:2.96,radius:120,ie1:1140,ea:-325,mp:265.95,bp:331.95,density:3.11,ox:"+5, +1, -1",ies:[1140,2083,3365,4610,5750,8432,9941,18584,21613,25183,29042,32612,37919,42068,46409,51137,55672,69112,73425,78134,83942,88844,92915,103297,107983,263540,276816,291482,305762,324287,339927,360373,373300,1574352,1634186],note:"The only non-metal that is liquid at room temperature."},
  {z:36,sym:"Kr",name:"Krypton",period:4,group:18,block:"p",cat:"noble",mass:"83.798",config:"[Ar] 3d10 4s2 4p6",en:3,radius:116,ie1:1351,ea:null,eaUnbound:true,mp:115.79,bp:119.93,density:0.003733,ox:"0",ies:[1351,2350,3458,4906,6242,7573,10529,12138,22481,25858,29717,33770,37726,43032,47471,52102,57023,61751,75771,80237,85177,91179,96389,100538,111441,116287,282596,296403,311455,326120,345803,362013,383143,396466,1668851,1730584]},
  {z:37,sym:"Rb",name:"Rubidium",period:5,group:1,block:"s",cat:"alkali",mass:"85.468",config:"[Kr] 5s1",en:0.82,radius:220,ie1:403,ea:-45,mp:312.46,bp:961,density:1.53,ox:"+1"},
  {z:38,sym:"Sr",name:"Strontium",period:5,group:2,block:"s",cat:"alkaline-earth",mass:"87.62",config:"[Kr] 5s2",en:0.95,radius:195,ie1:549,ea:-5,mp:1050,bp:1655,density:2.64,ox:"+2"},
  {z:39,sym:"Y",name:"Yttrium",period:5,group:3,block:"d",cat:"transition",mass:"88.906",config:"[Kr] 4d1 5s2",en:1.22,radius:190,ie1:600,ea:-30,mp:1795,bp:3618,density:4.47,ox:"+3"},
  {z:40,sym:"Zr",name:"Zirconium",period:5,group:4,block:"d",cat:"transition",mass:"91.222",config:"[Kr] 4d2 5s2",en:1.33,radius:175,ie1:640,ea:-41,mp:2128,bp:4682,density:6.52,ox:"+4"},
  {z:41,sym:"Nb",name:"Niobium",period:5,group:5,block:"d",cat:"transition",mass:"92.906",config:"[Kr] 4d4 5s1",en:1.6,radius:164,ie1:652,ea:-86,mp:2750,bp:5017,density:8.57,ox:"+5, +3"},
  {z:42,sym:"Mo",name:"Molybdenum",period:5,group:6,block:"d",cat:"transition",mass:"95.95",config:"[Kr] 4d5 5s1",en:2.16,radius:154,ie1:684,ea:-72,mp:2896,bp:4912,density:10.2,ox:"+6"},
  {z:43,sym:"Tc",name:"Technetium",period:5,group:7,block:"d",cat:"transition",mass:"[97]",config:"[Kr] 4d5 5s2",en:1.9,radius:147,ie1:687,ea:-53,mp:2430,bp:4538,density:11,ox:"+7, +6, +4"},
  {z:44,sym:"Ru",name:"Ruthenium",period:5,group:8,block:"d",cat:"transition",mass:"101.07",config:"[Kr] 4d7 5s1",en:2.2,radius:146,ie1:710,ea:-101,mp:2607,bp:4423,density:12.1,ox:"+3"},
  {z:45,sym:"Rh",name:"Rhodium",period:5,group:9,block:"d",cat:"transition",mass:"102.91",config:"[Kr] 4d8 5s1",en:2.28,radius:142,ie1:720,ea:-110,mp:2237,bp:3968,density:12.4,ox:"+3"},
  {z:46,sym:"Pd",name:"Palladium",period:5,group:10,block:"d",cat:"transition",mass:"106.42",config:"[Kr] 4d10",en:2.2,radius:139,ie1:804,ea:-54,mp:1828.05,bp:3236,density:12,ox:"+3, +2"},
  {z:47,sym:"Ag",name:"Silver",period:5,group:11,block:"d",cat:"transition",mass:"107.87",config:"[Kr] 4d10 5s1",en:1.93,radius:145,ie1:731,ea:-126,mp:1234.93,bp:2435,density:10.5,ox:"+1"},
  {z:48,sym:"Cd",name:"Cadmium",period:5,group:12,block:"d",cat:"transition",mass:"112.41",config:"[Kr] 4d10 5s2",en:1.69,radius:144,ie1:868,ea:null,eaUnbound:true,mp:594.22,bp:1040,density:8.69,ox:"+2"},
  {z:49,sym:"In",name:"Indium",period:5,group:13,block:"p",cat:"post-transition",mass:"114.82",config:"[Kr] 4d10 5s2 5p1",en:1.78,radius:142,ie1:558,ea:-29,mp:429.75,bp:2345,density:7.31,ox:"+3"},
  {z:50,sym:"Sn",name:"Tin",period:5,group:14,block:"p",cat:"post-transition",mass:"118.71",config:"[Kr] 4d10 5s2 5p2",en:1.96,radius:139,ie1:709,ea:-116,mp:505.08,bp:2875,density:7.287,ox:"+4, +2"},
  {z:51,sym:"Sb",name:"Antimony",period:5,group:15,block:"p",cat:"metalloid",mass:"121.76",config:"[Kr] 4d10 5s2 5p3",en:2.05,radius:139,ie1:831,ea:-103,mp:903.78,bp:1860,density:6.685,ox:"+5, +3, -3"},
  {z:52,sym:"Te",name:"Tellurium",period:5,group:16,block:"p",cat:"metalloid",mass:"127.60",config:"[Kr] 4d10 5s2 5p4",en:2.1,radius:138,ie1:869,ea:-190,mp:722.66,bp:1261,density:6.232,ox:"+6, +4, -2"},
  {z:53,sym:"I",name:"Iodine",period:5,group:17,block:"p",cat:"halogen",mass:"126.90",config:"[Kr] 4d10 5s2 5p5",en:2.66,radius:139,ie1:1008,ea:-295,mp:386.85,bp:457.55,density:4.93,ox:"+7, +5, +1, -1"},
  {z:54,sym:"Xe",name:"Xenon",period:5,group:18,block:"p",cat:"noble",mass:"131.29",config:"[Kr] 4d10 5s2 5p6",en:2.6,radius:140,ie1:1170,ea:null,eaUnbound:true,mp:161.36,bp:165.03,density:0.005887,ox:"0"},
  {z:55,sym:"Cs",name:"Caesium",period:6,group:1,block:"s",cat:"alkali",mass:"132.91",config:"[Xe] 6s1",en:0.79,radius:244,ie1:376,ea:-46,mp:301.59,bp:944,density:1.93,ox:"+1"},
  {z:56,sym:"Ba",name:"Barium",period:6,group:2,block:"s",cat:"alkaline-earth",mass:"137.33",config:"[Xe] 6s2",en:0.89,radius:215,ie1:503,ea:-14,mp:1000,bp:2170,density:3.62,ox:"+2"},
  {z:57,sym:"La",name:"Lanthanum",period:6,group:null,fcol:0,block:"f",cat:"lanthanide",mass:"138.91",config:"[Xe] 5d1 6s2",en:1.1,radius:207,ie1:538,ea:-48,mp:1191,bp:3737,density:6.15,ox:"+3",note:"Has no 4f electron in its ground state, but sits at the start of the f-block in this layout."},
  {z:58,sym:"Ce",name:"Cerium",period:6,group:null,fcol:1,block:"f",cat:"lanthanide",mass:"140.12",config:"[Xe] 4f1 5d1 6s2",en:1.12,radius:204,ie1:534,ea:-48,mp:1071,bp:3697,density:6.77,ox:"+4, +3"},
  {z:59,sym:"Pr",name:"Praseodymium",period:6,group:null,fcol:2,block:"f",cat:"lanthanide",mass:"140.91",config:"[Xe] 4f3 6s2",en:1.13,radius:203,ie1:528,ea:null,mp:1204,bp:3793,density:6.77,ox:"+3"},
  {z:60,sym:"Nd",name:"Neodymium",period:6,group:null,fcol:3,block:"f",cat:"lanthanide",mass:"144.24",config:"[Xe] 4f4 6s2",en:1.14,radius:201,ie1:533,ea:null,mp:1294,bp:3347,density:7.01,ox:"+3"},
  {z:61,sym:"Pm",name:"Promethium",period:6,group:null,fcol:4,block:"f",cat:"lanthanide",mass:"[145]",config:"[Xe] 4f5 6s2",en:null,radius:199,ie1:539,ea:null,mp:1315,bp:3273,density:7.26,ox:"+3"},
  {z:62,sym:"Sm",name:"Samarium",period:6,group:null,fcol:5,block:"f",cat:"lanthanide",mass:"150.36",config:"[Xe] 4f6 6s2",en:1.17,radius:198,ie1:545,ea:null,mp:1347,bp:2067,density:7.52,ox:"+3, +2"},
  {z:63,sym:"Eu",name:"Europium",period:6,group:null,fcol:6,block:"f",cat:"lanthanide",mass:"151.96",config:"[Xe] 4f7 6s2",en:null,radius:198,ie1:547,ea:null,mp:1095,bp:1802,density:5.24,ox:"+3, +2"},
  {z:64,sym:"Gd",name:"Gadolinium",period:6,group:null,fcol:7,block:"f",cat:"lanthanide",mass:"157.25",config:"[Xe] 4f7 5d1 6s2",en:1.2,radius:196,ie1:593,ea:null,mp:1586,bp:3546,density:7.9,ox:"+3"},
  {z:65,sym:"Tb",name:"Terbium",period:6,group:null,fcol:8,block:"f",cat:"lanthanide",mass:"158.93",config:"[Xe] 4f9 6s2",en:null,radius:194,ie1:566,ea:null,mp:1629,bp:3503,density:8.23,ox:"+3"},
  {z:66,sym:"Dy",name:"Dysprosium",period:6,group:null,fcol:9,block:"f",cat:"lanthanide",mass:"162.50",config:"[Xe] 4f10 6s2",en:1.22,radius:192,ie1:573,ea:null,mp:1685,bp:2840,density:8.55,ox:"+3"},
  {z:67,sym:"Ho",name:"Holmium",period:6,group:null,fcol:10,block:"f",cat:"lanthanide",mass:"164.93",config:"[Xe] 4f11 6s2",en:1.23,radius:192,ie1:581,ea:null,mp:1747,bp:2973,density:8.8,ox:"+3"},
  {z:68,sym:"Er",name:"Erbium",period:6,group:null,fcol:11,block:"f",cat:"lanthanide",mass:"167.26",config:"[Xe] 4f12 6s2",en:1.24,radius:189,ie1:589,ea:null,mp:1802,bp:3141,density:9.07,ox:"+3"},
  {z:69,sym:"Tm",name:"Thulium",period:6,group:null,fcol:12,block:"f",cat:"lanthanide",mass:"168.93",config:"[Xe] 4f13 6s2",en:1.25,radius:190,ie1:597,ea:null,mp:1818,bp:2223,density:9.32,ox:"+3"},
  {z:70,sym:"Yb",name:"Ytterbium",period:6,group:null,fcol:13,block:"f",cat:"lanthanide",mass:"173.05",config:"[Xe] 4f14 6s2",en:null,radius:187,ie1:603,ea:null,mp:1092,bp:1469,density:6.9,ox:"+3, +2"},
  {z:71,sym:"Lu",name:"Lutetium",period:6,group:3,block:"d",cat:"lanthanide",mass:"174.97",config:"[Xe] 4f14 5d1 6s2",en:1.27,radius:187,ie1:524,ea:null,mp:1936,bp:3675,density:9.84,ox:"+3",note:"Placed in group 3 under yttrium, following IUPAC's 2021 recommendation. Older tables put lanthanum there instead."},
  {z:72,sym:"Hf",name:"Hafnium",period:6,group:4,block:"d",cat:"transition",mass:"178.49",config:"[Xe] 4f14 5d2 6s2",en:1.3,radius:175,ie1:659,ea:null,mp:2506,bp:4876,density:13.3,ox:"+4"},
  {z:73,sym:"Ta",name:"Tantalum",period:6,group:5,block:"d",cat:"transition",mass:"180.95",config:"[Xe] 4f14 5d3 6s2",en:1.5,radius:170,ie1:728,ea:-31,mp:3290,bp:5731,density:16.4,ox:"+5"},
  {z:74,sym:"W",name:"Tungsten",period:6,group:6,block:"d",cat:"transition",mass:"183.84",config:"[Xe] 4f14 5d4 6s2",en:2.36,radius:162,ie1:759,ea:-79,mp:3695,bp:5828,density:19.3,ox:"+6"},
  {z:75,sym:"Re",name:"Rhenium",period:6,group:7,block:"d",cat:"transition",mass:"186.21",config:"[Xe] 4f14 5d5 6s2",en:1.9,radius:151,ie1:756,ea:-14,mp:3459,bp:5869,density:20.8,ox:"+7, +6, +4"},
  {z:76,sym:"Os",name:"Osmium",period:6,group:8,block:"d",cat:"transition",mass:"190.23",config:"[Xe] 4f14 5d6 6s2",en:2.2,radius:144,ie1:814,ea:-106,mp:3306,bp:5285,density:22.57,ox:"+4, +3"},
  {z:77,sym:"Ir",name:"Iridium",period:6,group:9,block:"d",cat:"transition",mass:"192.22",config:"[Xe] 4f14 5d7 6s2",en:2.2,radius:141,ie1:865,ea:-151,mp:2719,bp:4701,density:22.42,ox:"+4, +3"},
  {z:78,sym:"Pt",name:"Platinum",period:6,group:10,block:"d",cat:"transition",mass:"195.08",config:"[Xe] 4f14 5d9 6s1",en:2.28,radius:136,ie1:864,ea:-205,mp:2041.55,bp:4098,density:21.46,ox:"+4, +2"},
  {z:79,sym:"Au",name:"Gold",period:6,group:11,block:"d",cat:"transition",mass:"196.97",config:"[Xe] 4f14 5d10 6s1",en:2.54,radius:136,ie1:890,ea:-223,mp:1337.33,bp:3129,density:19.28,ox:"+3, +1"},
  {z:80,sym:"Hg",name:"Mercury",period:6,group:12,block:"d",cat:"transition",mass:"200.59",config:"[Xe] 4f14 5d10 6s2",en:2,radius:132,ie1:1007,ea:null,eaUnbound:true,mp:234.32,bp:629.88,density:13.53,ox:"+2, +1",note:"The only metal that is liquid at room temperature."},
  {z:81,sym:"Tl",name:"Thallium",period:6,group:13,block:"p",cat:"post-transition",mass:"204.38",config:"[Xe] 4f14 5d10 6s2 6p1",en:1.62,radius:145,ie1:589,ea:-19,mp:577,bp:1746,density:11.8,ox:"+3, +1"},
  {z:82,sym:"Pb",name:"Lead",period:6,group:14,block:"p",cat:"post-transition",mass:"207.2",config:"[Xe] 4f14 5d10 6s2 6p2",en:2.33,radius:146,ie1:716,ea:-35,mp:600.61,bp:2022,density:11.34,ox:"+4, +2",note:"Its Pauling electronegativity of 2.33 is for lead(IV). Lead(II), its more common state, is lower."},
  {z:83,sym:"Bi",name:"Bismuth",period:6,group:15,block:"p",cat:"post-transition",mass:"208.98",config:"[Xe] 4f14 5d10 6s2 6p3",en:2.02,radius:148,ie1:703,ea:-91,mp:544.55,bp:1837,density:9.807,ox:"+5, +3"},
  {z:84,sym:"Po",name:"Polonium",period:6,group:16,block:"p",cat:"post-transition",mass:"[209]",config:"[Xe] 4f14 5d10 6s2 6p4",en:2,radius:140,ie1:812,ea:null,mp:527,bp:1235,density:9.32,ox:"+4, +2"},
  {z:85,sym:"At",name:"Astatine",period:6,group:17,block:"p",cat:"halogen",mass:"[210]",config:"[Xe] 4f14 5d10 6s2 6p5",en:2.2,radius:150,ie1:899,ea:-233,mp:null,bp:null,density:null,ox:"+7, +5, +3, +1, -1"},
  {z:86,sym:"Rn",name:"Radon",period:6,group:18,block:"p",cat:"noble",mass:"[222]",config:"[Xe] 4f14 5d10 6s2 6p6",en:null,radius:150,ie1:1037,ea:null,eaUnbound:true,mp:202,bp:211.45,density:0.00973,ox:"0"},
  {z:87,sym:"Fr",name:"Francium",period:7,group:1,block:"s",cat:"alkali",mass:"[223]",config:"[Rn] 7s1",en:0.7,radius:260,ie1:393,ea:null,mp:null,bp:null,density:null,ox:"+1"},
  {z:88,sym:"Ra",name:"Radium",period:7,group:2,block:"s",cat:"alkaline-earth",mass:"[226]",config:"[Rn] 7s2",en:0.9,radius:221,ie1:509,ea:null,mp:973,bp:1413,density:5,ox:"+2"},
  {z:89,sym:"Ac",name:"Actinium",period:7,group:null,fcol:0,block:"f",cat:"actinide",mass:"[227]",config:"[Rn] 6d1 7s2",en:1.1,radius:215,ie1:519,ea:null,mp:1324,bp:3471,density:10.07,ox:"+3"},
  {z:90,sym:"Th",name:"Thorium",period:7,group:null,fcol:1,block:"f",cat:"actinide",mass:"232.04",config:"[Rn] 6d2 7s2",en:1.3,radius:206,ie1:609,ea:null,mp:2023,bp:5061,density:11.72,ox:"+4"},
  {z:91,sym:"Pa",name:"Protactinium",period:7,group:null,fcol:2,block:"f",cat:"actinide",mass:"231.04",config:"[Rn] 5f2 6d1 7s2",en:1.5,radius:200,ie1:568,ea:null,mp:1845,bp:null,density:15.37,ox:"+5, +4"},
  {z:92,sym:"U",name:"Uranium",period:7,group:null,fcol:3,block:"f",cat:"actinide",mass:"238.03",config:"[Rn] 5f3 6d1 7s2",en:1.38,radius:196,ie1:598,ea:null,mp:1408,bp:4404,density:18.95,ox:"+6, +5, +4, +3"},
  {z:93,sym:"Np",name:"Neptunium",period:7,group:null,fcol:4,block:"f",cat:"actinide",mass:"[237]",config:"[Rn] 5f4 6d1 7s2",en:1.36,radius:190,ie1:605,ea:null,mp:917,bp:4175,density:20.25,ox:"+6, +5, +4, +3"},
  {z:94,sym:"Pu",name:"Plutonium",period:7,group:null,fcol:5,block:"f",cat:"actinide",mass:"[244]",config:"[Rn] 5f6 7s2",en:1.28,radius:187,ie1:581,ea:null,mp:913,bp:3501,density:19.84,ox:"+6, +5, +4, +3"},
  {z:95,sym:"Am",name:"Americium",period:7,group:null,fcol:6,block:"f",cat:"actinide",mass:"[243]",config:"[Rn] 5f7 7s2",en:1.3,radius:180,ie1:576,ea:null,mp:1449,bp:2284,density:13.69,ox:"+6, +5, +4, +3"},
  {z:96,sym:"Cm",name:"Curium",period:7,group:null,fcol:7,block:"f",cat:"actinide",mass:"[247]",config:"[Rn] 5f7 6d1 7s2",en:1.3,radius:169,ie1:578,ea:null,mp:1618,bp:3400,density:13.51,ox:"+3"},
  {z:97,sym:"Bk",name:"Berkelium",period:7,group:null,fcol:8,block:"f",cat:"actinide",mass:"[247]",config:"[Rn] 5f9 7s2",en:null,radius:null,ie1:598,ea:null,mp:1323,bp:null,density:14,ox:"+4, +3"},
  {z:98,sym:"Cf",name:"Californium",period:7,group:null,fcol:9,block:"f",cat:"actinide",mass:"[251]",config:"[Rn] 5f10 7s2",en:null,radius:null,ie1:606,ea:null,mp:1173,bp:null,density:null,ox:"+3"},
  {z:99,sym:"Es",name:"Einsteinium",period:7,group:null,fcol:10,block:"f",cat:"actinide",mass:"[252]",config:"[Rn] 5f11 7s2",en:null,radius:null,ie1:614,ea:null,mp:1133,bp:null,density:null,ox:"+3"},
  {z:100,sym:"Fm",name:"Fermium",period:7,group:null,fcol:11,block:"f",cat:"actinide",mass:"[257]",config:"[Rn] 5f12 7s2",en:null,radius:null,ie1:627,ea:null,mp:null,bp:null,density:null,ox:"+3"},
  {z:101,sym:"Md",name:"Mendelevium",period:7,group:null,fcol:12,block:"f",cat:"actinide",mass:"[258]",config:"[Rn] 5f13 7s2",en:null,radius:null,ie1:635,ea:null,mp:null,bp:null,density:null,ox:"+3, +2"},
  {z:102,sym:"No",name:"Nobelium",period:7,group:null,fcol:13,block:"f",cat:"actinide",mass:"[259]",config:"[Rn] 5f14 7s2",en:null,radius:null,ie1:639,ea:null,mp:null,bp:null,density:null,ox:"+3, +2"},
  {z:103,sym:"Lr",name:"Lawrencium",period:7,group:3,block:"d",cat:"actinide",mass:"[266]",config:"[Rn] 5f14 7s2 7p1",en:null,radius:null,ie1:479,ea:null,mp:null,bp:null,density:null,ox:"+3",note:"Placed in group 3, following IUPAC's 2021 recommendation. Its configuration ends in 7p¹ rather than the 6d¹ that the Aufbau order predicts."},
  {z:104,sym:"Rf",name:"Rutherfordium",period:7,group:4,block:"d",cat:"transition",mass:"[267]",config:"[Rn] 5f14 6d2 7s2",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:105,sym:"Db",name:"Dubnium",period:7,group:5,block:"d",cat:"transition",mass:"[268]",config:"[Rn] 5f14 6d3 7s2",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:106,sym:"Sg",name:"Seaborgium",period:7,group:6,block:"d",cat:"transition",mass:"[269]",config:"[Rn] 5f14 6d4 7s2",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:107,sym:"Bh",name:"Bohrium",period:7,group:7,block:"d",cat:"transition",mass:"[270]",config:"[Rn] 5f14 6d5 7s2",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:108,sym:"Hs",name:"Hassium",period:7,group:8,block:"d",cat:"transition",mass:"[269]",config:"[Rn] 5f14 6d6 7s2",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:109,sym:"Mt",name:"Meitnerium",period:7,group:9,block:"d",cat:"transition",mass:"[277]",config:"[Rn] 5f14 6d7 7s2",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:110,sym:"Ds",name:"Darmstadtium",period:7,group:10,block:"d",cat:"transition",mass:"[282]",config:"[Rn] 5f14 6d8 7s2",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:111,sym:"Rg",name:"Roentgenium",period:7,group:11,block:"d",cat:"transition",mass:"[282]",config:"[Rn] 5f14 6d9 7s2",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:112,sym:"Cn",name:"Copernicium",period:7,group:12,block:"d",cat:"transition",mass:"[286]",config:"[Rn] 5f14 6d10 7s2",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:113,sym:"Nh",name:"Nihonium",period:7,group:13,block:"p",cat:"post-transition",mass:"[286]",config:"[Rn] 5f14 6d10 7s2 7p1",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:114,sym:"Fl",name:"Flerovium",period:7,group:14,block:"p",cat:"post-transition",mass:"[290]",config:"[Rn] 5f14 6d10 7s2 7p2",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:115,sym:"Mc",name:"Moscovium",period:7,group:15,block:"p",cat:"post-transition",mass:"[290]",config:"[Rn] 5f14 6d10 7s2 7p3",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:116,sym:"Lv",name:"Livermorium",period:7,group:16,block:"p",cat:"post-transition",mass:"[293]",config:"[Rn] 5f14 6d10 7s2 7p4",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:117,sym:"Ts",name:"Tennessine",period:7,group:17,block:"p",cat:"halogen",mass:"[294]",config:"[Rn] 5f14 6d10 7s2 7p5",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true},
  {z:118,sym:"Og",name:"Oganesson",period:7,group:18,block:"p",cat:"noble",mass:"[295]",config:"[Rn] 5f14 6d10 7s2 7p6",en:null,radius:null,ie1:null,ea:null,mp:null,bp:null,density:null,ox:null,predicted:true}
];

if (typeof module !== "undefined") module.exports = { ELEMENTS };
