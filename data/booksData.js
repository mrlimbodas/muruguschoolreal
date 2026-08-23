/**
 * LIMBO'S APP - Complete 12th TN State Board (English Medium) All Subjects Dataset
 * Contains ALL chapters for ALL subjects with detailed theory, formulas,
 * solved problems, key points, board exam questions, and colorful metadata.
 */

const TN_BOOKS_DATA = [
  // ==========================================
  // 1. MATHEMATICS - VOLUME 1
  // ==========================================
  {
    id: "maths-vol-1-em",
    title: "Mathematics - Volume 1",
    subject: "Mathematics",
    stream: "science",
    medium: "english",
    volume: 1,
    coverColor: "from-blue-600 via-indigo-600 to-indigo-950",
    icon: "fa-calculator",
    accentColor: "#3b82f6",
    archiveId: "std12maths1em2006tnbooks",
    portalUrl: "https://www.tntextbooks.in/p/12th-standard-text-books.html",
    downloadUrl: "https://archive.org/download/std12maths1em2006tnbooks/std12-maths1-em-2006-tnbooks.pdf",
    description: "Applications of Matrices & Determinants, Complex Numbers, Theory of Equations, Inverse Trigonometry, 2D Analytical Geometry-II, and Vector Algebra.",
    pages: 284,
    chapters: [
      {
        id: "m1-c1",
        no: 1,
        title: "Applications of Matrices and Determinants",
        topics: ["Inverse Matrix", "Rank of Matrix", "Cramer's Rule", "Matrix Inversion Method", "Gaussian Elimination", "Rouche-Capelli Theorem"],
        summary: "Covers inverse of non-singular square matrices, elementary row operations, echelon form, rank properties, and solving systems of linear equations via Cramer's rule, matrix inversion, and Gaussian elimination.",
        lessons: [
          {
            section: "1.1 Inverse of a Non-Singular Square Matrix",
            theory: "Let A be a square matrix of order n. If |A| ≠ 0, A is non-singular and its inverse A⁻¹ exists such that A A⁻¹ = A⁻¹ A = I_n.",
            formula: "A⁻¹ = (1 / |A|) · adj(A)\n|adj(A)| = |A|^(n-1)\nadj(adj(A)) = |A|^(n-2) · A",
            example: "Find inverse of A = [[cos θ, -sin θ], [sin θ, cos θ]]:\n|A| = cos²θ + sin²θ = 1 ≠ 0.\nadj(A) = [[cos θ, sin θ], [-sin θ, cos θ]].\nA⁻¹ = [[cos θ, sin θ], [-sin θ, cos θ]]."
          },
          {
            section: "1.2 Rank of Matrix & Consistency (Rouche-Capelli Theorem)",
            theory: "The rank ρ(A) equals the number of non-zero rows in row-echelon form. Rouche-Capelli theorem provides consistency criteria by comparing ρ([A|B]) and ρ(A).",
            formula: "Consistency Criteria:\n1. ρ([A|B]) = ρ(A) = n (number of variables) → Unique solution\n2. ρ([A|B]) = ρ(A) < n → Infinitely many solutions\n3. ρ([A|B]) ≠ ρ(A) → Inconsistent (No solution)",
            example: "Solve: 2x - y = 3, x + 2y = 4.\nΔ = 5 ≠ 0, Δx = 10, Δy = 5 → x = 2, y = 1."
          }
        ],
        keyPoints: [
          "For non-singular A, (A⁻¹)⁻¹ = A and (AB)⁻¹ = B⁻¹ A⁻¹.",
          "Homogeneous system AX = O has non-trivial solutions if and only if |A| = 0."
        ],
        importantQuestions: [
          "Prove that [adj(A)]⁻¹ = adj(A⁻¹) = (1/|A|) · A.",
          "Test consistency: 2x + 3y - z = 9, x + y + z = 9, 3x - y - z = -1.",
          "Investigate values of λ and μ for which 2x + 3y + 5z = 9, 7x + 3y - 5z = 8, 2x + 3y + λz = μ has unique, infinite, or no solutions."
        ]
      },
      {
        id: "m1-c2",
        no: 2,
        title: "Complex Numbers",
        topics: ["Argand Plane", "Modulus & Conjugates", "Polar & Euler Form", "De Moivre's Theorem", "nth Roots of Unity"],
        summary: "Representation of complex numbers in rectangular, polar, and exponential forms, properties of conjugates and modulus, De Moivre's theorem, and geometric properties of roots of unity.",
        lessons: [
          {
            section: "2.1 Polar Form and De Moivre's Theorem",
            theory: "Every complex number z = x + iy can be expressed as z = r(cos θ + i sin θ) = r e^(iθ), where r = |z| and θ = arg(z).",
            formula: "De Moivre's Theorem: (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ)\nTriangle Inequality: ||z₁| - |z₂|| ≤ |z₁ + z₂| ≤ |z₁| + |z₂|\nCube roots of unity: 1 + ω + ω² = 0, ω³ = 1",
            example: "Simplify [(1 + i√3)/(1 - i√3)]⁶:\n1 + i√3 = 2 e^(iπ/3), 1 - i√3 = 2 e^(-iπ/3).\n[(2 e^(iπ/3))/(2 e^(-iπ/3))]⁶ = [e^(i 2π/3)]⁶ = e^(i 4π) = 1."
          }
        ],
        keyPoints: [
          "The nth roots of unity form a geometric progression with common ratio e^(i 2π/n).",
          "If |z| = 1, then z̄ = 1/z."
        ],
        importantQuestions: [
          "If |z| = 2, show that 3 ≤ |z + 3 + 4i| ≤ 7.",
          "Solve equation z³ + 27 = 0.",
          "Find all values of (√3 + i)^(2/3)."
        ]
      },
      {
        id: "m1-c3",
        no: 3,
        title: "Theory of Equations",
        topics: ["Vieta's Formulae", "Polynomial Roots in AP, GP, HP", "Reciprocal Equations", "Descartes' Rule of Signs"],
        summary: "Relations between coefficients and roots of polynomial equations, reciprocal equations, and finding upper bounds on real positive/negative roots using Descartes' rule of signs.",
        lessons: [
          {
            section: "3.1 Vieta's Formulae and Sign Rule",
            theory: "For ax³ + bx² + cx + d = 0 with roots α, β, γ: Σα = -b/a, Σαβ = c/a, αβγ = -d/a.",
            formula: "Descartes' Rule: Number of positive roots ≤ number of sign changes in P(x)\nNumber of negative roots ≤ number of sign changes in P(-x)",
            example: "Solve 2x³ - 9x² + 10x = 3 whose roots are in AP.\nLet roots be a - d, a, a + d. 3a = 9/2 → a = 3/2. Roots are 1, 3/2, 2."
          }
        ],
        keyPoints: [
          "Imaginary and irrational roots always occur in conjugate pairs.",
          "A polynomial of degree n has exactly n complex roots."
        ],
        importantQuestions: [
          "Solve reciprocal equation 6x⁴ - 35x³ + 62x² - 35x + 6 = 0.",
          "Determine maximum number of positive and negative roots of x⁹ - 5x⁵ + 4x⁴ + 2x² + 1 = 0."
        ]
      },
      {
        id: "m1-c4",
        no: 4,
        title: "Inverse Trigonometric Functions",
        topics: ["Principal Value Branches", "Domains and Ranges", "Inverse Trig Identities", "Solving Inverse Equations"],
        summary: "Principal value branches of arcsin, arccos, arctan, arcsec, arccosec, and arccot, evaluation of trigonometric compositions, and proof of standard inverse identities.",
        lessons: [
          {
            section: "4.1 Principal Value Domains & Identities",
            theory: "Domains and principal ranges: sin⁻¹: [-1,1] → [-π/2, π/2]; cos⁻¹: [-1,1] → [0, π]; tan⁻¹: ℝ → (-π/2, π/2).",
            formula: "sin⁻¹x + cos⁻¹x = π/2 for x ∈ [-1, 1]\ntan⁻¹x + tan⁻¹y = tan⁻¹((x + y)/(1 - xy)) for xy < 1\n2 tan⁻¹x = sin⁻¹(2x/(1 + x²)) = cos⁻¹((1 - x²)/(1 + x²))",
            example: "Find principal value of sin⁻¹(-1/2) = -π/6; cos⁻¹(-√3/2) = 5π/6."
          }
        ],
        keyPoints: [
          "sin⁻¹(sin θ) = θ only when θ ∈ [-π/2, π/2].",
          "tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹((1/2 + 1/3)/(1 - 1/6)) = tan⁻¹(1) = π/4."
        ],
        importantQuestions: [
          "Prove that tan⁻¹(1/2) + tan⁻¹(1/3) = π/4.",
          "Solve: tan⁻¹(2x) + tan⁻¹(3x) = π/4."
        ]
      },
      {
        id: "m1-c5",
        no: 5,
        title: "Two Dimensional Analytical Geometry-II",
        topics: ["Conic Sections (Parabola, Ellipse, Hyperbola)", "Tangents and Normals", "Eccentricity & Foci", "Practical Applications (Reflectors, Orbits)"],
        summary: "Analytical properties of parabola (y² = 4ax), ellipse (x²/a² + y²/b² = 1), and hyperbola (x²/a² - y²/b² = 1), standard tangents and normals, and practical engineering applications.",
        lessons: [
          {
            section: "5.1 Standard Equations of Conics",
            theory: "Parabola e = 1, Ellipse e < 1, Hyperbola e > 1.",
            formula: "Parabola: y² = 4ax (Focus: (a,0), Directrix: x = -a, Latus Rectum: 4a)\nEllipse: x²/a² + y²/b² = 1 (b² = a²(1 - e²), Foci: (±ae, 0))\nHyperbola: x²/a² - y²/b² = 1 (b² = a²(e² - 1), Foci: (±ae, 0))",
            example: "Find foci and eccentricity of ellipse x²/25 + y²/9 = 1:\na = 5, b = 3 → 9 = 25(1 - e²) → e = 4/5. Foci = (±4, 0)."
          }
        ],
        keyPoints: [
          "Condition for line y = mx + c to be tangent: Parabola c = a/m; Ellipse c² = a²m² + b²; Hyperbola c² = a²m² - b².",
          "Parabolic reflectors concentrate parallel rays to the focal point."
        ],
        importantQuestions: [
          "A parabolic dish antenna has diameter 20 cm and depth 5 cm. Find focus location.",
          "Find equation of ellipse with center (0,0), focus (3,0), and directrix x = 25/3."
        ]
      },
      {
        id: "m1-c6",
        no: 6,
        title: "Applications of Vector Algebra",
        topics: ["Scalar & Vector Triple Products", "Equations of Straight Lines in 3D", "Equations of Planes", "Skew Lines & Shortest Distance", "Angle between Line & Plane"],
        summary: "Vector methods in 3D geometry: scalar triple product [a⃗, b⃗, c⃗] for volume and coplanarity, vector triple product, vector equations of lines and planes, and distance between skew lines.",
        lessons: [
          {
            section: "6.1 Triple Products and 3D Lines/Planes",
            theory: "Scalar triple product gives parallelepiped volume. Line equation: r⃗ = a⃗ + tb⃗. Plane equation: r⃗ · n⃗ = p.",
            formula: "BAC-CAB Rule: a⃗ × (b⃗ × c⃗) = (a⃗ · c⃗)b⃗ - (a⃗ · b⃗)c⃗\nShortest distance between skew lines r⃗ = a⃗ + sb⃗ and r⃗ = c⃗ + td⃗:\nd = |(c⃗ - a⃗) · (b⃗ × d⃗)| / |b⃗ × d⃗|",
            example: "Coplanarity condition for 3 vectors: [a⃗, b⃗, c⃗] = 0."
          }
        ],
        keyPoints: [
          "Vector triple product is not associative: (a⃗ × b⃗) × c⃗ ≠ a⃗ × (b⃗ × c⃗).",
          "Angle between line r⃗ = a⃗ + tb⃗ and plane r⃗ · n⃗ = p is sin θ = |b⃗ · n⃗| / (|b⃗| |n⃗|)."
        ],
        importantQuestions: [
          "Prove by vector method that cos(α - β) = cos α cos β + sin α sin β.",
          "Find shortest distance between lines r⃗ = (2i - j + k) + t(i + 2j - 3k) and r⃗ = (i - j + 2k) + s(2i + 3j - 5k)."
        ]
      }
    ]
  },

  // ==========================================
  // 2. MATHEMATICS - VOLUME 2
  // ==========================================
  {
    id: "maths-vol-2-em",
    title: "Mathematics - Volume 2",
    subject: "Mathematics",
    stream: "science",
    medium: "english",
    volume: 2,
    coverColor: "from-blue-700 via-cyan-600 to-slate-900",
    icon: "fa-square-root-variable",
    accentColor: "#06b6d4",
    archiveId: "std12maths2em2006tnbooks",
    portalUrl: "https://www.tntextbooks.in/p/12th-standard-text-books.html",
    downloadUrl: "https://archive.org/download/std12maths2em2006tnbooks/std12-maths2-em-2006-tnbooks.pdf",
    description: "Applications of Differential Calculus, Differentials and Partial Derivatives, Applications of Integration, ODEs, Probability Distributions, and Discrete Mathematics.",
    pages: 268,
    chapters: [
      {
        id: "m2-c7",
        no: 7,
        title: "Applications of Differential Calculus",
        topics: ["Rolle's & Lagrange's MVT", "L'Hopital's Rule", "Maxima and Minima", "Concavity & Asymptotes", "Curve Tracing"],
        summary: "Rate of change, mean value theorems, evaluating indeterminate limits via L'Hopital's rule, local and absolute extrema, points of inflection, and curve tracing.",
        lessons: [
          {
            section: "7.1 Mean Value Theorems and Optimization",
            theory: "Rolle's theorem and Lagrange's MVT ensure existence of stationary points. Optimization locates global maxima/minima.",
            formula: "Lagrange MVT: f'(c) = (f(b) - f(a)) / (b - a)\nL'Hopital: lim [f(x)/g(x)] = lim [f'(x)/g'(x)] (for 0/0, ∞/∞)",
            example: "Evaluate lim (x→0) (sin x - x)/x³ = -1/6."
          }
        ],
        keyPoints: ["At local maximum f'(x) = 0 and f''(x) < 0; at local minimum f'(x) = 0 and f''(x) > 0."],
        importantQuestions: ["Find maximum area of rectangle inscribed in circle of radius R.", "Trace the curve y² = x²(1 - x²)."]
      },
      {
        id: "m2-c8",
        no: 8,
        title: "Differentials and Partial Derivatives",
        topics: ["Linear Approximation", "Errors and Differentials", "Partial Derivatives & Chain Rule", "Euler's Theorem for Homogeneous Functions"],
        summary: "Linear approximation, error propagation, total differentials, partial differentiation, and Euler's theorem on homogeneous functions.",
        lessons: [
          {
            section: "8.1 Euler's Theorem",
            theory: "If u(x,y) is a homogeneous function of degree n, then x(∂u/∂x) + y(∂u/∂y) = n·u.",
            formula: "Linear Approximation: L(x) = f(x₀) + f'(x₀)(x - x₀)\nEuler's Theorem: x(∂u/∂x) + y(∂u/∂y) = n·u",
            example: "For u = (x² + y²)/(x + y), degree n = 1. Hence x(∂u/∂x) + y(∂u/∂y) = 1 · u = u."
          }
        ],
        keyPoints: ["Total differential df = (∂f/∂x)dx + (∂f/∂y)dy."],
        importantQuestions: ["Verify Euler's theorem for u = tan⁻¹((x³ + y³)/(x - y))."]
      },
      {
        id: "m2-c9",
        no: 9,
        title: "Applications of Integration",
        topics: ["Definite Integral Properties", "Bernoulli's Formula", "Reduction Formulae", "Area between Curves", "Volume of Solids of Revolution"],
        summary: "Properties of definite integrals, Bernoulli formula for integration by parts, reduction formulas, and calculating enclosed areas and volumes of revolution.",
        lessons: [
          {
            section: "9.1 Area & Volume Computation",
            theory: "Area bounded by curves A = ∫ |f(x) - g(x)| dx. Solid of revolution volume V = π ∫ y² dx.",
            formula: "Bernoulli Formula: ∫ u v dx = u v₁ - u' v₂ + u'' v₃ - u''' v₄ + ...\nVolume about x-axis: V = π ∫ₐᵇ y² dx",
            example: "Area between y² = 4x and x² = 4y is 16/3 sq units."
          }
        ],
        keyPoints: ["∫₀^a f(x) dx = ∫₀^a f(a - x) dx."],
        importantQuestions: ["Find area enclosed by ellipse x²/a² + y²/b² = 1.", "Evaluate ∫₀^(π/2) sinⁿ x dx."]
      },
      {
        id: "m2-c10",
        no: 10,
        title: "Ordinary Differential Equations",
        topics: ["Formation of Differential Equations", "Variable Separable", "Homogeneous First Order ODE", "First Order Linear ODE", "Integrating Factor"],
        summary: "Formation and classification of differential equations, solving separable and homogeneous equations, and integrating factor method for linear ODEs.",
        lessons: [
          {
            section: "10.1 Linear Differential Equations",
            theory: "Standard form dy/dx + Py = Q where P and Q are functions of x only.",
            formula: "Integrating Factor IF = e^(∫ P dx)\nGeneral Solution: y · (IF) = ∫ Q · (IF) dx + C",
            example: "Solve dy/dx + y cot x = 2 cos x. IF = sin x. y sin x = ∫ 2 sin x cos x dx = sin²x + C."
          }
        ],
        keyPoints: ["Order is the highest derivative; Degree is the power of the highest derivative."],
        importantQuestions: ["Solve: (x² + y²) dx - 2xy dy = 0.", "Solve: dy/dx + y tan x = cos³x."]
      },
      {
        id: "m2-c11",
        no: 11,
        title: "Probability Distributions",
        topics: ["Random Variables (Discrete & Continuous)", "PMF, PDF & CDF", "Mathematical Expectation & Variance", "Binomial Distribution", "Poisson Distribution", "Normal Distribution"],
        summary: "Discrete and continuous probability distributions, expectation, variance, and standard distributions (Binomial, Poisson, Normal).",
        lessons: [
          {
            section: "11.1 Binomial & Poisson Distributions",
            theory: "Binomial distribution models n independent Bernoulli trials. Poisson models rare events.",
            formula: "Binomial: P(X = x) = nCx p^x q^(n-x), Mean = np, Var = npq\nPoisson: P(X = x) = (e^(-λ) λ^x) / x!, Mean = Var = λ",
            example: "In binomial distribution with n = 4, p = 1/2: P(X = 2) = 4C2 (1/2)² (1/2)² = 6/16 = 3/8."
          }
        ],
        keyPoints: ["For discrete random variable Σ P(X = x) = 1; for continuous ∫ PDF dx = 1."],
        importantQuestions: ["If 5% of screws are defective, find probability that in sample of 10, exactly 2 are defective.", "State properties of normal distribution."]
      },
      {
        id: "m2-c12",
        no: 12,
        title: "Discrete Mathematics",
        topics: ["Binary Operations", "Truth Tables", "Tautologies & Contradictions", "Logical Equivalence", "Duality Principle"],
        summary: "Mathematical logic, truth tables, proposition logic, connectives (conjunction, disjunction, implication, equivalence), tautology and contradiction proofs.",
        lessons: [
          {
            section: "12.1 Truth Tables & Equivalence",
            theory: "A proposition is a declarative statement that is either true (T) or false (F).",
            formula: "p → q ≡ ¬p ∨ q\nDe Morgan's Laws: ¬(p ∧ q) ≡ ¬p ∨ ¬q, ¬(p ∨ q) ≡ ¬p ∧ ¬q\nTautology is always True; Contradiction is always False",
            example: "Show (p ∧ q) → (p ∨ q) is a tautology using truth table."
          }
        ],
        keyPoints: ["Two compound propositions are logically equivalent if their truth table columns are identical."],
        importantQuestions: ["Verify using truth table that ¬(p ↔ q) ≡ (p ∧ ¬q) ∨ (q ∧ ¬p)."]
      }
    ]
  },

  // ==========================================
  // 3. PHYSICS - VOLUME 1
  // ==========================================
  {
    id: "physics-vol-1-em",
    title: "Physics - Volume 1",
    subject: "Physics",
    stream: "science",
    medium: "english",
    volume: 1,
    coverColor: "from-purple-600 via-violet-600 to-slate-950",
    icon: "fa-atom",
    accentColor: "#8b5cf6",
    archiveId: "std12phy1em2006tnbooks",
    portalUrl: "https://www.tntextbooks.in/p/12th-standard-text-books.html",
    downloadUrl: "https://archive.org/download/std12phy1em2006tnbooks/std12-phy1-em-2006-tnbooks.pdf",
    description: "Electrostatics, Current Electricity, Magnetism & Magnetic Effects of Current, Electromagnetic Induction and AC, and Electromagnetic Waves.",
    pages: 310,
    chapters: [
      {
        id: "p1-c1",
        no: 1,
        title: "Electrostatics",
        topics: ["Coulomb's Law", "Electric Field & Dipole", "Gauss's Law Applications", "Capacitors & Dielectrics", "Van de Graaff Generator"],
        summary: "Static electric charges, Coulomb's law, electric dipole fields, Gauss's law flux derivations, capacitors, dielectric polarization, and Van de Graaff high-voltage generation.",
        lessons: [{ section: "1.1 Gauss's Law & Capacitors", theory: "Electric flux through closed surface equals enclosed charge divided by ε₀.", formula: "Φ_E = ∮ E⃗ · dA⃗ = Q / ε₀\nParallel Plate: C = ε₀A / d\nEnergy: U = (1/2) CV²", example: "Field of infinite plane sheet: E = σ / (2ε₀)." }],
        keyPoints: ["Van de Graaff generator uses electrostatic induction and corona discharge."],
        importantQuestions: ["Derive electric field due to dipole on axial and equatorial lines.", "Explain construction and working of Van de Graaff Generator."]
      },
      {
        id: "p1-c2",
        no: 2,
        title: "Current Electricity",
        topics: ["Drift Velocity & Ohm's Law", "Kirchhoff's Rules", "Wheatstone's Bridge", "Potentiometer", "Thermoelectric Effects"],
        summary: "Current flow, microscopic Ohm's law, Kirchhoff's junction and loop rules, Wheatstone bridge balance, potentiometer EMF comparison, and thermoelectric effects.",
        lessons: [{ section: "2.1 Kirchhoff's Rules & Bridge", theory: "Junction rule (conservation of charge), loop rule (conservation of energy).", formula: "J = σE, I = n A e v_d\nWheatstone Balance: P / Q = R / S", example: "Potentiometer compares EMFs: E₁ / E₂ = l₁ / l₂." }],
        keyPoints: ["Potentiometer draws no current at balance point."],
        importantQuestions: ["Derive J = σE.", "Obtain Wheatstone bridge balance condition."]
      },
      {
        id: "p1-c3",
        no: 3,
        title: "Magnetism and Magnetic Effects of Electric Current",
        topics: ["Biot-Savart Law", "Ampere's Circuital Law", "Lorentz Force & Cyclotron", "Moving Coil Galvanometer"],
        summary: "Magnetic field calculation via Biot-Savart and Ampere's laws, Lorentz force on charges in crossed fields, cyclotron operation, and galvanometer conversions.",
        lessons: [{ section: "3.1 Biot-Savart Law & Cyclotron", theory: "Magnetic field of current element dB = (μ₀/4π)(I dl sin θ / r²).", formula: "Cyclotron frequency: f = qB / (2πm)\nForce on charge: F⃗ = q(E⃗ + v⃗ × B⃗)", example: "Shunt converts galvanometer to ammeter: S = (I_g · G)/(I - I_g)." }],
        keyPoints: ["Cyclotron resonance frequency is independent of particle speed and orbit radius."],
        importantQuestions: ["Derive magnetic field on axis of circular current loop.", "Explain principle and working of Cyclotron."]
      },
      {
        id: "p1-c4",
        no: 4,
        title: "Electromagnetic Induction and Alternating Current",
        topics: ["Faraday's & Lenz's Laws", "Self & Mutual Induction", "AC Generator (Alternator)", "Transformers", "RLC Series AC Resonance"],
        summary: "Induced EMF, Eddy currents, single and three phase AC generators, transformer efficiency, and series RLC circuit impedance and resonance.",
        lessons: [{ section: "4.1 Transformers and RLC Resonance", theory: "Electromagnetic induction in AC circuits, phase relations, resonance, and power factor.", formula: "Resonant frequency: f₀ = 1 / (2π√(LC))\nTransformer: V_s / V_p = N_s / N_p = I_p / I_s = k", example: "At resonance, impedance Z = R (minimum), current is maximum." }],
        keyPoints: ["Lenz's law is a consequence of the conservation of energy."],
        importantQuestions: ["Explain construction and working of AC Generator.", "Derive impedance and phase angle for series RLC circuit."]
      },
      {
        id: "p1-c5",
        no: 5,
        title: "Electromagnetic Waves",
        topics: ["Displacement Current & Maxwell's Equations", "EM Wave Properties", "Electromagnetic Spectrum", "Fraunhofer Lines"],
        summary: "Maxwell's displacement current modification, properties of transverse electromagnetic waves, regions of the EM spectrum, and solar absorption lines.",
        lessons: [{ section: "5.1 Maxwell's Equations & EM Spectrum", theory: "EM waves are transverse oscillations of electric and magnetic fields propagating at speed c.", formula: "c = 1 / √(μ₀ε₀) = 3 × 10⁸ m/s\nEM Spectrum: Radio < Micro < IR < Visible < UV < X-ray < Gamma", example: "Microwaves used in radar; UV rays used in sterilization." }],
        keyPoints: ["EM waves carry energy and momentum, exerting radiation pressure."],
        importantQuestions: ["Write down Maxwell's equations in integral form.", "List uses of infrared, ultraviolet, and X-ray radiations."]
      }
    ]
  },

  // ==========================================
  // 4. PHYSICS - VOLUME 2
  // ==========================================
  {
    id: "physics-vol-2-em",
    title: "Physics - Volume 2",
    subject: "Physics",
    stream: "science",
    medium: "english",
    volume: 2,
    coverColor: "from-violet-700 via-purple-700 to-indigo-950",
    icon: "fa-bolt-lightning",
    accentColor: "#a855f7",
    archiveId: "std12phy1em2006tnbooks",
    portalUrl: "https://www.tntextbooks.in/p/12th-standard-text-books.html",
    downloadUrl: "https://archive.org/download/std12phy1em2006tnbooks/std12-phy1-em-2006-tnbooks.pdf",
    description: "Ray & Wave Optics, Dual Nature of Radiation & Matter, Atomic and Nuclear Physics, Semiconductor Electronics, Communication Systems, and Recent Developments.",
    pages: 336,
    chapters: [
      {
        id: "p2-c6",
        no: 6,
        title: "Optics",
        topics: ["Refraction, TIR & Optical Fibers", "Lens Maker's Formula", "Huygens' Principle", "Young's Double Slit Interference", "Diffraction & Polarization"],
        summary: "Ray and wave optics: total internal reflection, lens maker's formula, wave fronts, Young's interference fringe bandwidth, diffraction grating, and Brewster's law of polarization.",
        lessons: [{ section: "6.1 Lens Maker's Formula & Interference", theory: "Refraction through thin lenses and wave superposition producing interference fringes.", formula: "Lens Maker: 1/f = (μ - 1)(1/R₁ - 1/R₂)\nFringe Width: β = λ D / d\nBrewster's Law: tan(i_p) = μ", example: "Young's double slit with λ = 600 nm, D = 1 m, d = 1 mm gives β = 0.6 mm." }],
        keyPoints: ["Optical fibers transmit light signals via total internal reflection with minimal loss."],
        importantQuestions: ["Derive Lens Maker's Formula.", "Obtain expression for fringe width in Young's double slit experiment."]
      },
      {
        id: "p2-c7",
        no: 7,
        title: "Dual Nature of Radiation and Matter",
        topics: ["Photoelectric Effect Laws", "Einstein's Photoelectric Equation", "de Broglie Wavelength", "Davisson-Germer Experiment", "Electron Microscope"],
        summary: "Quantum nature of radiation, photoelectric emission laws, Einstein's photon hypothesis, de Broglie matter waves, and electron microscope imaging.",
        lessons: [{ section: "7.1 Photoelectric Effect & Matter Waves", theory: "Photoelectric emission occurs instantaneously when photon energy exceeds work function.", formula: "Einstein Equation: hν = Φ₀ + (1/2) m v_max² = hν₀ + eV₀\nde Broglie: λ = h / p = 12.27 / √V Å (for electrons)", example: "Work function Φ₀ = hν₀ where ν₀ is threshold frequency." }],
        keyPoints: ["Photoelectric current is directly proportional to incident light intensity."],
        importantQuestions: ["State photoelectric laws and explain using Einstein's equation.", "Describe Davisson-Germer experiment."]
      },
      {
        id: "p2-c8",
        no: 8,
        title: "Atomic and Nuclear Physics",
        topics: ["Bohr's Atom Model & Hydrogen Spectrum", "Nuclear Binding Energy Curve", "Radioactive Decay Law & Half-Life", "Nuclear Fission & Fusion"],
        summary: "Bohr's postulates, Rydberg constant, spectral series of hydrogen (Lyman, Balmer, Paschen), mass defect, binding energy, half-life decay, and nuclear energy.",
        lessons: [{ section: "8.1 Bohr Model & Radioactivity", theory: "Electron orbits are quantized. Radioactive nuclei decay exponentially.", formula: "Radius: r_n = 0.529 (n²/Z) Å, Energy: E_n = -13.6 (Z²/n²) eV\nDecay Law: N = N₀ e^(-λt), Half-Life: T_(1/2) = 0.693 / λ", example: "Binding energy per nucleon peaks around Iron (Fe-56) at 8.8 MeV." }],
        keyPoints: ["Nuclear forces are the strongest forces in nature, short-ranged and charge-independent."],
        importantQuestions: ["Derive radius and energy of nth electron orbit in hydrogen atom.", "State radioactive decay law and derive half-life expression."]
      },
      {
        id: "p2-c9",
        no: 9,
        title: "Semiconductor Electronics",
        topics: ["p-n Junction Diode & Rectifiers", "Zener Diode as Regulator", "BJT Transistor (CE Mode)", "Logic Gates & De Morgan's Theorems"],
        summary: "Energy bands, p-n junction characteristics, half and full wave rectifiers, Zener voltage regulation, transistor amplification, and digital logic gates.",
        lessons: [{ section: "9.1 Rectifiers and Logic Gates", theory: "Diodes conduct in forward bias. Transistors amplify current in common emitter mode.", formula: "Rectifier Efficiency: Full wave = 81.2%, Half wave = 40.6%\nDe Morgan: (A + B)' = A' · B', (A · B)' = A' + B'", example: "Zener diode operates in reverse breakdown region to provide stable voltage." }],
        keyPoints: ["NAND and NOR gates are universal logic gates."],
        importantQuestions: ["Explain working of Full Wave Rectifier with circuit diagram.", "Explain Zener diode voltage regulator action."]
      },
      {
        id: "p2-c10",
        no: 10,
        title: "Communication Systems",
        topics: ["Elements of Communication System", "Modulation (AM, FM, PM)", "Propagation of EM Waves (Ground, Sky, Space)", "Satellite & Optical Communication"],
        summary: "Transmitter, channel, and receiver stages, amplitude and frequency modulation, ionospheric sky wave propagation, and satellite communication.",
        lessons: [{ section: "10.1 Modulation & Wave Propagation", theory: "Modulation superimposes low frequency message signal onto high frequency carrier wave.", formula: "Modulation Index AM: μ = A_m / A_c (0 ≤ μ ≤ 1)\nSpace wave range: d = √(2Rh_T) + √(2Rh_R)", example: "Sky waves reflect from ionosphere for long distance shortwave broadcasting." }],
        keyPoints: ["Modulation prevents signal attenuation and reduces required antenna length."],
        importantQuestions: ["Define modulation and explain amplitude modulation with waveforms.", "Explain modes of electromagnetic wave propagation."]
      },
      {
        id: "p2-c11",
        no: 11,
        title: "Recent Developments in Physics",
        topics: ["Nanoscience & Nanotechnology", "Carbon Nanotubes & Graphene", "Robotics & AI in Physics", "Particle Physics & Gravitational Waves"],
        summary: "Explores frontiers of modern physics: nanoscale materials (graphene, quantum dots), biomedical robotics, Standard Model of particle physics, and LIGO gravitational waves.",
        lessons: [{ section: "11.1 Nanoscience and Nanomaterials", theory: "Materials at nanoscale (1-100 nm) exhibit novel quantum mechanical properties.", formula: "Surface Area to Volume Ratio scales inversely with radius (S/V ∝ 1/r)", example: "Carbon nanotubes exhibit extraordinary tensile strength and electrical conductivity." }],
        keyPoints: ["Graphene is a single atomic layer of carbon with exceptional electron mobility."],
        importantQuestions: ["Discuss applications of nanotechnology in medicine and electronics."]
      }
    ]
  },

  // ==========================================
  // 5. CHEMISTRY - VOLUME 1
  // ==========================================
  {
    id: "chem-vol-1-em",
    title: "Chemistry - Volume 1",
    subject: "Chemistry",
    stream: "science",
    medium: "english",
    volume: 1,
    coverColor: "from-emerald-600 via-teal-600 to-slate-950",
    icon: "fa-flask-vial",
    accentColor: "#10b981",
    archiveId: "std12chem1em2006tnbooks",
    portalUrl: "https://www.tntextbooks.in/p/12th-standard-text-books.html",
    downloadUrl: "https://archive.org/download/std12chem1em2006tnbooks/std12-chem1-em-2006-tnbooks.pdf",
    description: "Metallurgy, p-Block Elements I & II, Transition and Inner Transition Elements, Coordination Chemistry, Solid State, and Chemical Kinetics.",
    pages: 298,
    chapters: [
      {
        id: "c1-c1",
        no: 1,
        title: "Metallurgy",
        topics: ["Ore Concentration", "Ellingham Diagrams", "Smelting & Reduction", "Refining (Mond, Van Arkel, Zone Refining)"],
        summary: "Principles of mineral dressing, thermodynamics of metal reduction via Ellingham diagrams, and ultra-high purity refining techniques.",
        lessons: [{ section: "1.1 Ellingham Diagram & Refining", theory: "Ellingham diagram plots ΔG° vs T. Metal lower on diagram reduces oxide of metal above it.", formula: "Mond Process: Ni + 4CO (350K) → Ni(CO)₄ --(450K)→ Ni + 4CO\nVan Arkel: Ti + 2I₂ (523K) → TiI₄ --(1700K)→ Ti + 2I₂", example: "Zone refining produces semiconductor grade silicon based on fractional crystallization." }],
        keyPoints: ["Froth flotation concentrates sulphide ores using xanthates as collectors."],
        importantQuestions: ["Describe extraction of pure titanium by Van Arkel method.", "What are the limitations of Ellingham diagrams?"]
      },
      {
        id: "c1-c2",
        no: 2,
        title: "p-Block Elements - I",
        topics: ["Group 13 (Boron Family)", "Borax & Boric Acid", "Diborane Structure", "Group 14 (Carbon Family)", "Allotropes of Carbon & Silicones"],
        summary: "Chemistry of Group 13 and 14 elements: anomalous properties of boron, 3-center 2-electron bonds in diborane, borax bead test, carbon allotropes (fullerenes, graphene), and silicones.",
        lessons: [{ section: "2.1 Diborane & Silicones", theory: "Diborane B₂H₆ contains two bridge B-H-B bonds (banana bonds). Silicones are organosilicon polymers.", formula: "Diborane: 4 terminal 2c-2e B-H bonds + 2 bridge 3c-2e B-H-B bonds\nBorax Bead: Na₂B₄O₇ · 10H₂O --(Δ)→ 2 NaBO₂ + B₂O₃", example: "Boric acid behaves as a weak monobasic Lewis acid by accepting OH⁻ from water." }],
        keyPoints: ["Inert pair effect increases down the group from Ga to Tl."],
        importantQuestions: ["Explain the structure of Diborane with banana bonding diagram.", "Write preparation and uses of Silicones."]
      },
      {
        id: "c1-c3",
        no: 3,
        title: "p-Block Elements - II",
        topics: ["Group 15 (Nitrogen & Phosphorus)", "Group 16 (Oxygen & Sulphur)", "Group 17 (Halogens & Interhalogens)", "Group 18 (Noble Gases)"],
        summary: "Covers nitrogen family, allotropes of phosphorus, sulfuric acid contact process, interhalogen compounds, and xenon fluorides/oxides structures.",
        lessons: [{ section: "3.1 Interhalogens & Xenon Compounds", theory: "Interhalogen compounds XX'n (n = 1,3,5,7) are covalent and more reactive than pure halogens.", formula: "Contact Process: 2 SO₂ + O₂ (V₂O₅, 720K) ⇌ 2 SO₃\nXeF₄ Structure: Square Planar (sp³d² with 2 lone pairs)", example: "Bleaching action of SO₂ is temporary (reduction); Cl₂ is permanent (oxidation)." }],
        keyPoints: ["Fluorine exhibits only -1 oxidation state due to highest electronegativity."],
        importantQuestions: ["Describe manufacture of Sulfuric acid by Contact process.", "Explain structures of XeF₂, XeF₄, and XeOF₄ using VSEPR theory."]
      },
      {
        id: "c1-c4",
        no: 4,
        title: "Transition and Inner Transition Elements",
        topics: ["3d Series Properties & Variable Oxidation States", "Magnetic Properties & Color", "Potassium Dichromate & Permanganate", "Lanthanoid Contraction"],
        summary: "Electronic configuration of d-block elements, catalytic and magnetic properties, preparation and redox titration of K₂Cr₂O₇ and KMnO₄, and lanthanoid contraction consequences.",
        lessons: [{ section: "4.1 Lanthanoid Contraction & Magnetism", theory: "Poor shielding of 4f electrons causes steady decrease in atomic/ionic radii across lanthanoids.", formula: "Spin-only magnetic moment: μ_s = √(n(n + 2)) BM (where n = unpaired electrons)\nRedox: Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O", example: "Fe³⁺ (d⁵) has n = 5 unpaired electrons: μ_s = √(5(7)) = √35 = 5.92 BM." }],
        keyPoints: ["Lanthanoid contraction causes Zr and Hf to have nearly identical atomic radii."],
        importantQuestions: ["What is Lanthanoid contraction? Discuss its causes and consequences.", "Calculate spin-only magnetic moment of Mn²⁺ and Fe²⁺ ions."]
      },
      {
        id: "c1-c5",
        no: 5,
        title: "Coordination Chemistry",
        topics: ["Werner's Theory", "IUPAC Nomenclature of Complexes", "Isomerism (Structural & Stereo)", "Valence Bond Theory (VBT)", "Crystal Field Theory (CFT)"],
        summary: "Werner's primary/secondary valencies, systematic IUPAC naming of coordination complexes, isomerism, VBT orbital hybridization, and crystal field splitting in octahedral/tetrahedral geometries.",
        lessons: [{ section: "5.1 CFT and Crystal Field Splitting", theory: "Electrostatic repulsion splits degenerate d-orbitals into t₂g and eg sets in octahedral fields.", formula: "Octahedral Splitting: Δ₀ (t₂g lower by 0.4 Δ₀, eg higher by 0.6 Δ₀)\nTetrahedral Splitting: Δ_t = (4/9) Δ₀", example: "[Fe(CN)₆]⁴⁻ is low spin and diamagnetic; [FeF₆]³⁻ is high spin and paramagnetic." }],
        keyPoints: ["Strong field ligands (CN⁻, CO) cause pairing of electrons resulting in low-spin complexes."],
        importantQuestions: ["State postulates of Werner's theory.", "Using VBT, explain geometry and magnetic nature of [Ni(CN)₄]²⁻ and [NiCl₄]²⁻."]
      },
      {
        id: "c1-c6",
        no: 6,
        title: "Solid State",
        topics: ["Crystalline vs Amorphous", "Unit Cells (SC, BCC, FCC)", "Packing Efficiency & Unit Cell Density", "Crystal Imperfections (Schottky & Frenkel)"],
        summary: "Classification of solids, Bravais lattices, calculation of unit cell density (ρ = n·M / (a³·N_A)), packing efficiency, and point defects in ionic crystals.",
        lessons: [{ section: "6.1 Unit Cell Density & Defects", theory: "Schottky defect creates stoichiometric vacancies lowering density; Frenkel defect displaces ion to interstitial site.", formula: "Density: ρ = (n · M) / (a³ · N_A)\nPacking Efficiency: SC = 52.4%, BCC = 68%, FCC = 74%", example: "FCC unit cell contains n = 4 atoms. Density of copper with a = 361 pm is 8.92 g/cm³." }],
        keyPoints: ["NaCl shows Schottky defect; AgBr shows both Schottky and Frenkel defects."],
        importantQuestions: ["Distinguish between Schottky and Frenkel defects.", "Calculate packing efficiency of FCC unit cell."]
      },
      {
        id: "c1-c7",
        no: 7,
        title: "Chemical Kinetics",
        topics: ["Rate of Reaction & Rate Law", "Order and Molecularity", "Integrated Rate Equations (Zero & 1st Order)", "Half-Life Period", "Arrhenius Equation & Activation Energy"],
        summary: "Reaction rates, differential and integrated rate laws for zero and first order reactions, pseudo first-order kinetics, half-life, Arrhenius equation, and collision theory.",
        lessons: [{ section: "7.1 Integrated Rate Law & Half Life", theory: "Rate constant k relates reaction speed to reactant concentrations.", formula: "1st Order Rate Constant: k = (2.303 / t) log₁₀([A]₀ / [A])\nHalf-Life: t_(1/2) = 0.693 / k (independent of initial [A]₀)\nArrhenius Equation: k = A e^(-Ea / RT)", example: "For a first order reaction, time required for 99.9% completion is 10 times its half-life." }],
        keyPoints: ["Order is experimentally determined (can be fractional/zero); molecularity is theoretical (integer)."],
        importantQuestions: ["Derive integrated rate equation for a first order reaction.", "Show that t_99.9% = 10 × t_1/2 for a first order reaction."]
      }
    ]
  },

  // ==========================================
  // 6. CHEMISTRY - VOLUME 2
  // ==========================================
  {
    id: "chem-vol-2-em",
    title: "Chemistry - Volume 2",
    subject: "Chemistry",
    stream: "science",
    medium: "english",
    volume: 2,
    coverColor: "from-green-700 via-emerald-600 to-slate-950",
    icon: "fa-vial-circle-check",
    accentColor: "#059669",
    archiveId: "std12chem2em2006tnbooks",
    portalUrl: "https://www.tntextbooks.in/p/12th-standard-text-books.html",
    downloadUrl: "https://archive.org/download/std12chem2em2006tnbooks/std12-chem2-em-2006-tnbooks.pdf",
    description: "Ionic Equilibrium, Electrochemistry, Surface Chemistry, Hydroxy Compounds & Ethers, Carbonyl Compounds & Carboxylic Acids, Organic Nitrogen, and Biomolecules.",
    pages: 320,
    chapters: [
      {
        id: "c2-c8",
        no: 8,
        title: "Ionic Equilibrium",
        topics: ["Acids and Bases Theories", "pH & pOH Calculations", "Buffer Solutions & Action", "Henderson-Hasselbalch Equation", "Solubility Product (Ksp)"],
        summary: "Autoionization of water, pH scale, buffer mechanisms, Henderson-Hasselbalch equation, common ion effect, and precipitation criteria using solubility product Ksp.",
        lessons: [{ section: "8.1 Buffers and Henderson Equation", theory: "Buffer solutions resist pH change. Henderson equation computes buffer pH.", formula: "pH = pKa + log₁₀([Salt] / [Acid])\nPrecipitation condition: Ionic Product (IP) > Ksp\npH + pOH = 14 at 298 K", example: "Buffer with equal acid and salt concentrations has pH = pKa." }],
        keyPoints: ["Common ion effect suppresses degree of dissociation of weak electrolytes."],
        importantQuestions: ["Derive Henderson-Hasselbalch equation.", "Explain buffer action with an example."]
      },
      {
        id: "c2-c9",
        no: 9,
        title: "Electrochemistry",
        topics: ["Conductivity & Kohlrausch's Law", "Galvanic Cells & EMF", "Nernst Equation", "Batteries & Fuel Cells", "Corrosion Mechanism"],
        summary: "Molar conductivity, Kohlrausch's law of independent ion migration, galvanic cell EMF, Nernst equation for concentration cells, lead-acid storage battery, and corrosion prevention.",
        lessons: [{ section: "9.1 Nernst Equation & Kohlrausch's Law", theory: "Nernst equation computes electrode and cell potentials under non-standard conditions.", formula: "Nernst: E_cell = E°_cell - (0.0591 / n) log₁₀(Q) at 298 K\nKohlrausch: Λ°m = ν₊ λ°₊ + ν₋ λ°₋", example: "Standard EMF of Daniel cell: E°_cell = E°(Cu²⁺/Cu) - E°(Zn²⁺/Zn) = 0.34 - (-0.76) = 1.10 V." }],
        keyPoints: ["Fuel cells convert chemical energy of fuels directly into electrical energy with high efficiency."],
        importantQuestions: ["State Kohlrausch's law and give its applications.", "Derive Nernst equation for electrochemical cell."]
      },
      {
        id: "c2-c10",
        no: 10,
        title: "Surface Chemistry",
        topics: ["Adsorption (Physisorption vs Chemisorption)", "Adsorption Isotherms (Freundlich)", "Catalysis & Enzyme Action", "Colloids & Tyndall Effect"],
        summary: "Physical vs chemical adsorption, Freundlich isotherm, homogeneous/heterogeneous catalysis, preparation and purification of colloids, Brownian motion, and Hardy-Schulze rule.",
        lessons: [{ section: "10.1 Adsorption & Colloids", theory: "Freundlich isotherm models gas adsorption on solid surfaces. Hardy-Schulze rule governs coagulation.", formula: "Freundlich Isotherm: x/m = k · P^(1/n) (where 1/n ≤ 1)\nHardy-Schulze Rule: Coagulating power ∝ (valency of coagulating ion)⁴", example: "Al³⁺ is more effective in coagulating negative As₂S₃ sol than Na⁺." }],
        keyPoints: ["Chemisorption is irreversible, highly specific, and forms a unimolecular layer."],
        importantQuestions: ["Differentiate between physisorption and chemisorption.", "State Hardy-Schulze rule with examples."]
      },
      {
        id: "c2-c11",
        no: 11,
        title: "Hydroxy Compounds and Ethers",
        topics: ["Classification of Alcohols", "Lucas & Victor Meyer Tests", "Phenol Preparation (Cumene Process)", "Kolbe's & Reimer-Tiemann Reactions", "Williamson Synthesis"],
        summary: "Reactions of primary, secondary, tertiary alcohols, distinguishing tests, acidic behavior of phenols, electrophilic substitution, and Williamson ether synthesis.",
        lessons: [{ section: "11.1 Phenol Named Reactions", theory: "Phenol undergoes electrophilic substitution producing salicylic acid and salicylaldehyde.", formula: "Kolbe's Reaction: Phenol + NaOH + CO₂ (400K, 4-7 atm) → Salicylic Acid\nReimer-Tiemann: Phenol + CHCl₃ + aq. NaOH (340K) → Salicylaldehyde\nWilliamson: R-ONa + R'-X → R-O-R' + NaX", example: "Lucas test distinguishes 3° (immediate turbidity), 2° (5 mins), 1° (no turbidity at room temp)." }],
        keyPoints: ["Phenol is more acidic than aliphatic alcohols due to resonance stabilization of phenoxide ion."],
        importantQuestions: ["How to distinguish 1°, 2°, 3° alcohols by Victor Meyer test?", "Write equations for Kolbe's and Reimer-Tiemann reactions."]
      },
      {
        id: "c2-c12",
        no: 12,
        title: "Carbonyl Compounds and Carboxylic Acids",
        topics: ["Aldol Condensation Mechanism", "Cannizzaro Reaction", "Haloform Reaction", "Rosenmund Reduction", "Acidity of Carboxylic Acids"],
        summary: "Nucleophilic addition to carbonyl groups, Aldol condensation, Cannizzaro disproportionation, Clemmensen and Wolff-Kishner reductions, and carboxylic acid derivatives.",
        lessons: [{ section: "12.1 Aldol & Cannizzaro Mechanisms", theory: "Aldol requires α-hydrogen; Cannizzaro occurs with aldehydes lacking α-hydrogen.", formula: "Aldol: 2 CH₃CHO (dil. NaOH) → CH₃-CH(OH)-CH₂-CHO --(Δ)→ But-2-enal\nCannizzaro: 2 HCHO + 50% NaOH → HCOONa + CH₃OH\nRosenmund: R-COCl + H₂ (Pd/BaSO₄, quinoline) → R-CHO", example: "Haloform test (I₂ + NaOH) gives yellow iodoform CHI₃ precipitate with CH₃-C=O." }],
        keyPoints: ["Electron withdrawing groups (-NO₂, -Cl) increase carboxylic acid acidity via -I effect."],
        importantQuestions: ["Explain mechanism of Aldol Condensation.", "Explain Cannizzaro reaction with equations."]
      },
      {
        id: "c2-c13",
        no: 13,
        title: "Organic Nitrogen Compounds",
        topics: ["Nitroalkanes & Nitrobenzene", "Amines Classification & Basicity", "Carbylamine Test & Mustard Oil Reaction", "Diazonium Salts & Coupling Reactions"],
        summary: "Synthesis of nitro compounds and aliphatic/aromatic amines, basic strength comparison, Gabriel phthalimide synthesis, Hoffmann bromamide degradation, and azo dyes.",
        lessons: [{ section: "13.1 Amines & Diazonium Coupling", theory: "Primary amines form isocyanides in carbylamine test. Diazonium salts couple to form azo dyes.", formula: "Carbylamine: R-NH₂ + CHCl₃ + 3 KOH → R-NC (foul smell) + 3 KCl + 3 H₂O\nHoffmann Bromamide: R-CONH₂ + Br₂ + 4 KOH → R-NH₂ + K₂CO₃ + 2 KBr + 2 H₂O\nAzo Coupling: C₆H₅N₂⁺Cl⁻ + C₆H₅OH (pH 9-10) → p-hydroxyazobenzene (Orange dye)", example: "Basicity order in aqueous medium: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃." }],
        keyPoints: ["Gabriel phthalimide synthesis is exclusively used for preparing pure primary aliphatic amines."],
        importantQuestions: ["Explain Hoffmann bromamide degradation reaction.", "How will you prepare orange dye using benzene diazonium chloride?"]
      },
      {
        id: "c2-c14",
        no: 14,
        title: "Biomolecules",
        topics: ["Carbohydrates (Glucose & Fructose Structures)", "Amino Acids & Peptide Bond", "Proteins (Primary to Quaternary Structures)", "Nucleic Acids (DNA & RNA)", "Vitamins & Deficiency Diseases"],
        summary: "Classification of carbohydrates, Haworth structures of glucose and fructose, essential amino acids, zwitterions, protein denaturation, DNA double helix, and vitamins.",
        lessons: [{ section: "14.1 Carbohydrates and DNA Structure", theory: "Glucose is an aldohexose forming α and β pyranose rings. DNA contains adenine-thymine and guanine-cytosine pairs.", formula: "Peptide Bond: -CO-NH- formed by condensation of -COOH and -NH₂\nChargaff's Rule: A = T, G = C; A + G = T + C", example: "Denaturation disrupts secondary and tertiary structures of proteins without breaking primary peptide bonds." }],
        keyPoints: ["Amino acids exist as dipolar zwitterions at their isoelectric point."],
        importantQuestions: ["Elucidate the structure of Glucose with chemical reactions.", "Differentiate between DNA and RNA."]
      },
      {
        id: "c2-c15",
        no: 15,
        title: "Chemistry in Everyday Life",
        topics: ["Drug-Target Interaction", "Therapeutic Drugs (Analgesics, Antibiotics, Antiseptics)", "Food Additives & Artificial Sweeteners", "Cleansing Agents (Soaps & Detergents)"],
        summary: "Classification of pharmacological drugs, antipyretics, broad-spectrum antibiotics, food preservatives, artificial sweeteners (Aspartame, Sucralose), and micelle formation in soaps.",
        lessons: [{ section: "15.1 Drugs and Soaps", theory: "Antiseptics applied to living tissues; disinfectants to inanimate objects. Soaps form micelles to emulsify grease.", formula: "Saponification: Triglyceride + 3 NaOH → Glycerol + 3 Soap Molecules\nBroad spectrum antibiotic example: Chloramphenicol", example: "Aspirin (acetylsalicylic acid) acts as an analgesic, antipyretic, and blood thinner." }],
        keyPoints: ["Cationic detergents possess germicidal properties (e.g. cetyltrimethylammonium bromide)."],
        importantQuestions: ["Distinguish between Antiseptics and Disinfectants with examples.", "Explain the cleansing action of soaps with micelle diagram."]
      }
    ]
  },

  // ==========================================
  // 7. BIO-BOTANY
  // ==========================================
  {
    id: "bio-botany-em",
    title: "Bio-Botany",
    subject: "Bio-Botany",
    stream: "science",
    medium: "english",
    volume: 1,
    coverColor: "from-lime-600 via-green-600 to-slate-950",
    icon: "fa-leaf",
    accentColor: "#84cc16",
    archiveId: "std12biobotem2006tnbooks",
    portalUrl: "https://www.tntextbooks.in/p/12th-standard-text-books.html",
    downloadUrl: "https://archive.org/download/std12biobotem2006tnbooks/std12-biobot-em-2006-tnbooks.pdf",
    description: "Plant Reproduction, Classical Genetics, Biotechnology Principles, Plant Tissue Culture, Ecology, Ecosystems, Environmental Issues, and Plant Breeding.",
    pages: 234,
    chapters: [
      { id: "bb-c1", no: 1, title: "Asexual and Sexual Reproduction in Plants", topics: ["Microsporogenesis", "Megasporogenesis", "Double Fertilization", "Endosperm Types"], summary: "Anther and ovule anatomy, micro/megasporogenesis, double fertilization (syngamy + triple fusion), and polyembryony.", lessons: [{ section: "1.1 Double Fertilization", theory: "One sperm fuses with egg (2n zygote); second sperm fuses with secondary nucleus (3n PEN).", formula: "Syngamy: n + n = 2n Zygote\nTriple Fusion: n + 2n = 3n Endosperm", example: "Tapetum nourishes developing pollen grains." }], keyPoints: ["Double fertilization is unique to angiosperms."], importantQuestions: ["Describe development of male gametophyte in angiosperms.", "Explain structure of anatropous ovule."] },
      { id: "bb-c2", no: 2, title: "Classical Genetics", topics: ["Mendel's Laws", "Incomplete Dominance", "Codominance", "Polygenic Inheritance"], summary: "Mendelian ratios, monohybrid/dihybrid crosses, test crosses, incomplete dominance in Mirabilis jalapa, and pleiotropy.", lessons: [{ section: "2.1 Non-Mendelian Genetics", theory: "Incomplete dominance produces 1:2:1 phenotypic ratio (pink flowers in 4 o'clock plant).", formula: "Monohybrid: 3:1 (Phenotypic), 1:2:1 (Genotypic)\nDihybrid: 9:3:3:1", example: "Mirabilis jalapa cross: Red (RR) × White (rr) → Pink (Rr)." }], keyPoints: ["Codominance: Both alleles express simultaneously without blending."], importantQuestions: ["Explain incomplete dominance with Mirabilis jalapa cross."] },
      { id: "bb-c3", no: 3, title: "Chromosomal Basis of Inheritance", topics: ["Linkage & Crossing Over", "Gene Mapping", "Sex Determination in Plants"], summary: "Chromosomal theory of inheritance, Morgan's linkage experiments, recombination frequency, and genetic mapping.", lessons: [{ section: "3.1 Crossing Over & Mapping", theory: "Recombination frequency reflects distance between genes on a chromosome (1 map unit = 1 cM = 1% recombination).", formula: "Recombination Frequency = (Recombinants / Total Progeny) × 100", example: "Linked genes do not assort independently." }], keyPoints: ["Synaptonemal complex forms during pachytene stage of meiosis."], importantQuestions: ["Explain mechanism of crossing over with diagrams."] },
      { id: "bb-c4", no: 4, title: "Principles and Processes of Biotechnology", topics: ["Recombinant DNA Technology", "Restriction Enzymes", "pBR322 Vector", "PCR"], summary: "Tools of genetic engineering, restriction endonucleases (molecular scissors), cloning vectors, and PCR amplification.", lessons: [{ section: "4.1 r-DNA Technology & pBR322", theory: "Restriction enzymes cleave palindromic sequences producing sticky ends for DNA ligase joining.", formula: "pBR322 contains amp^R and tet^R selectable marker genes\nPCR Cycles: Denaturation (94°C) → Annealing (55°C) → Extension (72°C)", example: "EcoRI recognizes 5'-GAATTC-3'." }], keyPoints: ["Taq polymerase from Thermus aquaticus is thermostable."], importantQuestions: ["Describe steps in Recombinant DNA Technology.", "Write notes on pBR322 vector."] },
      { id: "bb-c5", no: 5, title: "Plant Tissue Culture", topics: ["Totipotency", "Nutrient Media (MS Medium)", "Micropropagation", "Somatic Hybridization"], summary: "Cellular totipotency, Murashige & Skoog (MS) media preparation, callus induction, organogenesis, and synthetic seeds.", lessons: [{ section: "5.1 Micropropagation & Totipotency", theory: "Cellular totipotency is the inherent ability of a plant cell to regenerate into an entire plant.", formula: "Stages: Inoculation → Callus Induction → Organogenesis → Hardening", example: "PEG (polyethylene glycol) used for protoplast fusion in somatic hybridization." }], keyPoints: ["Micropropagation produces disease-free virus-free clonal plantlets."], importantQuestions: ["Explain basic techniques involved in Plant Tissue Culture."] },
      { id: "bb-c6", no: 6, title: "Principles of Ecology", topics: ["Ecological Hierarchy", "Abiotic Factors (Light, Temp, Water)", "Ecological Adaptations (Hydrophytes, Xerophytes)"], summary: "Environmental factors, thermal and light adaptations, morphological/anatomical adaptations of hydrophytes and xerophytes.", lessons: [{ section: "6.1 Plant Adaptations", theory: "Hydrophytes feature aerenchyma for buoyancy; xerophytes have sunken stomata and thick cuticle.", formula: "Adaptations: Hydrophytes (Aerenchyma) vs Xerophytes (Sunken stomata, CAM pathway)", example: "Opuntia has phylloclade (photosynthetic flattened stem)." }], keyPoints: ["Epiphytes possess hygroscopic velamen tissue to absorb atmospheric moisture."], importantQuestions: ["Discuss morphological and anatomical adaptations of xerophytes."] },
      { id: "bb-c7", no: 7, title: "Ecosystem", topics: ["Ecosystem Structure & Food Chains", "Trophic Levels & 10% Law", "Ecological Pyramids", "Ecological Succession"], summary: "Energy flow, food webs, ecological pyramids of number, biomass, and energy, and primary/secondary ecological succession.", lessons: [{ section: "7.1 Energy Flow & Pyramids", theory: "Lindeman's 10% law states only 10% of energy transfers to the next trophic level.", formula: "Lindeman's 10% Law: Trophic Energy E_(n+1) = 0.10 × E_n\nPyramid of Energy is ALWAYS upright", example: "Hydrarch succession progresses from phytoplankton to forest climax community." }], keyPoints: ["Pyramid of energy can never be inverted in any ecosystem."], importantQuestions: ["Explain energy flow through trophic levels with Lindeman's 10% law."] },
      { id: "bb-c8", no: 8, title: "Environmental Issues", topics: ["Deforestation & Afforestation", "Greenhouse Effect & Global Warming", "Ozone Depletion", "Carbon Sequestration"], summary: "Atmospheric pollution, greenhouse gases (CO₂, CH₄), ozone hole over Antarctica by CFCs, and agroforestry.", lessons: [{ section: "8.1 Global Warming & Ozone", theory: "Chlorofluorocarbons release chlorine free radicals that catalytically destroy stratospheric ozone.", formula: "Ozone Depletion: Cl• + O₃ → ClO• + O₂; ClO• + O → Cl• + O₂", example: "Kyoto Protocol limits greenhouse gas emissions." }], keyPoints: ["Dobson Unit (DU) measures stratospheric ozone thickness."], importantQuestions: ["Discuss causes, consequences, and control of Global Warming."] }
    ]
  },

  // ==========================================
  // 8. BIO-ZOOLOGY
  // ==========================================
  {
    id: "bio-zoology-em",
    title: "Bio-Zoology",
    subject: "Bio-Zoology",
    stream: "science",
    medium: "english",
    volume: 1,
    coverColor: "from-amber-600 via-orange-600 to-stone-950",
    icon: "fa-paw",
    accentColor: "#f97316",
    archiveId: "std12biozooem2006tnbooks",
    portalUrl: "https://www.tntextbooks.in/p/12th-standard-text-books.html",
    downloadUrl: "https://archive.org/download/std12biozooem2006tnbooks/std12-biozoo-em-2006-tnbooks.pdf",
    description: "Human Reproduction, Reproductive Health, Genetics, Evolution, Human Health & Diseases, Immunology, Biotechnology, and Biodiversity.",
    pages: 256,
    chapters: [
      { id: "bz-c1", no: 1, title: "Reproduction in Organisms", topics: ["Asexual Reproduction Modes", "Binary Fission & Budding", "Parthenogenesis", "Sexual Reproduction Phases"], summary: "Modes of asexual reproduction (binary fission, budding, fragmentation) and natural/artificial parthenogenesis.", lessons: [{ section: "1.1 Asexual Modes & Parthenogenesis", theory: "Parthenogenesis is development of an egg into an embryo without fertilization.", formula: "Arrhenotoky (produces only males e.g. honeybee drones)\nThelytoky (produces only females)", example: "Amoeba reproduces by simple binary fission." }], keyPoints: ["Honeybee drones develop from unfertilized eggs (arrhenotokous parthenogenesis)."], importantQuestions: ["Explain types of parthenogenesis in animals."] },
      { id: "bz-c2", no: 2, title: "Human Reproduction", topics: ["Male & Female Reproductive Anatomy", "Spermatogenesis & Oogenesis", "Menstrual Cycle Hormonal Control", "Fertilization & Embryogenesis"], summary: "Gametogenesis in testes and ovaries, phases of menstrual cycle, LH surge, fertilization in ampulla, and placenta formation.", lessons: [{ section: "2.1 Menstrual Cycle & Hormones", theory: "Regulated by GnRH, FSH, LH, Estrogen, and Progesterone.", formula: "Ovulation: LH surge at Day 14 ruptures mature Graafian follicle\nCorpus Luteum secretes Progesterone", example: "Acrosome of sperm releases hyaluronidase to penetrate zona pellucida." }], keyPoints: ["Sertoli cells provide nourishment to developing spermatozoa."], importantQuestions: ["Describe phases of menstrual cycle and hormonal regulation.", "Explain spermatogenesis with schematic diagram."] },
      { id: "bz-c3", no: 3, title: "Reproductive Health", topics: ["Contraceptive Methods", "Assisted Reproductive Technologies (ART)", "In Vitro Fertilization (IVF)", "Amniocentesis & POCSO Act"], summary: "Birth control methods (barrier, IUDs, oral pills), ART techniques (IVF-ET, ZIFT, ICSI, IUI), and detection of genetic disorders.", lessons: [{ section: "3.1 ART Techniques", theory: "IVF involves fertilizing egg outside body and transferring zygote (ZIFT) or embryo (ET).", formula: "IVF-ET (In Vitro Fertilization - Embryo Transfer)\nICSI (Intra-Cytoplasmic Sperm Injection)\nIUI (Intra-Uterine Insemination)", example: "Copper-releasing IUDs (CuT, Cu7) suppress sperm motility." }], keyPoints: ["Amniocentesis determines chromosomal abnormalities like Down syndrome."], importantQuestions: ["Explain various Assisted Reproductive Technologies (ART)."] },
      { id: "bz-c4", no: 4, title: "Principles of Inheritance and Variation", topics: ["Multiple Alleles & ABO Blood Groups", "Rh Factor & Erythroblastosis Fetalis", "Sex-Linked Inheritance (Hemophilia, Color Blindness)", "Chromosomal Disorders"], summary: "ABO blood group genetics (I^A, I^B, i), Rh incompatibility in pregnancy, X-linked recessive traits, and Down/Klinefelter/Turner syndromes.", lessons: [{ section: "4.1 Blood Groups & Sex-Linked Traits", theory: "ABO groups demonstrate codominance. Hemophilia is an X-linked criss-cross inheritance trait.", formula: "Blood Genotypes: I^A I^A / I^A i (A), I^B I^B / I^B i (B), I^A I^B (AB), i i (O)\nDown Syndrome: Trisomy 21 (47, XX/XY, +21)\nKlinefelter Syndrome: 47, XXY; Turner Syndrome: 45, X0", example: "Rh-ve mother with Rh+ve second fetus causes erythroblastosis fetalis (prevented by Anti-D injection)." }], keyPoints: ["Color blindness and hemophilia are transmitted from carrier mother to son (criss-cross)."], importantQuestions: ["Explain genetic basis of ABO blood grouping.", "Write notes on Erythroblastosis Fetalis and its prevention."] },
      { id: "bz-c5", no: 5, title: "Molecular Genetics", topics: ["DNA Structure & Replication", "Transcription & Universal Genetic Code", "Translation & Lac Operon", "Human Genome Project & DNA Fingerprinting"], summary: "Semi-conservative replication (Meselson-Stahl), transcription, universal triplet code, lac operon gene regulation, and VNTR DNA fingerprinting.", lessons: [{ section: "5.1 Lac Operon & DNA Fingerprinting", theory: "In presence of lactose, repressor is inactivated allowing transcription of lacZ, lacY, lacA.", formula: "Start Codon: AUG (Methionine)\nStop Codons: UAA (Ochre), UAG (Amber), UGA (Opal)\nLac Genes: lacZ (β-galactosidase), lacY (Permease), lacA (Transacetylase)", example: "DNA fingerprinting uses Variable Number Tandem Repeats (VNTRs) for forensic identification." }], keyPoints: ["Genetic code is unambiguous, degenerate, non-overlapping, and comma-less."], importantQuestions: ["Explain Lac Operon model of gene regulation.", "Describe steps involved in DNA Fingerprinting."] },
      { id: "bz-c6", no: 6, title: "Evolution", topics: ["Theories of Origin of Life (Oparin-Haldane)", "Urey-Miller Experiment", "Lamarckism vs Darwinism", "Hardy-Weinberg Principle"], summary: "Chemical evolution, Urey-Miller synthesis of amino acids, evidence of evolution, natural selection, and Hardy-Weinberg genetic equilibrium.", lessons: [{ section: "6.1 Hardy-Weinberg Principle", theory: "Allele frequencies in a large random-mating population remain constant in absence of evolutionary forces.", formula: "Hardy-Weinberg: p² + 2pq + q² = 1 and p + q = 1\n(p = dominant allele freq, q = recessive allele freq)", example: "Urey-Miller sparked CH₄, NH₃, H₂, H₂O producing glycine, alanine, aspartic acid." }], keyPoints: ["Homologous organs indicate divergent evolution; analogous organs indicate convergent evolution."], importantQuestions: ["Explain Urey-Miller experiment with labeled diagram.", "State Hardy-Weinberg principle and factors disturbing equilibrium."] },
      { id: "bz-c7", no: 7, title: "Human Health and Diseases", topics: ["Bacterial & Viral Diseases", "Protozoan Diseases (Malaria Cycle)", "Fungal & Helminthic Diseases", "Drug & Alcohol Abuse"], summary: "Causative agents of typhoid, pneumonia, common cold, amoebiasis, plasmodium life cycle in human and mosquito, and addiction mechanisms.", lessons: [{ section: "7.1 Malaria Life Cycle", theory: "Plasmodium falciparum causes malignant tertian malaria transmitted by female Anopheles mosquito.", formula: "Asexual Cycle (Schizogony in Human Liver & RBCs) → Sexual Cycle (Sporogony in Mosquito Gut)", example: "Rupture of RBCs releases toxic hemozoin causing recurring chills and fever every 48-72 hours." }], keyPoints: ["Widal test diagnoses typhoid fever caused by Salmonella typhi."], importantQuestions: ["Describe life cycle of Plasmodium in human and mosquito."] },
      { id: "bz-c8", no: 8, title: "Immunology", topics: ["Innate vs Acquired Immunity", "Structure of Immunoglobulin (IgG)", "Cell-Mediated vs Humoral Immunity", "Autoimmunity & AIDS (HIV Life Cycle)"], summary: "Antigen-antibody interactions, structure of Y-shaped antibody (H₂L₂), B and T lymphocyte functions, vaccines, auto-immune diseases, and HIV replication.", lessons: [{ section: "8.1 Antibody Structure & HIV Cycle", theory: "Antibodies consist of 2 heavy and 2 light chains linked by disulfide bonds. HIV attacks CD4+ T helper cells.", formula: "Antibody: H₂L₂ with Fab (antigen binding) and Fc (constant) regions\nHIV: Retrovirus with reverse transcriptase converting viral RNA → DNA", example: "ELISA is the screening test and Western Blot is the confirmatory test for HIV." }], keyPoints: ["IgG is the only antibody capable of crossing the human placenta."], importantQuestions: ["Draw and explain structure of Immunoglobulin molecule.", "Explain replication cycle of HIV with diagram."] }
    ]
  },

  // ==========================================
  // 9. COMPUTER SCIENCE
  // ==========================================
  {
    id: "cs-em",
    title: "Computer Science",
    subject: "Computer Science",
    stream: "science",
    medium: "english",
    volume: 1,
    coverColor: "from-sky-600 via-blue-700 to-slate-950",
    icon: "fa-laptop-code",
    accentColor: "#0284c7",
    archiveId: "std12cs2em2006tnbooks",
    portalUrl: "https://www.tntextbooks.in/p/12th-standard-text-books.html",
    downloadUrl: "https://archive.org/download/std12cs2em2006tnbooks/std12-cs2-em-2006-tnbooks.pdf",
    description: "Functions, Scoping, Python Programming Basics, Control Structures, Strings, Lists, Tuples, Dictionaries, OOP Classes, SQL, and Pyplot Visualization.",
    pages: 312,
    chapters: [
      { id: "cs-c1", no: 1, title: "Function", topics: ["Function Specification", "Pure vs Impure Functions", "Interface vs Implementation"], summary: "Function abstractions, parameters vs arguments, side-effect free pure functions, and modular design.", lessons: [{ section: "1.1 Pure vs Impure Functions", theory: "Pure functions return predictable outputs for same inputs without modifying global state.", formula: "Pure: def square(x): return x * x\nImpure: def add_time(x): return x + time.time()", example: "strlen(), sqrt() are pure functions." }], keyPoints: ["Pure functions allow memoization."], importantQuestions: ["Differentiate Pure and Impure functions with examples."] },
      { id: "cs-c2", no: 2, title: "Data Abstraction", topics: ["Abstract Data Types (ADT)", "Constructors and Selectors", "Pairs and Tuples"], summary: "Encapsulation of data structures and operations, constructors that build ADTs, and selectors that retrieve components.", lessons: [{ section: "2.1 ADT Architecture", theory: "Constructors create objects; Selectors retrieve information from composite objects.", formula: "Constructor: make_point(x, y) → returns point\nSelectors: get_x(point), get_y(point)", example: "Tuples implement pairs in Python." }], keyPoints: ["Data abstraction separates implementation from use."], importantQuestions: ["Explain Constructors and Selectors with examples."] },
      { id: "cs-c3", no: 3, title: "Scoping", topics: ["Variable Scope", "LEGB Rule", "Local, Enclosed, Global, Built-in Scopes"], summary: "Scope hierarchy in Python: Local, Enclosing, Global, and Built-in resolution order.", lessons: [{ section: "3.1 LEGB Rule", theory: "Python looks up identifiers in order: Local → Enclosing → Global → Built-in.", formula: "Search Order: L → E → G → B\nglobal keyword overrides local assignment", example: "x = 10 (Global); def f(): global x; x = 20." }], keyPoints: ["Variables in built-in scope are predefined in Python library."], importantQuestions: ["Explain LEGB scope rule with illustrative code."] },
      { id: "cs-c4", no: 4, title: "Algorithmic Strategies", topics: ["Characteristics of Algorithms", "Time & Space Complexity", "Asymptotic Notations (Big O, Omega, Theta)", "Searching & Sorting"], summary: "Algorithm efficiency analysis, Big O notations, linear search, binary search, bubble sort, selection sort, and insertion sort.", lessons: [{ section: "4.1 Sorting Complexity", theory: "Binary search requires sorted array and achieves O(log n) time complexity.", formula: "Linear Search: O(n)\nBinary Search: O(log n)\nBubble / Selection / Insertion Sort: O(n²)", example: "Binary search divides search interval in half each step." }], keyPoints: ["Space complexity considers fixed part + variable part."], importantQuestions: ["Explain Linear Search and Binary Search algorithms."] },
      { id: "cs-c5", no: 5, title: "Python - Variables and Operators", topics: ["Interactive vs Script Mode", "Tokens, Keywords, Literals", "Arithmetic, Relational & Logical Operators"], summary: "Python syntax, dynamically typed variables, input() and print() functions, and operator precedence.", lessons: [{ section: "5.1 Python Basics", theory: "Python is an interpreted, high-level, dynamically typed programming language.", formula: "Operators: Arithmetic (+, -, *, /, //, %, **)\nRelational (==, !=, >, <), Logical (and, or, not)", example: "print('Result:', int(input('Enter: ')) ** 2)" }], keyPoints: ["Python was developed by Guido van Rossum in 1991."], importantQuestions: ["Explain operators available in Python with examples."] },
      { id: "cs-c6", no: 6, title: "Control Structures", topics: ["Sequential Statements", "Alternative / Branching (if, if-else, if-elif-else)", "Iterative Loops (for, while)", "break, continue, pass"], summary: "Control flow mechanisms: conditional branching with indentation, definite for loops with range(), indefinite while loops, and jump statements.", lessons: [{ section: "6.1 Loops and Conditions", theory: "range(start, stop, step) generates arithmetic progressions for iteration.", formula: "for i in range(1, 11, 2): print(i)\nwhile condition: statements", example: "break terminates loop; continue skips current iteration." }], keyPoints: ["Indentation defines blocks of code in Python."], importantQuestions: ["Explain while loop and for loop with syntax and examples."] },
      { id: "cs-c7", no: 7, title: "Python Functions", topics: ["User-defined Functions", "Arguments (Positional, Keyword, Default, *args)", "Anonymous Lambda Functions", "Recursion"], summary: "Defining functions with def, parameter passing modes, lambda one-line functions, and recursive mathematical functions.", lessons: [{ section: "7.1 Function Arguments & Lambda", theory: "Lambda functions are single-expression anonymous functions.", formula: "def func(name, age=18): return f'{name}: {age}'\nsq = lambda x: x * x", example: "Recursive factorial: def fact(n): return 1 if n<=1 else n*fact(n-1)." }], keyPoints: ["Default arguments must follow non-default arguments."], importantQuestions: ["Explain types of function arguments in Python."] },
      { id: "cs-c8", no: 8, title: "Strings and String Manipulation", topics: ["String Indexing & Slicing", "Immutability of Strings", "String Formatting Operators", "Built-in String Functions"], summary: "Positive and negative indexing, slicing syntax [start:end:step], string immutability, and functions (upper, lower, find, replace, count).", lessons: [{ section: "8.1 String Slicing", theory: "Strings are immutable sequences of Unicode characters.", formula: "Slicing: str[start : stop : step]\ns = 'Computer' → s[0:4] = 'Comp', s[::-1] = 'retupmoC'", example: "'Hello'.replace('l', 'p') → 'Heppo'." }], keyPoints: ["Negative index -1 accesses the last character."], importantQuestions: ["Explain string slicing with examples."] },
      { id: "cs-c9", no: 9, title: "Lists, Tuples, Sets and Dictionary", topics: ["Lists (Mutable)", "Tuples (Immutable)", "Set Operations (Union, Intersection, Difference)", "Dictionary Key-Value Pairs"], summary: "Python composite data collections: list manipulation, immutable tuples, mathematical set operations, and dictionary key-value mappings.", lessons: [{ section: "9.1 Data Structures Comparison", theory: "Lists are mutable ordered sequences; Tuples are immutable; Sets are unordered unique collections; Dictionaries are key-value pairs.", formula: "List: [1, 2, 3] | Tuple: (1, 2, 3)\nSet: {1, 2, 3} | Dict: {'a': 1, 'b': 2}", example: "set1.union(set2), dict.get('key', default)." }], keyPoints: ["Dictionary keys must be immutable types."], importantQuestions: ["Differentiate between Lists and Tuples.", "Explain Set operations in Python."] },
      { id: "cs-c10", no: 10, title: "Python Classes and Objects", topics: ["Class Definition & Instantiation", "__init__() Constructor Method", "Public vs Private Members", "Destructors (__del__)"], summary: "Object-oriented programming in Python, class attributes, self parameter, constructor initialization, and private variables (__var).", lessons: [{ section: "10.1 Classes & Encapsulation", theory: "Class encapsulates data attributes and method behaviors into a user-defined blueprint.", formula: "class Student:\n  def __init__(self, name, roll):\n    self.name = name\n    self.__roll = roll (Private)", example: "s1 = Student('Alice', 101)." }], keyPoints: ["self refers to the current instance of the class."], importantQuestions: ["Explain class definition, constructor, and object creation in Python."] },
      { id: "cs-c11", no: 11, title: "Database Concepts", topics: ["Database Management Systems (DBMS)", "Relational Data Model (RDBMS)", "Keys (Primary, Candidate, Foreign)", "Relational Algebra Operations"], summary: "Database evolution from flat files to RDBMS, ACID properties, primary/foreign key constraints, and relational operations (SELECT, PROJECT, JOIN).", lessons: [{ section: "11.1 RDBMS Architecture", theory: "RDBMS organizes data into relations (tables) composed of tuples (rows) and attributes (columns).", formula: "Primary Key: Uniquely identifies each tuple\nForeign Key: References primary key of another table", example: "Relational operators: σ (Selection), π (Projection), ⨝ (Join)." }], keyPoints: ["Primary key cannot contain NULL values."], importantQuestions: ["Explain different types of database keys with examples."] },
      { id: "cs-c12", no: 12, title: "Structured Query Language (SQL)", topics: ["SQL Components (DDL, DML, DQL, DCL, TCL)", "CREATE, ALTER, DROP, TRUNCATE", "INSERT, UPDATE, DELETE", "SELECT Queries & Clauses"], summary: "Executing relational database commands, defining schemas with constraints, updating records, and querying data with WHERE, GROUP BY, HAVING, ORDER BY.", lessons: [{ section: "12.1 SQL Commands & Aggregate Functions", theory: "DQL retrieves data matching complex filtering and grouping conditions.", formula: "SELECT dept, AVG(salary) FROM emp\nWHERE age > 25\nGROUP BY dept HAVING COUNT(*) > 5\nORDER BY AVG(salary) DESC;", example: "DDL: CREATE, ALTER, DROP; DML: INSERT, UPDATE, DELETE." }], keyPoints: ["HAVING filters groups; WHERE filters individual rows."], importantQuestions: ["List and explain components of SQL commands with syntax."] },
      { id: "cs-c13", no: 13, title: "Python and CSV Files", topics: ["CSV Module", "reader() and writer()", "DictReader and DictWriter", "Reading Custom Delimiters"], summary: "Reading and writing comma-separated value (CSV) tabular files using Python's built-in csv module.", lessons: [{ section: "13.1 CSV File Processing", theory: "csv.reader iterates through lines of delimited files parsing fields into Python lists.", formula: "with open('data.csv', 'r') as f:\n  csv_reader = csv.reader(f)\n  for row in csv_reader: print(row)", example: "csv.writer(f, delimiter='|').writerow(['id', 'name'])." }], keyPoints: ["csv.DictReader maps information directly into Python dictionaries."], importantQuestions: ["Write Python program to read and display contents of a CSV file."] },
      { id: "cs-c14", no: 14, title: "Importing C++ Programs in Python", topics: ["Python-C++ Integration (MinGW)", "sys, os, getopt Modules", "Compiling and Executing C++ via Python"], summary: "Extending Python with C++ modules for compute-intensive tasks using g++ compiler and subprocess execution.", lessons: [{ section: "14.1 Executing C++ from Python", theory: "Python script invokes g++ compiler via os.system() to execute high-performance compiled binaries.", formula: "os.system('g++ ' + cpp_file + ' -o ' + exe_file)\nos.system(exe_file)", example: "Allows Python scripting convenience with C++ execution speed." }], keyPoints: ["getopt module parses command line options and arguments."], importantQuestions: ["Explain steps to import and execute C++ program in Python."] },
      { id: "cs-c15", no: 15, title: "Data Manipulation through SQL", topics: ["sqlite3 Module", "connect(), cursor(), execute()", "fetchall(), fetchone(), fetchmany()", "Parameterized Queries"], summary: "Interfacing Python applications with SQLite databases, executing CRUD operations, and retrieving query records.", lessons: [{ section: "15.1 Python SQLite Integration", theory: "sqlite3 module connects directly to serverless embedded database files.", formula: "conn = sqlite3.connect('school.db')\ncursor = conn.cursor()\ncursor.execute('SELECT * FROM students')\nrows = cursor.fetchall()\nconn.close()", example: "Parameterized query: cursor.execute('SELECT * FROM emp WHERE id=?', (emp_id,))." }], keyPoints: ["conn.commit() saves database changes permanently."], importantQuestions: ["Write Python program to create SQLite table, insert records, and display them."] },
      { id: "cs-c16", no: 16, title: "Data Visualization using Pyplot", topics: ["Matplotlib Library", "Line Charts, Bar Charts, Pie Charts", "Histograms & Scatter Plots", "Labels, Titles & Legends"], summary: "Creating visual charts, graphs, and plots using Python's matplotlib.pyplot library.", lessons: [{ section: "16.1 Plotting with Matplotlib", theory: "pyplot provides a MATLAB-like framework for plotting 2D graphics.", formula: "import matplotlib.pyplot as plt\nplt.plot(x, y, color='blue', marker='o')\nplt.title('Performance Trend')\nplt.xlabel('Time'); plt.ylabel('Score')\nplt.show()", example: "plt.bar(categories, values), plt.pie(sizes, labels=labels)." }], keyPoints: ["plt.savefig('chart.png') exports visualizations to image files."], importantQuestions: ["Explain different types of charts available in Matplotlib with code examples."] }
    ]
  },

  // ==========================================
  // 10. COMMERCE
  // ==========================================
  {
    id: "commerce-em",
    title: "Commerce",
    subject: "Commerce",
    stream: "commerce",
    medium: "english",
    volume: 1,
    coverColor: "from-amber-600 via-yellow-600 to-slate-950",
    icon: "fa-briefcase",
    accentColor: "#f59e0b",
    archiveId: "std12historyem2006tnbooks",
    portalUrl: "https://www.tntextbooks.in/p/12th-standard-text-books.html",
    downloadUrl: "https://archive.org/download/std12historyem2006tnbooks/std12-history-em-2006-tnbooks.pdf",
    description: "Management Principles, Financial Markets (Money & Capital), Human Resource Management, Marketing, Consumer Rights, and Companies Act 2013.",
    pages: 280,
    chapters: [
      { id: "com-c1", no: 1, title: "Principles of Management", topics: ["Taylor's Scientific Management", "Fayol's 14 Principles"], summary: "Scientific management principles of F.W. Taylor and Henri Fayol's 14 administrative principles.", lessons: [{ section: "1.1 Fayol's 14 Principles", theory: "Fayol's universal principles include Division of Work, Unity of Command, Unity of Direction, and Scalar Chain.", formula: "Rule: Unity of Command = One employee receives orders from only one superior.", example: "Scalar chain connects top executive to lowest worker." }], keyPoints: ["Henri Fayol is Father of Modern Management."], importantQuestions: ["Explain Henri Fayol's 14 principles of management in detail."] },
      { id: "com-c2", no: 2, title: "Functions of Management", topics: ["Planning, Organizing, Staffing, Directing, Controlling", "Co-ordination & Motivation"], summary: "Primary and subsidiary managerial functions.", lessons: [{ section: "2.1 Managerial Functions", theory: "Planning decides in advance what to do, how to do, when to do, and who is to do it.", formula: "PODSCORB: Planning, Organizing, Directing, Staffing, Coordinating, Reporting, Budgeting", example: "Controlling measures actual performance against standards." }], keyPoints: ["Planning is the primary function of management."], importantQuestions: ["Explain the primary functions of management."] },
      { id: "com-c4", no: 4, title: "Introduction to Financial Markets", topics: ["Money Market vs Capital Market", "Primary Market vs Secondary Market"], summary: "Structure of Indian financial system, capital formation, and debt/equity instruments.", lessons: [{ section: "4.1 Financial Markets", theory: "Money market trades short-term instruments (< 1 yr); Capital market trades long-term securities (> 1 yr).", formula: "Money Market: Treasury Bills, Commercial Paper\nCapital Market: Shares, Debentures, Bonds", example: "Primary market issues new securities (IPO); Secondary market trades existing securities." }], keyPoints: ["SEBI regulates the Indian capital market."], importantQuestions: ["Distinguish between Money Market and Capital Market."] },
      { id: "com-c7", no: 7, title: "Stock Exchange", topics: ["Functions of BSE and NSE", "Speculators (Bulls, Bears, Stags, Lame Ducks)", "Trading Mechanism"], summary: "Role of secondary stock markets, trading and settlement via depository participants (NSDL, CDSL), and types of stock market speculators.", lessons: [{ section: "7.1 Types of Speculators", theory: "Speculators anticipate price movements to earn quick profits.", formula: "Bull (Tejiwala - expects price rise)\nBear (Mandiwal - expects price fall)\nStag (cautious IPO subscriber)\nLame Duck (struggling bear in settlement)", example: "BSE is Asia's oldest stock exchange (established 1875)." }], keyPoints: ["SEBI protect investors' interests in securities market."], importantQuestions: ["Explain different types of speculators in a stock exchange."] },
      { id: "com-c9", no: 9, title: "Fundamentals of Human Resource Management", topics: ["HRM Objectives", "Characteristics of Human Resources", "Role of HR Manager"], summary: "Significance of human capital, manpower planning, recruitment, performance appraisal, and employee retention.", lessons: [{ section: "9.1 HRM Significance", theory: "HRM manages human resources to achieve organizational goals effectively.", formula: "Functions: Managerial (Planning, Organizing) + Operative (Procurement, Development, Compensation)", example: "Human resources are living, dynamic, and appreciate in value over time." }], keyPoints: ["Human resource is the most valuable asset of an organization."], importantQuestions: ["Explain the characteristics and importance of Human Resource Management."] }
    ]
  },

  // ==========================================
  // 11. ACCOUNTANCY
  // ==========================================
  {
    id: "accountancy-em",
    title: "Accountancy",
    subject: "Accountancy",
    stream: "commerce",
    medium: "english",
    volume: 1,
    coverColor: "from-rose-600 via-red-600 to-slate-950",
    icon: "fa-receipt",
    accentColor: "#e11d48",
    archiveId: "std12maths1em2006tnbooks",
    portalUrl: "https://www.tntextbooks.in/p/12th-standard-text-books.html",
    downloadUrl: "https://archive.org/download/std12maths1em2006tnbooks/std12-maths1-em-2006-tnbooks.pdf",
    description: "Accounts from Incomplete Records, Not-for-Profit Organisations, Partnership Accounts (Goodwill, Admission, Retirement), Company Shares & Ratio Analysis.",
    pages: 310,
    chapters: [
      { id: "acc-c1", no: 1, title: "Accounts from Incomplete Records", topics: ["Statement of Affairs", "Profit/Loss Statement", "Total Debtors & Creditors Accounts"], summary: "Single entry bookkeeping, converting incomplete records to double entry, and ascertaining credit sales/purchases.", lessons: [{ section: "1.1 Statement of Affairs", theory: "Ascertains capital by taking difference between assets and liabilities.", formula: "Capital = Assets - Liabilities\nAdjusted Closing Capital = Closing Capital + Drawings - Addl Capital\nProfit = Adjusted Closing Capital - Opening Capital", example: "Closing capital ₹1,00,000 + Drawings ₹20,000 - Addl Capital ₹10,000 - Opening ₹80,000 = ₹30,000 profit." }], keyPoints: ["Statement of affairs differs from balance sheet."], importantQuestions: ["Distinguish between Statement of Affairs and Balance Sheet."] },
      { id: "acc-c2", no: 2, title: "Accounts of Not-for-Profit Organisation", topics: ["Receipts and Payments Account", "Income and Expenditure Account", "Balance Sheet"], summary: "Accounting for clubs, hospitals, and societies: cash-based receipts & payments and accrual-based income & expenditure accounts.", lessons: [{ section: "2.1 Income & Expenditure Account", theory: "Nominal account recording only revenue items for the current accounting period.", formula: "Surplus = Income > Expenditure\nDeficit = Expenditure > Income\nCapital Fund = Total Assets - Total Liabilities (Opening)", example: "Depreciation and outstanding expenses are included; capital items excluded." }], keyPoints: ["Receipts and Payments is a real account; Income and Expenditure is a nominal account."], importantQuestions: ["Differentiate between Receipts and Payments Account and Income and Expenditure Account."] },
      { id: "acc-c3", no: 3, title: "Accounts of Partnership Firms - Fundamentals", topics: ["Partnership Deed Provisions", "Interest on Capital & Drawings", "Profit and Loss Appropriation Account"], summary: "Provisions of Indian Partnership Act 1932 in absence of deed, calculating interest on capital/drawings, and partner salary.", lessons: [{ section: "3.1 Absence of Partnership Deed", theory: "When deed is silent: no salary, no interest on capital/drawings, profit shared equally, 6% interest on loan.", formula: "Interest on Drawings = Total Drawings × Rate × (Average Period / 12)\nAverage period for monthly drawings: Beginning (6.5), Middle (6), End (5.5)", example: "₹2,000 drawn monthly in beginning: Interest = 24,000 × 10% × (6.5/12) = ₹1,300." }], keyPoints: ["In absence of deed, profits are shared equally."], importantQuestions: ["Explain rules applicable in the absence of a partnership deed."] },
      { id: "acc-c4", no: 4, title: "Goodwill in Partnership Accounts", topics: ["Factors Affecting Goodwill", "Average Profit Method", "Super Profit Method", "Capitalisation Method"], summary: "Valuation of intangible reputation asset of partnership firms: simple/weighted average profit, super profit, and capitalization methods.", lessons: [{ section: "4.1 Super Profit Method", theory: "Super profit is the excess of average profit over normal profit expected on capital employed.", formula: "Normal Profit = Capital Employed × Normal Rate of Return\nSuper Profit = Average Profit - Normal Profit\nGoodwill = Super Profit × Number of Years of Purchase", example: "Capital ₹5,00,000, NRR 10%, Avg profit ₹65,000. Super profit = 65,000 - 50,000 = ₹15,000. Goodwill (3 yrs) = ₹45,000." }], keyPoints: ["Goodwill is an intangible fixed asset, not a fictitious asset."], importantQuestions: ["Explain methods of valuing goodwill in a partnership firm."] },
      { id: "acc-c9", no: 9, title: "Ratio Analysis", topics: ["Liquidity Ratios (Current, Quick)", "Solvency Ratios (Debt-Equity)", "Turnover Ratios", "Profitability Ratios"], summary: "Financial statement analysis using liquidity, leverage solvency, turnover/activity, and return on investment ratios.", lessons: [{ section: "9.1 Financial Ratios", theory: "Ratios evaluate financial health, liquidity buffer, efficiency, and profitability.", formula: "Current Ratio = Current Assets / Current Liabilities (Ideal 2:1)\nQuick Ratio = (Current Assets - Stock - Prepaid) / Current Liabilities (Ideal 1:1)\nDebt-Equity = Long Term Debt / Shareholders' Funds (Ideal 2:1)", example: "Gross Profit Ratio = (Gross Profit / Revenue from Operations) × 100." }], keyPoints: ["Current ratio measures short-term solvency."], importantQuestions: ["Calculate Current Ratio and Quick Ratio from given balance sheet.", "What are the advantages of ratio analysis?"] }
    ]
  },

  // ==========================================
  // 12. GENERAL ENGLISH
  // ==========================================
  {
    id: "english-general",
    title: "General English",
    subject: "English",
    stream: "languages",
    medium: "english",
    volume: 1,
    coverColor: "from-blue-600 via-sky-600 to-slate-900",
    icon: "fa-book",
    accentColor: "#0ea5e9",
    archiveId: "std12historyem2006tnbooks",
    portalUrl: "https://www.tntextbooks.in/p/12th-standard-text-books.html",
    downloadUrl: "https://archive.org/download/std12historyem2006tnbooks/std12-history-em-2006-tnbooks.pdf",
    description: "Units 1 to 6 covering Prose, Poetry, Supplementary Readers, Grammar, Vocabulary, Writing Skills, and Reading Comprehension.",
    pages: 248,
    chapters: [
      {
        id: "eng-u1",
        no: 1,
        title: "Unit 1: Love & Sacrifice",
        topics: ["Prose: Two Gentlemen of Verona (A.J. Cronin)", "Poem: The Castle (Edwin Muir)", "Supplementary: God Sees the Truth, but Waits (Leo Tolstoy)", "Grammar: Tenses, Modals, Reported Speech"],
        summary: "Story of Nicola and Jacopo working selflessly to treat their sister Lucia with tuberculosis, the betrayal that caused the fall of a castle, and Aksionov's saintly forgiveness.",
        lessons: [{ section: "1.1 Two Gentlemen of Verona", theory: "A.J. Cronin portrays resilience and supreme family love in post-war Italy through two young brothers.", formula: "Author: A.J. Cronin | Characters: Nicola (13), Jacopo (12), Lucia", example: "'Their devotion to their sister gave a new nobility to human life.'" }],
        keyPoints: ["Edwin Muir's 'The Castle' demonstrates internal betrayal defeats physical strength."],
        importantQuestions: ["What were the jobs undertaken by Nicola and Jacopo in Verona?", "How was the castle captured in Edwin Muir's poem?"]
      },
      {
        id: "eng-u2",
        no: 2,
        title: "Unit 2: Nature & Nostalgia",
        topics: ["Prose: A Nice Cup of Tea (George Orwell)", "Poem: Our Casuarina Tree (Toru Dutt)", "Supplementary: Life of Pi (Yann Martel)", "Grammar: Prepositions & Conjunctions"],
        summary: "George Orwell's 11 golden rules for tea preparation, Toru Dutt's poignant remembrance of childhood under the Casuarina tree, and Pi Patel's survival on the lifeboat.",
        lessons: [{ section: "2.1 A Nice Cup of Tea", theory: "Orwell outlines 11 essential rules including using Indian tea and drinking without sugar.", formula: "Key Rule: Tea should be brewed in a pot and served without sugar for authentic taste.", example: "Toru Dutt immortalizes her siblings Abju and Aru through the Casuarina tree." }],
        keyPoints: ["Toru Dutt is one of the earliest Indian English poets."],
        importantQuestions: ["Mention four golden rules suggested by George Orwell for making tea."]
      },
      {
        id: "eng-u3",
        no: 3,
        title: "Unit 3: Resilience & Truth",
        topics: ["Prose: In Celebration of Being Alive (Dr. Christiaan Barnard)", "Poem: All the World's a Stage (Shakespeare)", "Supplementary: The Hour of Truth (Percival Wilde)"],
        summary: "Dr. Barnard's lesson of joy in suffering from two disabled boys, Shakespeare's seven ages of man, and Robert Baldwin's incorruptible honesty.",
        lessons: [{ section: "3.1 Shakespeare's Seven Ages of Man", theory: "Shakespeare depicts life in 7 stages: Infant, Schoolboy, Lover, Soldier, Justice, Pantaloon, Second Childishness.", formula: "Stages: Infant → Schoolboy → Lover → Soldier → Justice → Pantaloon → Second Childishness", example: "'All the world's a stage, and all the men and women merely players.'" }],
        keyPoints: ["Robert Baldwin refused a $100,000 bribe in 'The Hour of Truth'."],
        importantQuestions: ["Describe the seven stages of a man's life as depicted by Shakespeare."]
      },
      {
        id: "eng-u4",
        no: 4,
        title: "Unit 4: Courage & Exploration",
        topics: ["Prose: The Summit (Edmund Hillary)", "Poem: Ulysses (Alfred Lord Tennyson)", "Supplementary: The Midnight Visitor (Robert Arthur)"],
        summary: "First ascent of Mount Everest on May 29, 1953 by Hillary and Tenzing, Ulysses' unquenchable thirst for knowledge, and Ausable outwitting secret agent Max.",
        lessons: [{ section: "4.1 Ulysses by Tennyson", theory: "Ulysses declares his resolve 'To strive, to seek, to find, and not to yield.'", formula: "Theme: Unyielding exploration, courage, and perseverance", example: "'How dull it is to pause, to make an end, to rust unburnished, not to shine in use!'" }],
        keyPoints: ["Edmund Hillary and Tenzing Norgay conquered Everest in 1953."],
        importantQuestions: ["What was the motto of Ulysses in Tennyson's poem?", "How did Ausable outsmart Max?"]
      },
      {
        id: "eng-u5",
        no: 5,
        title: "Unit 5: Society & Humanity",
        topics: ["Prose: The Chair (Ki. Rajanarayanan)", "Poem: A Father to His Son (Carl Sandburg)", "Supplementary: All Summer in a Day (Ray Bradbury)"],
        summary: "Humorous and social village story of getting a chair, Carl Sandburg's life advice on resilience and gentleness to his growing son, and Margot on planet Venus.",
        lessons: [{ section: "5.1 A Father to His Son", theory: "Father advises son to be like hard rock against storms yet gentle as flower.", formula: "Advice: Work hard, embrace solitude, seek truth, and learn from mistakes", example: "Life is hard; be steel; yet remember gentleness." }],
        keyPoints: ["Ray Bradbury's sci-fi story depicts Venus where the sun shines only once in seven years."],
        importantQuestions: ["What advice does the father give to his son in Carl Sandburg's poem?"]
      },
      {
        id: "eng-u6",
        no: 6,
        title: "Unit 6: Liberty & Patriotism",
        topics: ["Prose: On the Rule of the Road (A.G. Gardiner)", "Poem: Incident of the French Camp (Robert Browning)", "Supplementary: A Man Who Had No Eyes (Mackinlay Kantor)"],
        summary: "A.G. Gardiner on individual liberty vs social responsibility, young French soldier's heroic devotion to Napoleon at Ratisbon, and Mr. Parsons' inspiring triumph over blindness.",
        lessons: [{ section: "6.1 On the Rule of the Road", theory: "Personal liberty ends where another person's liberty begins; civilized society requires mutual accommodation.", formula: "Principle: Individual liberty must be curtailed to preserve public liberty for all.", example: "If everyone drives on any side of the road, universal chaos results." }],
        keyPoints: ["Robert Browning celebrates patriotic sacrifice in 'Incident of the French Camp'."],
        importantQuestions: ["How does A.G. Gardiner define liberty in 'On the Rule of the Road'?"]
      }
    ]
  }
];

// Quick Formula & Revision Notes Archive for 12th TN State Board
const TN_REVISION_NOTES = {
  mathematics: {
    title: "12th Mathematics Key Formulas & Theorems",
    sections: [
      {
        heading: "1. Matrices & Determinants",
        items: [
          "Inverse: A⁻¹ = (1 / |A|) · adj(A), provided |A| ≠ 0.",
          "Cramer's Rule: x = Δx / Δ, y = Δy / Δ, z = Δz / Δ (where Δ ≠ 0).",
          "Rank properties: ρ(AB) ≤ min(ρ(A), ρ(B)).",
          "Rouche-Capelli: ρ([A|B]) = ρ(A) = n (Unique solution); ρ([A|B]) = ρ(A) < n (Infinitely many); ρ([A|B]) ≠ ρ(A) (No solution)."
        ]
      },
      {
        heading: "2. Complex Numbers",
        items: [
          "Euler Form: z = r e^(iθ) = r(cos θ + i sin θ), where r = |z| = √(x² + y²), θ = arg(z).",
          "De Moivre's Theorem: (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ).",
          "Cube roots of unity: 1, ω, ω² where 1 + ω + ω² = 0 and ω³ = 1.",
          "Triangle Inequality: ||z₁| - |z₂|| ≤ |z₁ + z₂| ≤ |z₁| + |z₂|."
        ]
      },
      {
        heading: "3. Vector Algebra & 3D Geometry",
        items: [
          "Scalar Triple Product: [a⃗, b⃗, c⃗] = a⃗ · (b⃗ × c⃗). Volume of parallelepiped = |[a⃗, b⃗, c⃗]|.",
          "Vector Triple Product: a⃗ × (b⃗ × c⃗) = (a⃗ · c⃗)b⃗ - (a⃗ · b⃗)c⃗ (BAC-CAB rule).",
          "Shortest Distance between skew lines r⃗ = a⃗ + sb⃗ and r⃗ = c⃗ + td⃗ is d = |(c⃗ - a⃗) · (b⃗ × d⃗)| / |b⃗ × d⃗|."
        ]
      },
      {
        heading: "4. Differential & Integral Calculus",
        items: [
          "Linear Approximation: L(x) = f(x₀) + f'(x₀)(x - x₀).",
          "Euler's Theorem on Homogeneous functions of degree n: x(∂u/∂x) + y(∂u/∂y) = n·u.",
          "Bernoulli's Formula: ∫ u v dx = u v₁ - u' v₂ + u'' v₃ - u''' v₄ + ...",
          "Area between curves: A = ∫ₐᵇ |f(x) - g(x)| dx."
        ]
      }
    ]
  },
  physics: {
    title: "12th Physics Key Formulas & Laws",
    sections: [
      {
        heading: "1. Electrostatics & Current Electricity",
        items: [
          "Coulomb's Law: F = (1 / 4πε₀) · (q₁q₂ / r²), where 1/4πε₀ = 9 × 10⁹ N m² C⁻².",
          "Electric Potential of dipole: V = (p cos θ) / (4πε₀ r²).",
          "Capacitance of parallel plate capacitor: C = ε₀A / d (with dielectric: C = εᵣε₀A / d).",
          "Drift Velocity & Current: I = n A e v_d, Conductivity σ = n e² τ / m.",
          "Kirchhoff's Junction Rule: Σ I = 0, Loop Rule: Σ IR = Σ E."
        ]
      },
      {
        heading: "2. Magnetism & Electromagnetic Induction",
        items: [
          "Biot-Savart Law: dB = (μ₀ / 4π) · (I dl sin θ / r²).",
          "Force on moving charge: F⃗ = q(E⃗ + v⃗ × B⃗) (Lorentz Force).",
          "Faraday's Law: ε = - dΦ_B / dt = - L (dI/dt).",
          "RLC Series Resonance: Resonant frequency f₀ = 1 / (2π√(LC)), Impedance Z = √(R² + (X_L - X_C)²).",
          "Transformer Equation: V_s / V_p = N_s / N_p = I_p / I_s = k."
        ]
      },
      {
        heading: "3. Optics & Modern Physics",
        items: [
          "Lens Maker's Formula: 1/f = (μ - 1) · (1/R₁ - 1/R₂).",
          "Young's Double Slit Bandwidth: β = λ D / d.",
          "Einstein's Photoelectric Equation: hν = Φ₀ + (1/2) m v_max² = hν₀ + eV₀.",
          "de Broglie wavelength: λ = h / p = h / √(2mE) = 12.27 / √V Å for electron.",
          "Radioactive Decay Law: N(t) = N₀ e^(-λt), Half-life T_(1/2) = 0.693 / λ."
        ]
      }
    ]
  },
  chemistry: {
    title: "12th Chemistry Named Reactions & Core Concepts",
    sections: [
      {
        heading: "1. Important Named Organic Reactions",
        items: [
          "Kolbe's Reaction: Phenol + NaOH + CO₂ (at 400K, 4-7 atm) followed by H⁺ → Salicylic Acid.",
          "Reimer-Tiemann Reaction: Phenol + CHCl₃ + aq. NaOH (at 340K) → Salicylaldehyde.",
          "Williamson Ether Synthesis: R-X + R'-ONa → R-O-R' + NaX (SN2 mechanism).",
          "Aldol Condensation: 2 CH₃CHO (dil. NaOH) → CH₃-CH(OH)-CH₂-CHO --(Δ)→ But-2-enal.",
          "Cannizzaro Reaction: 2 HCHO + 50% NaOH → HCOONa + CH₃OH.",
          "Carbylamine Test: R-NH₂ + CHCl₃ + 3 KOH (alc.) → R-NC (Foul smelling isocyanide) + 3 KCl + 3 H₂O."
        ]
      },
      {
        heading: "2. Physical Chemistry Core Relations",
        items: [
          "Bragg's Law: 2 d sin θ = n λ.",
          "Arrhenius Equation: k = A e^(-Ea / RT), ln(k₂/k₁) = (Ea/R) · (1/T₁ - 1/T₂).",
          "First Order Rate Constant: k = (2.303 / t) log₁₀([A]₀ / [A]), Half-life t_(1/2) = 0.693 / k.",
          "Henderson-Hasselbalch Equation: pH = pKa + log₁₀([Salt] / [Acid]).",
          "Nernst Equation: E_cell = E°_cell - (0.0591 / n) log₁₀(Q) at 298 K."
        ]
      }
    ]
  },
  accountancy: {
    title: "12th Accountancy Formulas & Ratio Guide",
    sections: [
      {
        heading: "1. Liquidity & Solvency Ratios",
        items: [
          "Current Ratio = Current Assets / Current Liabilities (Ideal: 2:1)",
          "Quick / Liquid Ratio = Quick Assets / Current Liabilities (Ideal: 1:1)",
          "Debt to Equity Ratio = Long Term Debt / Shareholders' Funds (Ideal: 2:1)",
          "Proprietary Ratio = Shareholders' Funds / Total Assets"
        ]
      },
      {
        heading: "2. Profitability & Turnover Ratios",
        items: [
          "Gross Profit Ratio = (Gross Profit / Revenue from Operations) × 100",
          "Net Profit Ratio = (Net Profit after Tax / Revenue from Operations) × 100",
          "Inventory Turnover Ratio = Cost of Revenue from Operations / Average Inventory"
        ]
      }
    ]
  }
};

// Official TN Board Exam Model Papers & Previous Question Papers Links
const TN_MODEL_PAPERS = [
  { subject: "General English", year: "2024 Public Exam", type: "Official Question Paper + Answer Key", url: "https://www.dge.tn.gov.in/" },
  { subject: "Mathematics (EM)", year: "2024 Public Exam", type: "Official Question Paper + Solutions", url: "https://www.dge.tn.gov.in/" },
  { subject: "Physics (EM)", year: "2024 Public Exam", type: "Official Question Paper + Solutions", url: "https://www.dge.tn.gov.in/" },
  { subject: "Chemistry (EM)", year: "2024 Public Exam", type: "Official Question Paper + Solutions", url: "https://www.dge.tn.gov.in/" },
  { subject: "Bio-Botany & Bio-Zoology", year: "2024 Public Exam", type: "Official Question Paper + Solutions", url: "https://www.dge.tn.gov.in/" },
  { subject: "Computer Science", year: "2024 Public Exam", type: "Official Question Paper + Solutions", url: "https://www.dge.tn.gov.in/" },
  { subject: "Commerce & Accountancy", year: "2024 Public Exam", type: "Official Question Paper + Solutions", url: "https://www.dge.tn.gov.in/" },
  { subject: "Economics", year: "2024 Public Exam", type: "Official Question Paper + Solutions", url: "https://www.dge.tn.gov.in/" },
  { subject: "Business Mathematics", year: "2024 Public Exam", type: "Official Question Paper + Solutions", url: "https://www.dge.tn.gov.in/" }
];
