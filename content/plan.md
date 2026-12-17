# Video Plan — Gradient Descent Explained

> **Step 0 Output (Persisted Handoff):** Created in Step 0 and approved/locked before Step 1. Feeds **Step 1** (`content/storyboard.md`), **Step 5** (`src/Thumbnail.tsx`), and **Step 6** (`content/youtube-metadata.md` references/links).

---

## 1. Topic Angle & Core Thesis
- **Topic:** Gradient descent and the optimizer family built around it (learning rate, minibatch SGD, momentum, Adam, AdamW).
- **Core Thesis:** Gradient descent is not one five-line formula, it is a family of design choices about direction, step size, sampling noise, and memory. The simple update `θ ← θ − η∇L` is easy; what decides whether a model actually converges is the geometry of the loss landscape, especially curvature (condition number), and how each optimizer reshapes that geometry.
- **Why Now / Misconception:** Practitioners treat optimizers as black-box dropdowns ("just use Adam", "just lower the learning rate") instead of reasoning about conditioning, batch size, and generalization. Two findings make this evergreen and surprising: adaptive methods can generalize worse than SGD with momentum on some problems (Wilson et al., 2017), and L2 regularization is *not* equivalent to weight decay for adaptive optimizers, which is why AdamW decouples them (Loshchilov & Hutter, 2019).

## 2. Target Audience & Technical Depth
- **Target Viewer:** Developers and ML practitioners who train models with PyTorch or TensorFlow and have used `Adam` or `SGD` defaults, but lack a geometric intuition for why optimizers differ or why their training loss stalls.
- **Assumed Baseline:** Comfortable with Python and basic calculus (derivatives, vectors). No prior numerical-optimization course assumed.
- **Unpacked From Scratch:** Gradient as steepest ascent, negative gradient step via first-order Taylor expansion, quadratic bowl and Hessian intuition, condition number κ as the ratio of curvature extremes, stability and optimal step size on a quadratic, minibatch gradient noise, momentum as a velocity filter, Adam's moment estimates and bias correction, decoupled weight decay, and the generalization caveat of adaptive methods.

## 3. Recommended Length, Pacing & Chapter Arc
- **Target Runtime:** ~8 minutes — driven by topic depth at ~175 spoken words/min including clip padding. Total ~1,320 spoken words across 7 chapters / 13 paragraphs.
- **Total Word Budget:** ~1,320 words

| # | Chapter ID | Focus | Target Words | Est. Time |
| --- | --- | --- | ---: | ---: |
| 1 | `01-hook` | Opening paradox & thesis (one tight paragraph, 25–45s, `<60s` before brand sting) | ~110 | ~0:41 |
| 2 | `02-loss-landscape` | The update rule, local linearity, curvature & condition number | ~220 | ~1:17 |
| 3 | `03-step-size` | Learning rate geometry, stability bound, schedule & warmup | ~220 | ~1:17 |
| 4 | `04-noise-and-batching` | Full-batch vs minibatch SGD, gradient noise, batch scaling | ~210 | ~1:14 |
| 5 | `05-momentum` | Momentum velocity, ravine smoothing, Nesterov lookahead, quadratic speedup | ~210 | ~1:14 |
| 6 | `06-adaptive-methods` | AdaGrad/RMSProp/Adam, bias correction, AdamW, generalization caveat | ~230 | ~1:21 |
| 7 | `07-recap-and-outro` | Recap checklist + separate CTA outro | ~115 | ~0:41 |
| **Total** | **7 chapters** | **13 paragraphs** | **~1,320** | **~7:50** |

## 4. Opening Hook Angle (`01-hook`)
- **Hook Type:** Paradox + concrete zoom-in ("the most expensive model training on Earth runs on a loop a student can write in five lines").
- **First 30s Payoff:** The formula is trivial, yet the difference between a model that converges in hours and one that stalls or explodes is not the formula — it is the step size, the shape of the valley, and how the optimizer handles noise and curvature. The hook lands the thesis and the four levers (direction, step size, noise, memory/adaptivity) before the Brand Sting.

## 5. Scope Boundaries
- **Must-Cover Pillars:**
  - The update rule and what the negative gradient really promises (first-order Taylor, local linearity).
  - Curvature and the condition number: why a quadratic bowl produces zigzagging in narrow valleys.
  - Learning-rate selection and schedules: too small, too large, stability bound, optimal quadratic step, warmup and cosine/range-test recipes.
  - Minibatch SGD: noisy unbiased gradients, compute-per-step trade-off, batch-size scaling and warmup.
  - Momentum and lookahead: velocity as a low-pass filter, ravine acceleration, square-root condition-number improvement.
  - Adaptive methods: per-parameter scaling, Adam's moments and defaults, decoupled weight decay (AdamW), and the generalization caveat.
  - Practical recap: four questions to ask when training stalls.
- **Intentional Skips (Keep Narrative Focused):**
  - Second-order and quasi-Newton methods (Newton, L-BFGS) beyond a single sentence — they are not practical at modern parameter counts and would derail pacing.
  - Full convergence proofs and regret bounds — cite the results, keep the visuals geometric.
  - Every named optimizer variant (Nadam, AdaMax, AMSGrad, Lion, Shampoo) — name only the four families on the through-line.
  - LLM-specific training details (mixed precision, ZeRO, gradient clipping math) — mention warmup/clipping only as practical footnotes if needed.

## 6. Tone, Visual Motif, Benchmarks & Pronunciation Notes
- **Tone & Visual Motif:** Calm, confident engineering explainer. Dark blueprint canvas with an animated "parameter particle" descending contour lines; color coding: **cyan** = gradient descent baseline and definitions, **amber** = step-size pressure / instability / momentum trails, **emerald** = wins and practical recipes, **rose** = failure modes, bad conditioning, and caveats.
- **Verified Benchmarks / Key Numbers:**
  - On a quadratic, gradient descent converges at rate `(κ − 1)/(κ + 1)` and momentum at `(√κ − 1)/(√κ + 1)` — momentum takes the square root of the condition number, up to a quadratic speedup (Goh, Distill 2017, source #3).
  - Momentum allows step sizes up to `αλ < 2 + 2β` instead of `αλ < 2` for plain gradient descent (Goh 2017, source #3).
  - Adam default hyperparameters: `α = 0.001`, `β1 = 0.9`, `β2 = 0.999`, `ε = 10^-8` (Kingma & Ba 2015, source #5).
  - Minibatch standard error scales as `σ/√n`: 100× more examples cuts gradient error only 10× — less than linear returns (Goodfellow et al., Deep Learning ch. 8, source #4).
  - Large-batch ImageNet training: ResNet-50 with minibatch 8,192 across 256 GPUs in one hour, matching small-minibatch accuracy, ~90% scaling efficiency from 8 to 256 GPUs, using a linear scaling rule plus gradual warmup (Goyal et al. 2017, source #7).
  - Adaptive methods can attain test error approaching 0.5 on a linearly separable binary problem where GD/SGD reach zero test error, and can generalize worse than SGD with momentum on several models (Wilson et al. 2017, source #9).
- **Key Visual Assets:** Animated contour/valley SVG (elliptical loss contours and descent paths); `EquationBlock`/`EquationSteps` for the update rule, Taylor expansion, condition number, momentum and Adam equations; three-panel step-size comparison; noisy minibatch cloud diagram; momentum trail vs zigzag animation; per-parameter scaling bars; decoupled weight-decay split diagram; four-question recap checklist. No brand logos needed; optional `lucide-react` icons for axes, arrows, and badges.
- **TTS Pronunciation / Voice Notes:** Use the default voice in `~/.mycli/.env` (Auto Mode). Write "Adam W" or "Adam with decoupled weight decay" in narration while displaying `AdamW` on screen; write "stochastic gradient descent" in prose rather than "SGD"; avoid Greek symbols in spoken text (say "eta" only if needed, prefer "step size"); write "Nesterov" once and verify Whisper transcribes it, or substitute "lookahead momentum" if it fails; spell out "condition number", "beta", "epsilon" naturally; no `--voice` override.

## 7. Primary Sources & References (Feeds Step 1 & Step 6)
- **[An overview of gradient descent optimization algorithms — Sebastian Ruder (arXiv:1609.04747)](https://arxiv.org/abs/1609.04747)** — Taxonomy of batch/stochastic/mini-batch gradient descent, challenges, and optimizer families (momentum, Adagrad, RMSProp, Adam).
- **[Why Momentum Really Works — Gabriel Goh, Distill (2017)](https://distill.pub/2017/momentum/)** — Quadratic model, condition number κ, GD rate `(κ−1)/(κ+1)`, momentum rate `(√κ−1)/(√κ+1)`, step-size stability bound `0 < αλ < 2 + 2β`.
- **[Deep Learning, Chapter 8: Optimization for Training Deep Models — Goodfellow, Bengio & Courville](https://www.deeplearningbook.org/contents/optimization.html)** — Minibatch stochastic gradient descent, standard error `σ/√n`, costs and batch-size trade-offs; ill-conditioning challenges.
- **[Deep Learning, Chapter 4: Numerical Computation — Goodfellow, Bengio & Courville](https://www.deeplearningbook.org/contents/numerical.html)** — Gradient-based optimization and poor conditioning (condition number as ratio of largest to smallest eigenvalue).
- **[Adam: A Method for Stochastic Optimization — Kingma & Ba (arXiv:1412.6980)](https://arxiv.org/abs/1412.6980)** — Adam moment estimates, bias correction, diagonal-rescaling invariance, default hyperparameters `α=0.001, β1=0.9, β2=0.999, ε=1e-8`.
- **[Decoupled Weight Decay Regularization — Loshchilov & Hutter (arXiv:1711.05101)](https://arxiv.org/abs/1711.05101)** — L2 regularization and weight decay are not equivalent for adaptive methods; AdamW decouples weight decay and improves generalization.
- **[Accurate, Large Minibatch SGD: Training ImageNet in 1 Hour — Goyal et al. (arXiv:1706.02677)](https://arxiv.org/abs/1706.02677)** — Linear scaling rule, gradual warmup, ResNet-50 with minibatch 8,192 on 256 GPUs in one hour, ~90% scaling efficiency.
- **[A disciplined approach to neural network hyper-parameters: Part 1 — Leslie N. Smith (arXiv:1803.09820)](https://arxiv.org/abs/1803.09820)** — Learning-rate range test and 1cycle policy; coupling between learning rate, batch size, momentum, and weight decay.
- **[The Marginal Value of Adaptive Gradient Methods in Machine Learning — Wilson et al. (arXiv:1705.08292)](https://arxiv.org/abs/1705.08292)** — Adaptive methods can find different, worse-generalizing solutions than SGD; illustrative binary classification test error approaching 0.5 vs. zero for GD/SGD.
- **[On the importance of initialization and momentum in deep learning — Sutskever et al. (ICML 2013, PMLR v28)](https://proceedings.mlr.press/v28/sutskever13.html)** — Momentum and Nesterov momentum are crucial for training deep and recurrent networks.
- **[SGDR: Stochastic Gradient Descent with Warm Restarts — Loshchilov & Hutter (arXiv:1608.03983)](https://arxiv.org/abs/1608.03983)** — Cosine annealing with warm restarts; reference for cosine learning-rate schedules.
