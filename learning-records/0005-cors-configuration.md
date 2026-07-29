# Learning Record 0005 — CORS Configuration

**Date:** 2026-07-26
**Trigger:** Completed Lesson 0004, ready for Lesson 0005

## Insight
The user now has a solid foundation in S3 fundamentals (creation, access control, versioning/lifecycle, encryption). CORS is the first purely web-facing feature — it's not about data durability or security policy, but about browser compatibility. This is a shift from infrastructure concerns to application concerns.

A critical thing to emphasize is that CORS is NOT an access control mechanism. It doesn't replace or augment IAM/bucket policies. It only relaxes the browser's same-origin policy. This distinction is important because it's easy to conflate "the browser blocked it" with "S3 denied it" — and the debugging approach for each is completely different.

The preflight mechanism (OPTIONS request) is also worth understanding deeply. Many developers assume CORS only adds response headers, but the preflight adds an entire extra round-trip for non-simple requests. This affects latency and can cause confusing errors if the CORS config doesn't allow OPTIONS.

Key debugging sequence: 403 → check IAM/bucket policy; CORS error → check CORS config on TARGET bucket; both → check both.

## Connection to Mission
- **Static website hosting:** CORS is essentially required. Any modern static site will make fetch() calls — to APIs, to other S3 buckets, to CloudFront distributions. Without CORS, those requests fail silently in the browser.
- **Backup project:** CORS is irrelevant for programmatic backup (CLI/SDK don't enforce same-origin policy). Only relevant if a web dashboard needs to fetch backup metadata.

## Zone of Proximal Development (next)
- **Static website hosting** — the culmination: enable S3 static website hosting mode, configure index/error documents, wire up a custom domain, add CloudFront for HTTPS/caching. This is the first major project deliverable.
- **Event Notifications** — S3 → Lambda/SQS/SNS for automated workflows
- **Pre-signed URLs** — sharing private objects securely with time-limited access
- **Replication** — cross-region backup copies for disaster recovery

## What's Working
- Spaced retrieval continues to reinforce prior lessons (encryption in pretest)
- Lab includes both curl and browser-based testing — covers both raw HTTP inspection and real browser behavior
- Callouts about "CORS is not authentication" and "debugging order" address common misconceptions
- CORS config format is shown in both minimal (test) and production-style configurations

## Risks / Watch Points
- **CORS + credentials:** When requests include credentials (cookies, Authorization headers), AllowedOrigins cannot be "*" — it must be a specific origin. This is a subtle gotcha not yet covered. Can be addressed in a future lesson if the static site needs authenticated S3 access.
- **Cache invalidation:** CORS preflight responses are cached by the browser for MaxAgeSeconds. If CORS config changes before the cache expires, users may get stale errors. Mentioned in passing (MaxAgeSeconds: 3000 in lab) but worth revisiting.
- **S3 CORS + CloudFront:** When CloudFront sits in front of S3, CORS headers can get stripped by CloudFront unless explicitly forwarded. This will be important in the static website hosting lesson.
