# Learning Record 0007 — Event Notifications

**Date:** 2026-07-26
**Trigger:** Completed Lesson 0006 (first project deliverable), ready for Lesson 0007

## Insight
The user has now deployed a static website and understands the full S3 security model. Event notifications introduce the event-driven dimension — S3 as an active participant in an architecture rather than a passive store.

The lab used SQS as the target because it's the simplest to wire up without writing code (no Lambda function to deploy, no email confirmation flow for SNS). This gave the user a clean end-to-end view of: create bucket → create queue → grant S3 permission on queue → configure notification → upload → poll queue → see event JSON.

The silent-failure mode (S3 drops events if the target lacks permissions) is a critical gotcha. Unlike most S3 operations that return clear error messages, notification misconfiguration fails silently. This teaches the user to verify the target's resource policy as a debugging step.

The at-least-once delivery model and idempotency requirement are also important architectural concepts that apply beyond S3 to Lambda, SQS, and event-driven systems in general.

## Connection to Mission
- **Backup project:** Event notifications are the trigger for automated backup validation. A Lambda function subscribed to ObjectCreated:* on backups/* can verify file size, checksum integrity, and alert on anomalies.
- **Static website project:** Less directly applicable, but useful for automated invalidation (S3 → Lambda → CloudFront cache invalidation) or content processing pipelines.
- **CloudOps cert:** Event notification configuration, supported destinations, and event types are exam topics.

## Zone of Proximal Development (next)
- **Pre-signed URLs** — sharing private objects with time-limited, cryptographically signed URLs (essential for controlled access and the backup project)
- **Replication** — cross-region backup copies (SRR/CRR) for disaster recovery
- **CloudFront + HTTPS + Custom Domain** — production-grade static site
- **S3 Batch Operations** — bulk operations on large numbers of objects

## What's Working
- Pretest retrieval from lesson 0006 (static website hosting) reinforces the REST vs website endpoint distinction
- SQS as the lab target is practical — no Lambda code, no email confirmation, just CLI commands
- Clear distinction between S3's notification config and the target's resource policy — the two-step permission model
- Real event payload inspection gives the user a concrete sense of what downstream code would process
- Filter test (matching upload vs non-matching upload) validates the prefix/suffix logic

## Risks / Watch Points
- **EventBridge:** S3 can also send events to EventBridge (wider target selection, advanced filtering). Not covered in this lesson — could be a future lesson if the user needs advanced routing.
- **SNS lab:** SNS requires email confirmation which adds friction. SQS was the pragmatic choice for this lesson. SNS could be followed up as a self-directed exercise.
- **Real Lambda lab:** A Lambda-based event notification lab would require the user to write and deploy a function — more moving parts, more cleanup. This could be a good "integration project" lesson after they have more pieces in place.
