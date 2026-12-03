# YouTube Publish Metadata

## Recommended Title
**Post-Quantum Encryption Explained (Why AI Labs Just Panicked)**

### Alternative A/B Title Ideas
- Why 8 AI Giants & the NSA Just Warned About Encryption (Post-Quantum Explained)
- Did AI Break Encryption? Lattice Math & Post-Quantum Crypto Explained
- Post-Quantum Encryption Explained: Inside the AI Cryptanalysis Wake-Up Call

---

## Thumbnail (`src/Thumbnail.tsx` → `out/thumbnail.png`, 1280×720)
- **Visual hook:** `POST-QUANTUM ENCRYPTION` + `WHY AI LABS PANICKED` eyebrow with Anthropic/OpenAI/Cloudflare + NSA badges on the left, paired with a cracked `RSA-2048` → glowing `768D LATTICES / ML-KEM` shield on the right.
- **Safe zone:** Bottom-right `250×110` YouTube duration badge zone is kept clear via elevated right-column margin.

---

## Description (Copy-Paste Ready)

```text
Rumors exploded that a frontier AI lab had broken RSA-2048. Days later, Anthropic published four formal lattice-math papers, the NSA issued an urgent post-quantum advisory, and eight fierce rivals — including OpenAI, Anthropic, Google, and Cloudflare — signed the same warning letter. Nobody broke your bank account, so why did everyone panic?

In this visual deep dive, we separate viral rumor from mathematical reality: how Shor's algorithm actually breaks RSA and ECC (without pop-sci myths), why AES-256 survives, how 768-dimensional lattice cryptography works from 2D graph paper up, why Anthropic's "galactic" attack probed structured lattices, and how hybrid TLS 1.3 and crypto-agility are upgrading the internet right now.

Chapters:
00:00 Hook
00:36 The Panic
02:12 The Quantum Cliff
04:15 Inside Lattice Math
06:31 AI Meets Cryptanalysis
08:15 Upgrading the Internet
10:34 Recap & Outro

Key Takeaways:
• Internet encryption did not collapse — CIRG assessed Anthropic's structured-lattice quantum algorithm as "galactic" (impractical in the real universe), while companion Lean 4 proofs strengthened unstructured lattices.
• Frontier AI paired with formal proof verifiers compressed the cryptanalysis clock, making Harvest Now, Decrypt Later (and Mosca's Inequality) an urgent migration priority for legacy RSA and ECC.
• The real engineering playbook is hybrid TLS 1.3 (X25519 + ML-KEM-768), non-lattice insurance policies (SLH-DSA hash signatures & HQC code-based KEM), and crypto-agile software built to swap algorithms cleanly.

#PostQuantumCryptography #Cybersecurity #Encryption #AI #QuantumComputing
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
post quantum encryption,post quantum cryptography,lattice cryptography,ML-KEM,ML-DSA,SLH-DSA,Anthropic lattice paper,NSA post quantum,Shor's algorithm explained,RSA encryption,harvest now decrypt later,Mosca's inequality,hybrid TLS,crypto agility,AI cryptanalysis,NIST PQC,quantum computing security,cybersecurity explained
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Copied verbatim from `content/youtube-chapters.txt` starting at `00:00`
- **Pinned Comment Idea:**
  > Has your engineering team started auditing where RSA or ECC keys are hardcoded in your stack (TLS, JWTs, firmware, certificates) — or what part of lattice cryptography surprised you most?
- **End Screen:** Clean open right-hand zone in Chapter 07 (`07-outro` → `<OutroScene />`) reserves both YouTube 680×360 end-screen cards.
