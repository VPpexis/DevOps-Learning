# Learning Record 0010 — CloudFront + HTTPS + Custom Domain

**Date:** 2026-07-30
**Trigger:** Completed Lessons 0008 and 0009 in the same session, continuing to 0010

## Insight
This is the payoff lesson for the static website project — upgrading from the "it works on HTTP" demo in Lesson 0006 to a production-grade architecture. The user has been told "we'll fix HTTPS later" since Lesson 0006, and this is that fix.

The architecture transformation is the core insight: S3 goes from public (bucket policy granting GetObject to *) to fully private (bucket policy granting access only to CloudFront's service principal). The trust boundary shifts from S3 to CloudFront. This pattern — public frontend, private backend — is fundamental to cloud architecture.

The lab is the longest yet (~14 steps), but each step produces a visible, testable result. The progression: private bucket → OAC creation → bucket policy for CloudFront → distribution config → deployment wait → HTTPS test → cache hit test → error page test → invalidation test → private origin confirmation.

Custom domain setup (ACM + Route 53) is documented but not in the lab, since it requires domain ownership. This keeps the lab feasible without external dependencies. The CloudFront default domain (d123.cloudfront.net) is sufficient for all other learning objectives.

## Connection to Mission
- **Static website project (Project #1):** This is the production upgrade. HTTPS, global CDN, private origin, custom error pages — everything needed for a user-facing site. Only missing piece is a custom domain (documented, requires domain).
- **Backup project (Project #2):** CloudFront is less directly applicable, but the architecture pattern (public frontend over private backend) transfers. You could use CloudFront to serve backup reports with signed URLs for access control.
- **CloudOps cert:** CloudFront distribution configuration, OAC, TTL settings, invalidation, and ACM integration are exam topics.

## Zone of Proximal Development (next)
- **S3 Batch Operations** — bulk operations on large numbers of objects (natural after replication's "existing objects" gap)
- **CloudFront signed URLs / cookies** — gating content behind authentication at the CDN level
- **Lambda@Edge** — running code at CloudFront edge locations (A/B testing, header manipulation, auth checks)
- **Multi-Region Access Points** — global endpoint that routes to the nearest replicated S3 bucket (builds on replication + CloudFront)

## What's Working
- The architecture diagram (before/after) makes the HTTPS gap and OAC trust boundary concrete
- OAC explanation is practical — the user doesn't need to understand SigV4, just that OAC proves "this request came from CloudFront"
- Cache TTL table is actionable — the user can set these values in the console or config
- Lab explicitly tests HTTP→HTTPS redirect (curl http://...) — proves the ViewerProtocolPolicy works
- Custom error page test proves CloudFront intercepts S3 XML errors
- Invalidation step is a mini-experiment: upload → verify stale → invalidate → verify fresh
- Final step re-confirms bucket privacy — the user sees that direct S3 access is still 403 even though the site works

## Risks / Watch Points
- **Distribution deployment time:** 5–15 minutes is a long wait. The user may need to context-switch or take a break mid-lab.
- **Distribution cleanup complexity:** Disabling + deleting requires getting the ETag from get-distribution-config, which is non-obvious. The cleanup steps include this explicitly.
- **OAC vs OAI confusion:** AWS docs still reference OAI in many places. The lesson uses OAC throughout and explicitly notes OAI as deprecated.
- **PriceClass_100:** Only US/Europe edge locations. The user in Southeast Asia may see slightly higher latency than with PriceClass_All. Makes sense for learning cost control.
- **Route 53 + ACM complexity:** Documented but not labbed. The user may ask "when can I use my own domain?" — answerable with the documented steps.
- **Cache-Control headers from S3:** Mentioned in a callout but not deeply integrated. Could be its own optimization topic.
