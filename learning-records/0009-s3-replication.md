# Learning Record 0009 — S3 Replication

**Date:** 2026-07-30
**Trigger:** Completed Lesson 0008 (Pre-signed URLs), continuing to 0009 in the same session

## Insight
The user now has a solid foundation: S3 core concepts → permissions → versioning → encryption → CORS → static sites → event notifications → pre-signed URLs. Replication is the natural next piece — it's the DR/backup mechanism that ties together versioning (prerequisite), permissions (IAM role), and event notifications (replication failure alerts).

This lesson is more infrastructure-heavy than previous ones. The lab requires creating two buckets in different regions, an IAM role with a trust policy, and a permissions policy. The user will make ~20 CLI calls. This is intentional — replication is an infrastructure feature, not a single-command convenience.

The lab uses CRR (ap-southeast-1 → us-east-1) rather than SRR because cross-region DR is more concrete and useful. The user can see their data physically moved to another continent.

Key concepts to land:
1. Replication is asynchronous and eventually consistent (no real-time guarantee without RTC)
2. Versioning is a hard prerequisite on both buckets
3. Permanent version deletions never replicate (safety feature)
4. Standard replication is forward-looking only — existing objects need Batch Replication
5. The IAM role is the bridge — S3 assumes it, the role needs read-on-source + write-on-destination

## Connection to Mission
- **Backup project:** CRR is the disaster recovery mechanism. Database backups in ap-southeast-1 automatically replicate to us-east-1. Even if the entire Singapore region goes dark, backups exist in Virginia.
- **Static website project:** SRR to a second bucket can hold a staging copy. CRR with CloudFront can serve the site from multiple regions.
- **CloudOps cert:** Replication configuration, prerequisites, RTC, and monitoring are exam topics.

## Zone of Proximal Development (next)
- **CloudFront + HTTPS + Custom Domain** — production-grade static site delivery with SSL and CDN
- **S3 Batch Operations** — bulk operations on large numbers of objects (natural follow-up to replication's "existing objects" gap)
- **S3 Object Lambda** — transform objects on retrieval without creating separate copies
- **Multi-Region Access Points** — global endpoint that routes to the nearest replicated bucket

## What's Working
- Clear SRR vs CRR distinction with concrete use cases (DR, compliance, latency)
- Prerequisites table — the user knows the hard gates before starting the lab
- "What replicates / what doesn't" table is comprehensive — surfaces permanent-delete safety and the existing-objects gap
- IAM role walkthrough (trust policy + permissions policy) bridges to the IAM knowledge from earlier lessons
- Lab has a realistic scale (two buckets, IAM role, replication config, multiple uploads, overwrite test, delete marker test)
- ReplicationStatus check on source objects gives the user a queryable confirmation
- RTC as an "upgrade" to standard replication — not the default but available when SLA matters

## Risks / Watch Points
- **Cleanup complexity:** Deleting versioned buckets requires deleting all object versions first. The cleanup step uses a sub-shell with list-object-versions + delete-objects. This could fail if the user has many versions or if the JSON is malformed. Worth watching.
- **IAM role propagation delay:** IAM is eventually consistent. After creating the role, the replication rule may take a few seconds to start working. Mentioned in lab step timing.
- **SSE-KMS replication:** Not covered in depth. Replicating KMS-encrypted objects requires an additional KMS key in the destination region. This is a common real-world pitfall; could be a follow-up lab.
- **Cross-account replication:** The lab uses same-account replication. Cross-account (where the destination is in a different AWS account) adds the owner override concept — the destination account owns the replicas. Valuable real-world pattern but adds complexity.
- **Replication costs:** Data transfer for CRR costs $0.02/GB. The user should be aware this isn't free, though the cost for lab-scale data is negligible.
