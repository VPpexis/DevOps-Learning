# Learning Record 0006 — Static Website Hosting

**Date:** 2026-07-26
**Trigger:** Completed Lesson 0005, ready for Lesson 0006 (first project deliverable)

## Insight
This is the first major milestone — the user has deployed a real, multi-page static website entirely on S3. The lesson synthesizes concepts from 0001 (upload), 0002 (permissions + BPA), and 0005 (CORS) into a single working product.

The critical distinction between the REST endpoint and the website endpoint is a subtle but important concept. The website endpoint provides index document routing and custom error pages, but sacrifices HTTPS. The REST endpoint provides HTTPS but lacks the web-serving features. This tradeoff drives the production architecture (CloudFront in front of S3).

The four-element checklist (content, website hosting enabled, public-read policy, BPA allowing it) is simple once understood, but missing any one causes a different failure mode. This is the kind of mental model that separates "I've read about S3" from "I can troubleshoot S3."

## Connection to Mission
- **Static website hosting project:** First deliverable complete. User can now deploy a static site to S3 from scratch in under 10 minutes.
- **Backup project:** Website hosting is the opposite configuration from backup — public vs private. The fluency in toggling between these modes (learned in 0002) is reinforced here.
- **CloudOps cert:** S3 static website hosting is a standard exam topic, including the REST vs website endpoint distinction, index/error documents, and the BPA + bucket policy recipe.

## Zone of Proximal Development (next)
- **Event Notifications** — S3 → Lambda/SQS/SNS for automated workflows (e.g., trigger image processing on upload, send alerts on backup completion)
- **Pre-signed URLs** — sharing private objects with time-limited, cryptographically signed URLs
- **Replication** — cross-region backup copies (SRR/CRR)
- **CloudFront + Custom Domain + HTTPS** — upgrade the static site to production-grade with CDN, TLS, and a real domain name
- **S3 Batch Operations** — bulk operations on large numbers of objects

## What's Working
- Spaced retrieval pretest focused on CORS (immediately preceding lesson)
- Lab includes a realistic, styled multi-page site — not just a "hello world"
- The /about URL routing fix (rename to remove .html extension) teaches a real-world gotcha
- Clear callout about the HTTPS gap and CloudFront preview sets up the next architecture lesson
- Lab includes cleanup steps (financial discipline)

## Risks / Watch Points
- **HTTP-only website endpoint:** The user should NOT use the website endpoint directly for anything production-facing. This needs to be reinforced when CloudFront is introduced.
- **No .html extensions:** The lab shows renaming `about.html` → `about` to make clean URLs work. This works but requires careful Content-Type management. The cleaner pattern (folders with index.html) should be mentioned in a future lesson.
- **Bucket naming for custom domains:** Mentioned but not labbed. When the user is ready for a custom domain, the bucket-name-equals-domain-name constraint will be important.
- **Cleanup habits:** The user has been good about cleaning up buckets. This should continue to be encouraged.
