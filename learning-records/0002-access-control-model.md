# Learning Record 0002 — Access Control Model

**Date:** 2026-07-22
**Trigger:** Completed Lesson 0001 lab, ready for Lesson 0002

## Insight
The user can now create buckets and manipulate objects via CLI. The natural next challenge is access control — specifically, the two-layer model (IAM + bucket policy) and Block Public Access. This is the critical bridge between "I know what S3 is" and "I can build something secure on S3."

The user's mission requires fluency in toggling between:
- **Public mode** (static website hosting — bucket policy with `Principal: "*"`, BPA selectively disabled)
- **Private mode** (app backup — no bucket policy, full BPA enabled, IAM-only access)

These are opposite configurations that share the same underlying mechanism.

## Connection to Mission
- Static website hosting: Lesson 0002 Step 5 directly creates the core config for hosting
- App backup: Lesson 0002 Step 8 shows the locked-down state a backup bucket should be in

## Zone of Proximal Development (next)
- **Versioning** (essential for backup — protects against accidental deletion and overwrites)
- **Lifecycle policies** (essential for backup cost control — migrate old data to cheaper tiers)
- **CORS** (needed for static websites that make cross-origin JS requests)
- Then: put it all together into a static website deployment (S3 + CloudFront + Route53)

## What's Working
- Interactive quiz format is effective — retrieval at start and end of each lesson builds storage strength
- Hands-on labs with real CLI commands matched user's preference
- Lesson style is consistent (shared CSS, glossary references) — feels like a course, not random pages
