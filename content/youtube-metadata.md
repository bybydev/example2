# YouTube Publish Metadata

## Recommended Title
**Post-Quantum Cryptography Explained: Lattices, Hashes, Codes & Why SIKE Broke**

### Alternative A/B Title Ideas
- Why the Internet Is Replacing RSA Before Quantum Computers Even Exist
- Post-Quantum Cryptographic Algorithms: Visual Guide to ML-KEM, SLH-DSA & HQC
- How Post-Quantum Math Actually Works (And the Algorithm a Laptop Cracked in 1 Hour)

---

## Thumbnail (`src/Thumbnail.tsx` → `out/thumbnail.png`, 1280×720)
- **Visual hook:** `THE MATH REPLACING RSA` (`ML-KEM` emerald badge) paired with an oblique cyan/emerald lattice basis diagram and a cracked rose `SHOR / RSA ✕` padlock on the right.
- **Safe zone:** Bottom-right `250×110` duration badge corner is completely clear (focal graphic sits elevated with `paddingBottom: 96` and the emerald `QUANTUM SAFE` pill sits on the left half of the SVG).

---

## Description (Copy-Paste Ready)

```text
No quantum computer can crack your bank login today — yet Chrome, Cloudflare, Apple, and Signal are already replacing RSA and elliptic curve cryptography right now. Why? Because adversaries can harvest encrypted traffic today and decrypt it years later once fault-tolerant quantum hardware arrives.

This visual deep dive unpacks all four major post-quantum mathematical families — lattices (ML-KEM / Kyber, ML-DSA / Dilithium, FN-DSA / Falcon), hash-based signatures (SLH-DSA / SPHINCS+), error-correcting codes (Classic McEliece & NIST's 2025 backup KEM, HQC), and isogenies (the dramatic 2022 classical laptop break of SIKE) — plus how hybrid handshakes like X25519MLKEM768 are already protecting real-world traffic.

Chapters:
00:00 Hook
00:30 The Asymmetric Quantum Cliff
01:57 Lattices: Needles in a Noisy Grid
04:16 Hash-Based Signatures
06:09 Code-Based Cryptography
08:14 When Post-Quantum Breaks: SIKE
09:50 Trade-Offs & The Quiet Rollout
11:24 Recap & Outro

Key Takeaways:
• Quantum threat is asymmetric: Shor's algorithm breaks RSA & ECC completely, while AES-256 and SHA-256 survive Grover's square-root speedup.
• Post-quantum security is a multi-family portfolio: lattices bring everyday speed, error-correcting codes provide an independent KEM backup (HQC), and hash trees deliver ultra-conservative signatures (SLH-DSA).
• The classical collapse of SIKE proved why mathematical diversity and hybrid handshakes (X25519 + ML-KEM) matter long before quantum machines catch up.

#PostQuantumCryptography #Cryptography #QuantumComputing #CyberSecurity #SoftwareEngineering
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
post-quantum cryptography,post-quantum algorithms,ML-KEM,Kyber,ML-DSA,Dilithium,SLH-DSA,SPHINCS+,HQC,Classic McEliece,SIKE,Shor's algorithm,Grover's algorithm,lattice cryptography,learning with errors,hash-based signatures,code-based cryptography,isogeny cryptography,NIST PQC,FIPS 203,FIPS 204,FIPS 205,X25519MLKEM768,harvest now decrypt later,TLS 1.3,cryptography explained
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (with canonical display terms polished; in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Exact timestamps copied from `content/youtube-chapters.txt` starting at `00:00`
- **Pinned Comment Idea:**
  > Which post-quantum family do you trust most for the next 30 years — fast lattices (ML-KEM/ML-DSA), battle-tested codes (McEliece/HQC), or pure hash trees (SLH-DSA)? Drop your pick below!
- **End Screen:** Closing `<OutroScene />` keeps the right-hand `680×360` two-card end-screen zone completely clear.
