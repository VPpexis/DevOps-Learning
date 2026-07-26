# Learning Record 0004 — Server-Side Encryption

**Date:** 2026-07-26
**Trigger:** Completed Lesson 0003, ready for Lesson 0004

## Insight
The user now has bucket creation, access control, and versioning/lifecycle fluency. The missing piece for a production-grade backup pipeline is encryption — both at rest (SSE) and in transit (HTTPS enforcement). This lesson covers the SSE options and how to enforce encryption via bucket policy.

The key distinction is between "encrypt by default" (convenience — S3 encrypts whatever you upload) and "enforce encryption" (security — the bucket policy denies uploads that don't specify encryption headers). Default encryption alone is not sufficient for compliance, because a misconfigured client can upload unencrypted data that default encryption then encrypts — the result is encrypted, but the policy chain wasn't enforced.

SSE-KMS introduces a hidden dependency: the uploader needs both S3 permissions and KMS key permissions (GenerateDataKey, Decrypt). This is the #1 cause of "my upload works with SSE-S3 but fails with SSE-KMS" — and it's a common exam question.

The combined bucket policy (encryption enforcement + HTTPS enforcement) is the standard security baseline for production S3 buckets. It should be considered table stakes, not optional.

## Connection to Mission
- **Backup project:** Encryption enforcement is critical for backup data — compliance auditors will ask how backups are protected at rest. This lesson delivers the policy and configuration.
- **Static website hosting:** HTTPS enforcement is directly relevant (public sites must use TLS). Encryption at rest is less critical for public content but still best practice.
- **CloudOps cert:** SSE options, KMS permissions, and bucket policy conditions for encryption are exam topics.

## Zone of Proximal Development (next)
- **CORS** (needed for static websites with cross-origin JS — the next logical step toward the static site project)
- **Static website hosting** (S3 static website mode, custom domain, index/error documents)
- **Event Notifications** (S3 → Lambda/SQS/SNS — for automated backup validation)
- **Pre-signed URLs** (sharing private objects without making them public)
- **Replication** (cross-region backup copies)

## What's Working
- Spaced retrieval quiz format continues to work — pretest questions from 0003 reinforce versioning/lifecycle concepts
- Lab structure starting from a fresh bucket is practical (user deleted previous bucket intentionally)
- Explicit distinction between "default encryption" and "enforcement by policy" clarifies a common confusion
- KMS permission dependency is called out as a gotcha — this is a real pain point in production

## Risks / Watch Points
- **KMS cost:** SSE-KMS has per-request charges (~$0.03 per 10,000 requests for most KMS operations). For high-throughput backup pipelines, this adds up. Need to revisit when discussing production cost optimization.
- **DSSE-KMS:** Only mentioned briefly. Not necessary for the user's current level but should be aware it exists for compliance-heavy workloads.
- **SSE-C:** Mentioned but not labbed. Almost no one uses it in practice — KMS is the standard choice when you need key control.
