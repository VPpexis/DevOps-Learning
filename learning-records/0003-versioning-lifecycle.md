# Learning Record 0003 — Versioning & Lifecycle Policies

**Date:** 2026-07-25
**Trigger:** Completed Lessons 0001 and 0002, ready for Lesson 0003

## Insight
The user now has bucket creation and access control fluency. The next layer is data durability — versioning (protect against mistakes) and lifecycle policies (control costs). These two features together form the backbone of a production backup strategy.

Versioning is a one-way door: once enabled, it can only be suspended, never disabled. This is a key mental model shift — the user must understand that versioning introduces permanent storage overhead that can only be managed (through lifecycle), not undone.

Delete markers are a subtle but critical concept. The "simple delete" behavior changes entirely in a versioned bucket: instead of removing data, it hides it. This is both a safety feature and a gotcha — users who don't understand delete markers may think their data is gone when it isn't (or vice versa, may think they have infinite space when old versions are accumulating).

## Connection to Mission
- **Backup project:** This lesson directly delivers the two core features needed — versioning for protection against corruption/accidental deletion, and lifecycle for cost management
- **Static website hosting:** Versioning is less critical here but still useful — protects against accidental overwrites of production assets
- Both features are tested on the CloudOps Engineer Associate exam

## Zone of Proximal Development (next)
- **Encryption** (SSE-S3, SSE-KMS, enforcing encryption via bucket policy) — the missing piece for a secure backup pipeline
- **CORS** (needed for static websites with cross-origin JS requests)
- **Static website hosting** (S3 static website hosting mode, custom domain setup)
- **Event Notifications** (trigger automated workflows on S3 events — backup validation, virus scanning)

## What's Working
- Spaced retrieval quiz format continues to reinforce prior lessons (IAM/policy questions in pretest)
- Lab structure builds on the same bucket, creating continuity across lessons
- Mission connections are explicit — each lab step maps to a real backup workflow

## Risks / Watch Points
- **Delete marker confusion:** The user may not fully internalize that "deleting" in a versioned bucket is different from normal deletion. Revisit this in a future lesson if needed.
- **Cost awareness:** Need to emphasize that lifecycle policies take up to 24 hours to evaluate — not instant. If the user uploads 50 GB of test data expecting immediate transition, the bill will reflect S3 Standard pricing for that day.
- **Lifecycle JSON complexity:** The lifecycle configuration JSON has specific field names that are easy to get wrong (e.g., `NoncurrentVersionTransitions` not `NoncurrentVersionTransition`). CLI reference should be consulted.
