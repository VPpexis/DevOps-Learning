# Learning Record 0008 — Pre-signed URLs

**Date:** 2026-07-30
**Trigger:** Completed Lesson 0007 (Event Notifications), ready for Lesson 0008

## Insight
The user now understands event-driven S3 patterns. Pre-signed URLs introduce the "temporary access" dimension — sharing private objects with time-limited, cryptographically signed links. This is conceptually cleaner than making buckets public for one-off sharing scenarios.

The lesson structure avoids the CLI PUT pre-signing dead end. The `aws s3 presign` command generates GET URLs; for PUT, you need an SDK. Instead of confusing the user with a CLI limitation, the lesson acknowledges it upfront and focuses the lab on GET pre-signed URLs (the most common and practical pattern).

The lab progression is designed to build intuition: create private bucket → upload object → confirm private → generate pre-signed URL → verify it works → wait for expiration → verify it's dead → tamper with URL → verify signature rejection. Each step produces a visible, testable result.

The "tamper experiment" (changing one character in the key and seeing SignatureDoesNotMatch) is important — it makes the cryptographic binding concrete. Users often think of pre-signed URLs as magic tokens; the tamper test shows they're mathematically bound to every parameter.

## Connection to Mission
- **Backup project:** Pre-signed URLs let the backup validation system share verification reports with stakeholders without making reports public. Support staff can download specific backup files without IAM credentials.
- **Static website project:** Pre-signed URLs enable gated content — premium downloads, internal documents, partner file exchanges — without exposing a public bucket or building an identity system.
- **CloudOps cert:** Pre-signed URL generation, expiration limits, and security considerations are exam-relevant.

## Zone of Proximal Development (next)
- **S3 Replication (SRR/CRR)** — cross-region backup copies for disaster recovery
- **CloudFront + HTTPS + Custom Domain** — production-grade static site with SSL
- **S3 Batch Operations** — bulk operations on large numbers of objects
- **Pre-signed POST (browser uploads)** — more advanced: form-based uploads with policy documents

## What's Working
- Clear analogy (guest pass, not a key copy) makes the concept intuitive
- Lab progression (create → verify → expire → tamper) builds strong mental model
- Acknowledging CLI limitation (GET only) up front avoids frustration — the user doesn't waste time trying `aws s3 presign` with PUT flags that don't exist
- Tamper experiment (SignatureDoesNotMatch) teaches the cryptographic binding without requiring math
- Security section is practical: short expirations, least-privilege signer, HTTPS, and the "shared responsibility trap" (URL is a bearer token)

## Risks / Watch Points
- **PUT pre-signing lab gap:** The lesson teaches the concept but doesn't have a PUT lab. The user may want to try browser-direct uploads later — that's a good candidate for a future "integration project" lesson.
- **CloudFront signed URLs:** Related but different. CloudFront signed URLs use a completely different signing mechanism (public/private key pairs, not IAM credentials). Mentioned briefly in revocation section; could be its own lesson.
- **Presigned URL in logs:** S3 server access logs show the signer's principal, not the end user. This is worth revisiting in a security/auditing lesson.
