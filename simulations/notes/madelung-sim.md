## Teaching notes

### Suggested use

The simulation opens on the 3D lattice summed as an expanding sphere, and it is worth starting there before explaining anything. Ask the class how they would add up the electrostatic energy of one ion in a crystal of sodium chloride. Almost everyone proposes the same thing: nearest neighbours first, then next-nearest, and so on outwards. That is exactly what the sphere does. Press **Build up** and let it run to the end. The total swings between about −9 and +11 and is no closer to settling after 42 shells than it was after five.

Leave that on the screen for a while. The natural response is that the computer has not gone far enough, and it is worth letting a student make that case before testing it. The **Net charge** readout is the evidence against it. Near the end of the run the sphere holds 65 more positive ions than negative at one step and 55 more negative at another, far larger imbalances than at the start. Step back through the run with the slider and compare the net charge with the total: a large negative excess pushes the total up, and a large positive one pulls it down.

Then switch to **Expanding cube**. The total now lands alternately above and below the limit and closes in slowly, and the net charge is never more than one ion's worth. Finally switch to **Neutral cube (Evjen)**. The net charge is zero at every step, and by the third step the total is within 0.0005 of the limit.

The 1D and 2D lattices are useful afterwards. In 1D the sphere and the cube are the same region, and the series is the alternating harmonic series. In 2D the whole-ion cube always has a surplus of the same sign, so the total approaches the limit from below instead of oscillating around it. Asking why is a good test of whether the charge argument has been understood (see Q2).

Hovering over an ion shows its own contribution to the sum. The 3D lattice can be dragged to turn it.

### What the Madelung constant measures

At A level we usually picture lattice energy as one Na<sup>+</sup> attracting one Cl<sup>−</sup>. A sodium ion in the crystal is not paired with a single chloride, though. It has six chlorides at the nearest-neighbour distance $r_0$, then twelve sodium ions at $\sqrt{2}\,r_0$ repelling it, then eight more chlorides at $\sqrt{3}\,r_0$, and so on through the whole crystal. The Madelung constant $A$ collects all of these into one number: the Coulomb energy of the central ion is $A$ times the energy it would have with a single counter-ion at $r_0$.

$$E = -A\,\frac{z^2 e^2}{4\pi\varepsilon_0 r_0}$$

Measured in units of $r_0$, each ion at distance $d$ contributes $1/d$, with a plus sign if it attracts the central ion and a minus sign if it repels it. We can do the first few shells by hand. The six nearest neighbours give +6. Since that is the number of nearest neighbours, we might expect $A$ to come out somewhere near 6. The next shell shows why it does not: twelve ions of the same charge at $\sqrt{2}\,r_0$ give $-12/\sqrt{2} = -8.49$, and the running total is already negative, −2.49. The eight at $\sqrt{3}\,r_0$ add 4.62, which brings it back to 2.13. These are the first three steps of the sphere sum in the simulation.

Every one of these shells contributes more than the final answer, which for rock salt is 1.7476. The constant is what is left when large positive and negative contributions very nearly cancel, and that is the source of all the difficulty in calculating it.

### Why does the order of summation matter?

Adding the same numbers in a different order should not change the total, and for a finite list it does not. For an infinite series it is guaranteed only if the series converges *absolutely*, which means that the sum of the sizes of the terms, ignoring their signs, is itself finite.

The Madelung series fails that test badly. In 3D, a shell at distance $d$ holds a number of ions that grows roughly as $d^2$, while each contributes only $1/d$, so the shell totals get *larger* as we move outwards. The series can converge only through cancellation between positive and negative terms. A series like this is called conditionally convergent, and a theorem due to Riemann says that rearranging one can make it add up to any value at all, or to nothing. "The sum" has no meaning until the order of the terms is fixed.

As we will see, the reasons the three orders in the simulation behave so differently are electrostatic rather than mathematical. They all come down to the net charge of the region being summed.

### The expanding sphere

Why should the net charge inside the region matter? The running total is the energy of the central ion in the field of every ion inside the region. If the region carries an overall excess of charge, that excess sits towards its surface, and it acts on the central ion like a charged shell. A charge $Q$ spread over a sphere of radius $R$ contributes something of order $Q/R$.

A sphere cut through an alternating lattice gains whole shells of one sign at a time, so its net charge jumps about with every step. Because the number of ions near the surface grows as $R^2$, the size of the jumps grows too. In 3D the net charge of the sphere runs −5, +7, −1, +5, −19, +5, +17, −13 over the first eight shells and reaches +65 by $d = 6.3\,r_0$. A charge that grows faster than $R$ outweighs the $1/R$, so the total never settles, and the readouts show the link directly. At $d = 5.39\,r_0$ the sphere holds 49 more negative ions than positive and the total reads 10.65. At $d = 5.10\,r_0$ it holds 55 more positive ions and the total reads −8.87.

The same happens in 2D, less violently: the total stays between −0.83 and 4.00 but does not converge either. This is why the order a chemist would naturally choose is the one that fails. A sphere is a poor shape for keeping a piece of an alternating lattice neutral.

### Cubes of whole ions

A cube with $2L+1$ ions along each edge contains an odd number of sites, so it cannot be neutral either. Its imbalance, though, is always exactly one ion. It behaves like a chessboard with an odd number of squares, which always has one more square of the colour in its corners. That single extra charge is spread over the cube's surface, its effect on the central ion falls off roughly as $1/L$, and so the sum converges, slowly.

Which sign the surplus has depends on the corners. A corner at $(L, L, L)$ has a coordinate sum of $3L$, which is odd when $L$ is odd, so in 3D the corner ions alternate between the opposite charge to the central ion and the same charge as $L$ increases. The surplus flips with them. Extra opposite charge adds attraction and extra like charge adds repulsion, so the total lands alternately above and below the limit: 2.134, 1.517, 1.913, 1.619, 1.853, 1.659, 1.825 over the seven steps, still 0.08 away at the end.

In 2D the corner sum is $2L$, which is always even. The surplus therefore always has the same sign as the central ion, the extra repulsion is always there, and the total creeps up from below: 1.17 at the first step and 1.57 at the sixteenth, against a limit of 1.6155.

### Evjen's neutral cube

Since the surplus changes sign from one cube to the next, averaging two consecutive steps should do better than either one alone. It does. In 3D the mean of the last two steps is 1.742, against 1.659 and 1.825 separately. Evjen's method, published in 1932, builds that cancellation into the region itself.

The boundary of the cube is drawn through the centres of the outermost ions, and each of those ions is counted by the fraction of it that lies inside: half for an ion on a face, a quarter on an edge, an eighth at a corner. This is the same counting used to find how many ions belong to a unit cell. The region is now exactly neutral at every step. It is also symmetric through its centre, so it has no dipole moment either, and what remains of its interaction with the rest of the crystal falls away rapidly as the cube grows.

The result is a very fast convergence. In 3D the partial sums run 1.4560, 1.7518, 1.7470, 1.7477, 1.7475, 1.7476, so a block of 216 ions already gives the constant to within 0.03%. In 1D, where Evjen's method is the same as averaging neighbouring partial sums, thirty steps give 1.3868 against the exact 1.3863, while the whole-ion sum over the same ions has only reached 1.3535.

In summary, the order of summation that works is the one that keeps the region neutral, and the faster a region's net charge is brought to zero, the faster the sum converges.

### From the Madelung constant to the lattice energy

The **Coulomb energy** readout converts the running value of $A$ into kJ mol<sup>−1</sup> for singly charged ions 282 pm apart, the nearest-neighbour distance in NaCl. At the 3D limit it gives −861 kJ mol<sup>−1</sup>. The lattice enthalpy of NaCl from a Born–Haber cycle is about −787 kJ mol<sup>−1</sup>, and the simulation shows the gap between the two as the sum is built up. At the limit the Coulomb attraction on its own overestimates the binding by about 9%. Watching this readout during the expanding-sphere sum is a useful reminder of the scale involved: a total that swings by a few units of $A$ corresponds to swings of thousands of kJ mol<sup>−1</sup>.

We should expect it to. If the ions only attracted one another, the lattice would collapse. What holds them 282 pm apart is the repulsion between their filled electron shells as they start to overlap. The Born–Landé equation includes this repulsion with a factor $(1 - 1/n)$, where the Born exponent $n$ describes how steeply the repulsion rises. With $n = 8$ for NaCl the estimate becomes −753 kJ mol<sup>−1</sup>, within about 4% of the experimental value.

### Looking ahead

Every ionic structure has its own Madelung constant: 1.763 for caesium chloride and 1.638 for zinc blende, both referred to the nearest-neighbour distance. In a first-year inorganic course you will meet the Kapustinskii equation, which avoids needing the structure at all. It relies on the observation that $A$ divided by the number of ions in the formula unit is roughly the same for most structures, about 0.87 for rock salt.

The method actually used to calculate lattice sums in computational chemistry and crystallography is Ewald summation. It splits the potential of each ion into a short-range part, summed directly, and a long-range part, summed in terms of the repeating pattern of the crystal through Fourier series. It converges quickly for any structure. It also brings back the question we met here: the full Ewald result contains a term that depends on the shape of the crystal and on what surrounds it. Our choice of a sphere or a cube was a choice of that kind.

On the mathematical side, conditional convergence and Riemann's rearrangement theorem appear early in a first course in analysis. The standard example is the alternating harmonic series from the 1D lattice: taken in its usual order it sums to $\ln 2$, but taking two positive terms for every negative one, $1 + \tfrac{1}{3} - \tfrac{1}{2} + \tfrac{1}{5} + \tfrac{1}{7} - \tfrac{1}{4} + \dots$, gives $\tfrac{3}{2}\ln 2$ instead.

### Suggested questions

**Q1.** In the expanding sphere, the 3D total is +6 after the first step, −2.49 after the second and +2.13 after the third. Account for each value, and explain why the Madelung constant for rock salt is not close to 6, the number of nearest neighbours.

<details class="qa">
<summary>Show answer</summary>

The first shell is the six nearest neighbours at distance $r_0$, all of opposite charge to the central ion. Each contributes $+1/1$, giving +6.

The second shell is twelve ions at $\sqrt{2}\,r_0$, along the face diagonals, with the same charge as the central ion. They repel, contributing $-12/\sqrt{2} = -8.49$, so the total becomes $6 - 8.49 = -2.49$.

The third shell is eight ions at $\sqrt{3}\,r_0$, along the body diagonals, of opposite charge. They contribute $+8/\sqrt{3} = +4.62$, giving 2.13.

$A$ is not close to 6 because the nearest neighbours are not the only ions present. Every shell beyond them contributes, alternately attracting and repelling, and the repulsion from the second shell alone is larger than the attraction from the first. The constant is what remains after these large contributions very nearly cancel.

</details>

**Q2.** In the expanding cube, the 3×3×3 block has a net charge of −1 (taking the central ion as positive) and the 5×5×5 block has a net charge of +1. In 2D, every square has a net charge of +1. Explain both observations, and explain how each affects the running total.

<details class="qa">
<summary>Show answer</summary>

With the central ion positive at the origin, an ion is negative if the sum of its coordinates is odd. In the 3×3×3 block, the odd-sum sites are the six face centres (one coordinate ±1) and the eight corners (all three ±1): 14 negative ions against 13 positive, a net charge of −1. In general the sign carried by the corners has one extra site. A corner at $(L, L, L)$ has coordinate sum $3L$, odd for $L = 1$ and even for $L = 2$, so the 5×5×5 block has a surplus of +1.

In 2D a corner is at $(L, L)$, with coordinate sum $2L$, which is always even. The corners always have the same sign as the central ion, so the surplus is +1 at every step.

An extra negative ion adds attraction, so the total overshoots the limit; an extra positive ion adds repulsion, so it falls short. In 3D the surplus alternates and so does the error. In 2D it is always +1, so the total is always below the limit and approaches it from underneath.

</details>

**Q3.** The Born–Landé equation estimates the lattice energy as the Coulomb energy multiplied by $(1 - 1/n)$. Use the simulation's value of −861 kJ mol<sup>−1</sup> and a Born exponent of 8 to estimate the lattice energy of NaCl, and compare it with the Born–Haber value of −787 kJ mol<sup>−1</sup>. Why does the Coulomb term alone overestimate the lattice energy?

<details class="qa">
<summary>Show answer</summary>

$-861 \times (1 - \tfrac{1}{8}) = -861 \times 0.875 = -753$ kJ mol<sup>−1</sup>, about 4% smaller in magnitude than the Born–Haber value.

The Coulomb term treats the ions as point charges, which attract one another more strongly the closer they get. On that picture alone the lattice would collapse. Real ions have filled electron shells that repel strongly once they begin to overlap, and that repulsion sets the 282 pm spacing. It also costs energy, which is why the true lattice energy is smaller in magnitude than the Coulomb term. The remaining gap between −753 and −787 comes mostly from the simple form of the repulsion term and from the dispersion attraction between the ions, which neither expression includes.

</details>

**Q4.** A student argues that the expanding sphere fails only because the simulation stops at 7 $r_0$, and that it would converge if we went further. Use the simulation to argue against this.

<details class="qa">
<summary>Show answer</summary>

If the sum were converging slowly, the swings in the total should be getting smaller as the sphere grows. They are not: the largest values in the whole run, 10.65 and −8.87, both come after $d = 5\,r_0$.

The net charge readout shows why. The sphere's net charge does not shrink as it grows: it is −5 after the first shell but reaches −49 at $5.39\,r_0$ and +65 at $6.32\,r_0$. That charge sits near the surface and contributes roughly $Q/R$ to the energy of the central ion. The number of ions near the surface grows as $R^2$, so $Q$ fluctuates by amounts that grow faster than $R$, and $Q/R$ does not go to zero. Going further out makes this worse, not better.

The cube methods, by contrast, keep the net charge at ±1 or 0 however large they get, and they converge.

</details>

## Model notes and assumptions

**What is being summed.** Every ion sits on a point of a simple cubic lattice, and neighbouring sites carry opposite charges. Taking one ion as the centre, a site at distance $d$ contributes $-z^2e^2/(4\pi\varepsilon_0 d)$ if its charge is opposite and $+z^2e^2/(4\pi\varepsilon_0 d)$ if it is the same. Factoring out the nearest-neighbour distance $r_0$ leaves a pure number, the Madelung constant:

$$A = {\sum}' \frac{(-1)^{n_x+n_y+n_z+1}}{\sqrt{n_x^2+n_y^2+n_z^2}}$$

where the prime means the central site itself is left out. The lattice energy then follows as $E = -A N_\mathrm{A} z^2 e^2/(4\pi\varepsilon_0 r_0)$.

**Exact values.** 1D gives $2\ln 2 = 1.386294$, from the alternating harmonic series $2(1 - \tfrac{1}{2} + \tfrac{1}{3} - \tfrac{1}{4} + \dots)$. The 2D square lattice gives 1.615543 and the 3D simple cubic (rock-salt) lattice 1.747565. The last two have no closed form in elementary functions. The values used here were checked against Evjen sums taken to $L = 400$ and $L = 60$ respectively, and agree with the standard literature values to every digit shown.

**The energy readout.** This is the Coulomb term alone, $-A N_\mathrm{A} e^2/(4\pi\varepsilon_0 r_0)$, evaluated at NaCl's nearest-neighbour distance of 282 pm with singly charged ions, using the running value of $A$. It is compared with the Born–Haber lattice enthalpy of NaCl, −787 kJ mol<sup>−1</sup>, and the percentage error is given relative to that value. The comparison is shown only for the 3D lattice, since NaCl is a 3D crystal. For the 1D and 2D lattices it is the Coulomb energy one ion would have at the same spacing if the lattice ran in only one or two directions.

**Simplifications.** The ions are point charges throughout: there is no polarisation, no short-range repulsion, and no zero-point or thermal contribution. The two kinds of ion are not distinguished by size, which is why they are drawn the same size. The 3D cube is capped at $L = 7$ (3,375 ions) and the 3D sphere at $d = 7\,r_0$ so that the view stays responsive; the behaviour of each method is clear well before those limits.
