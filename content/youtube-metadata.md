# YouTube Publish Metadata

## Recommended Title *(Persisted in Step 5, finalized in Step 6)*
**Gradient Descent Explained: Why Models Stall (And How to Fix It)**

### Alternative A/B Title Ideas
- The 5-Line Loop That Trains Every Frontier Model
- Adam vs SGD: The Optimizer Trap Most ML Engineers Miss
- 8,192 Batch, 256 GPUs, 1 Hour: Inside Large-Batch Training
- Why Your Loss Plateaus: Momentum, Adam & the Geometry of Training

---

## Thumbnails *(Persisted in Step 5 — `src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)*
- **Primary (`Thumbnail` → `out/thumbnail.png`):** Giant stacked keyword headline `Gradient / Descent / Explained` (white, white, coral-rose `#FB7185`) with an `OPTIMIZER FIELD GUIDE` eyebrow, the sub-line "Why models stall — and the four levers that fix them.", and four color-coded lever chips (Direction, Step size, Noise, Memory). Right side: a bespoke tilted contour-valley diagram (rose → amber → cyan rings) with a cyan zigzag descent path, vertex dots, and an emerald glowing minimum; labels "steep walls", "valley floor", and a `κ ≫ 1 · zigzag` badge.
- **Optional A/B/C variants (`EXTRA_THUMBNAILS` → `out/thumbnail-b.png`, `out/thumbnail-c.png`):**
  - **Variant B (`ThumbnailB`):** Split-screen failure modes across a glowing vertical seam. Left (`STEP TOO SMALL`): "Too Timid." in cyan above a 26-dot crawl that barely moves toward the target-loss guide. Right (`STEP TOO LARGE`): "Too Wild." in rose above an escalating overshoot trajectory that bursts into amber sparks. Copy: "crawls — 10,000 steps, barely moved" / "explodes — each step overshoots".
  - **Variant C (`ThumbnailC`):** Benchmark hero — giant "1 HOUR." (white "1" + emerald "HOUR.") over "8,192 batch · 256 GPUs", with "ResNet-50 · ImageNet · linear scaling + gradual warmup", a 60-minute gradient progress track, and a 90% scaling-efficiency ring gauge upper-right. Eyebrow: `THE LANDMARK RUN`.
- **Safe zone:** On all three variants the bottom-right duration badge zone (`x: 1030..1280, y: 610..720`) contains only dark background/grid — no text, numbers, badges, or diagram labels.

---

## Description (Copy-Paste Ready)

```text
The same five-line update rule can train a frontier model in hours — or stall for weeks. The formula never changes; the geometry underneath it does.

This visual guide unpacks gradient descent as a family of design choices around direction, step size, sampling noise, and memory. Starting from the update rule and a first-order Taylor expansion, it builds the intuition for curvature and condition numbers, stability bounds, learning-rate schedules and warmup, minibatch gradient noise, batch scaling, momentum and lookahead, and the adaptive optimizer family (AdaGrad, RMSProp, Adam, AdamW) — including when adaptive methods generalize worse and why L2 regularization is not the same as weight decay under Adam. It ends with a four-question checklist for the next time your training loss plateaus.

Chapters:
00:00 Hook
00:34 Loss Landscape
01:43 Step Size
02:49 Noise & Batching
03:56 Momentum
05:07 Adaptive Methods
06:20 Recap & Outro

Key Takeaways:
• Moving against the gradient is guaranteed to lower the loss only locally — a first-order Taylor promise that fades as steps grow or the surface bends.
• Bad conditioning makes the gradient point across the ravine instead of down the valley; momentum takes the square root of the condition number and widens the stability window.
• Learning rate is a stability question: on a quadratic, plain gradient descent needs ηλ < 2, while momentum allows ηλ < 2 + 2β.
• Minibatch noise shrinks as 1/√n, so 100× more examples per batch cuts noise only 10×; large-batch training needs the linear scaling rule plus gradual warmup.
• Adaptive methods scale each parameter's step from gradient history (with bias correction), and AdamW decouples weight decay from the adaptive update.
• When training plateaus, diagnose before switching optimizers: conditioning, step size, gradient noise, and adaptive scaling / weight decay.

References & Links:
• An Overview of Gradient Descent Optimization Algorithms — Sebastian Ruder: https://arxiv.org/abs/1609.04747
• Why Momentum Really Works — Gabriel Goh (Distill): https://distill.pub/2017/momentum/
• Deep Learning, Ch. 8: Optimization for Training Deep Models — Goodfellow, Bengio & Courville: https://www.deeplearningbook.org/contents/optimization.html
• Deep Learning, Ch. 4: Numerical Computation — Goodfellow, Bengio & Courville: https://www.deeplearningbook.org/contents/numerical.html
• Adam: A Method for Stochastic Optimization — Kingma & Ba: https://arxiv.org/abs/1412.6980
• Decoupled Weight Decay Regularization — Loshchilov & Hutter: https://arxiv.org/abs/1711.05101
• Accurate, Large Minibatch SGD: Training ImageNet in 1 Hour — Goyal et al.: https://arxiv.org/abs/1706.02677
• A Disciplined Approach to Neural Network Hyper-Parameters: Part 1 — Leslie N. Smith: https://arxiv.org/abs/1803.09820
• The Marginal Value of Adaptive Gradient Methods in Machine Learning — Wilson et al.: https://arxiv.org/abs/1705.08292
• On the Importance of Initialization and Momentum in Deep Learning — Sutskever et al.: https://proceedings.mlr.press/v28/sutskever13.html
• SGDR: Stochastic Gradient Descent with Warm Restarts — Loshchilov & Hutter: https://arxiv.org/abs/1608.03983

#GradientDescent #MachineLearning #DeepLearning #Optimization #AdamW
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
gradient descent, stochastic gradient descent, minibatch SGD, learning rate, learning rate schedule, warmup, cosine decay, loss landscape, condition number, momentum, Nesterov momentum, Adam optimizer, AdamW, weight decay, L2 regularization, adaptive optimization, deep learning optimization, optimizer comparison, large batch training, linear scaling rule, neural networks, machine learning tutorial, AI explained, visual math
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Copy timestamps from `content/youtube-chapters.txt` into the Description above (already inserted: 00:00 Hook through 06:20 Recap & Outro)
- **Thumbnails:** Upload `out/thumbnail.png` (primary) and use `out/thumbnail-b.png` / `out/thumbnail-c.png` for YouTube Test & Compare
- **Pinned Comment Idea:**
  > Which optimizer do you actually reach for by default — SGD with momentum, Adam, AdamW, or something newer? Tell us the model and which of the four questions (conditioning, step size, noise, or weight decay) bit you hardest. 👇
- **End Screen:** Reserve clean visual space in the closing chapter for YouTube end-screen elements (the outro uses `<OutroScene />` with default like / subscribe / comment / next cues).
