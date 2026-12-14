# YouTube Publish Metadata

## Recommended Title
**Diffusion Models Explained: How AI Turns Random Static into Images, Video & 3D Proteins**

### Alternative A/B Title Ideas
- **Paradox angle:** How Destroying Data Taught AI to Create (Diffusion Models Explained)
- **Modern evolution angle:** Diffusion Models Explained: From 1,000-Step DDPM to DiT & Flow Matching
- **Developer takeaway angle:** How Diffusion Models Actually Work (Latent Space, CFG, DiT & Rectified Flow)

---

## Thumbnails (`src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)
- **Primary (`Thumbnail` → `out/thumbnail.png`):** Signature 2-column split — giant 3-line `"DIFFUSION MODELS EXPLAINED"` keywords + `48× LATENT` / `DiT + FLOW` chips on the left, paired with a bespoke diagonal 3-step `NOISE z_T → −ε DENOISE → REAL IMAGE x₀` illustration on the right.
- **A/B/C Test & Compare variants (`EXTRA_THUMBNAILS`):**
  - **Variant B (`out/thumbnail-b.png`):** Dramatic full-bleed diagonal before-vs-after split — pure Gaussian static slicing into crisp glowing landscape artwork with `"DESTROY TO CREATE · HOW DIFFUSION WORKS"`.
  - **Variant C (`out/thumbnail-c.png`):** Trajectory speedup contrast — `"1,000 → 20 STEPS"` headline above a bespoke vector diagram comparing curved classic diffusion against laser-straight Rectified Flow Matching.
- **Safe zone:** Bottom-right YouTube duration badge zone (`x: 1030..1280, y: 610..720`) is kept unobstructed on all 3 variants.

---

## Description (Copy-Paste Ready)

```text
Every modern AI image and video generator starts with pure random static — no hidden sketches underneath, just Gaussian noise. Here is how diffusion models turn meaningless static into photorealistic scenes, coherent video, and even 3D biomolecular structures, from 2020 DDPM all the way to Latent Diffusion, Classifier-Free Guidance, Diffusion Transformers (DiT), and Rectified Flow Matching.

Instead of trying to paint a complex image in a single leap like VAEs or GANs, diffusion models break generation into tiny, forgiving denoising steps. Once you understand that core insight, every modern breakthrough — 48× latent compression, cross-attention, CFG, DiT scaling laws, and straight-line flow trajectories — clicks into place as the engineering fix to one specific bottleneck.

Chapters:
00:00 The Paradox of Destroying Data
00:29 Why Diffusion Beat GANs and VAEs
01:32 Forward Noise and Predicting the Noise
03:02 The 48x Shortcut: Latent Diffusion
04:04 How Prompts Steer Noise: CFG
05:30 From U-Net to DiT and Rectified Flow
07:01 Beyond Images: Video, Molecules, and Text
07:56 The Complete Mental Model

Key Takeaways:
• Forward diffusion adds Gaussian noise in one closed-form calculation, creating endless training pairs on demand.
• Predicting the noise (not the raw pixels) turns generative modeling into a stable MSE regression problem that climbs uphill on the data probability landscape.
• Latent Diffusion compresses 512×512×3 pixel grids (786,432 values) into 64×64×4 latent tensors (16,384 values) — a 48× dimensionality shortcut.
• Cross-attention wires text embeddings to spatial patches, while Classifier-Free Guidance (CFG) extrapolates further along the prompt direction at the cost of 2× forward passes.
• Diffusion Transformers (DiT) and Rectified Flow / Flow Matching replace U-Nets and curved random walks with scalable Transformers following straight velocity lines in ~20–28 steps.

Sources & Primary Papers:
• Sohl-Dickstein et al. (2015) — Deep Unsupervised Learning using Nonequilibrium Thermodynamics: https://arxiv.org/abs/1503.03585
• Ho, Jain & Abbeel (2020) — Denoising Diffusion Probabilistic Models (DDPM): https://arxiv.org/abs/2006.11239
• Song, Meng & Ermon (2020) — Denoising Diffusion Implicit Models (DDIM): https://arxiv.org/abs/2010.02502
• Song et al. (2020) — Score-Based Generative Modeling through SDEs: https://arxiv.org/abs/2011.13456
• Dhariwal & Nichol (2021) — Diffusion Models Beat GANs on Image Synthesis: https://arxiv.org/abs/2105.05233
• Rombach et al. (2022) — High-Resolution Image Synthesis with Latent Diffusion Models: https://arxiv.org/abs/2112.10752
• Ho & Salimans (2022) — Classifier-Free Diffusion Guidance: https://arxiv.org/abs/2207.12598
• Liu, Gong & Liu (2022) — Flow Straight and Fast: Rectified Flow: https://arxiv.org/abs/2209.03003
• Lipman et al. (2022) — Flow Matching for Generative Modeling: https://arxiv.org/abs/2210.02747
• Peebles & Xie (2023) — Scalable Diffusion Models with Transformers (DiT): https://arxiv.org/abs/2212.09748
• Esser et al. (2024) — Scaling Rectified Flow Transformers (Stable Diffusion 3): https://arxiv.org/abs/2403.03206
• Abramson et al. (2024) — Accurate structure prediction of biomolecular interactions with AlphaFold 3 (Nature): https://www.nature.com/articles/s41586-024-07487-w

#DiffusionModels #GenerativeAI #MachineLearning
```

---

## Tags (Copy-Paste Comma-Separated — 399 chars, under 500 limit)

```text
diffusion models explained,how diffusion models work,latent diffusion,stable diffusion explained,classifier free guidance,diffusion transformers,DiT explained,flow matching,rectified flow,DDPM explained,DDIM sampler,generative ai explained,deep learning,machine learning,AI image generation,Sora architecture,FLUX diffusion,AlphaFold 3 diffusion,VAE vs GAN vs diffusion,neural networks,Spokio Studio
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Matches `content/youtube-chapters.txt` verbatim starting at `00:00`
- **Pinned Comment:**
  > Which layer of the modern diffusion stack would you like to dive deeper into next — the math behind Flow Matching & Rectified Flow, Diffusion Transformers (DiT / MMDiT), or how discrete diffusion language models generate text in parallel? Drop it below!
- **End Screen:** Right-side `680×360` end-screen card zones reserved cleanly inside `<OutroScene />` (`08-recap-and-outro`).
