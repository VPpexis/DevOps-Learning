# Mission: AWS IAM

## Why

Every day I reach for AWS — at work as a DevOps engineer and in my own practice account — and IAM decides whether I get in, and what I'm allowed to touch once I'm in. I've clicked around the AWS console before, but IAM has felt like a black box: I want to stop guessing and start writing, reading, and debugging permissions fluently, so that I can do real DevOps work (deployments, roles for workloads, access for teammates) without opening up security holes. I'm also working toward AWS certification, where IAM is a core exam domain, so the same knowledge pays off twice.

## Success looks like

- I can explain — to a colleague, under pressure — exactly why a given request is allowed or denied, tracing through policies and evaluation logic.
- I can read a JSON policy and immediately say what it grants, and spot privilege issues in it.
- I can set up least-privilege access for people and workloads: users, groups, roles, MFA, boundaries — the security best practices, not just the happy path.
- I can answer IAM questions confidently in AWS certification practice exams (Solutions Architect / SysOps track).
- My own AWS account follows the best practices: no daily root usage, MFA enforced, no stray long-lived keys.

## Constraints

- One real AWS account available for practice (free-tier friendly).
- Sessions happen in whatever time I can carve out — lessons must be short and completable in one sitting.
- Strong preference for hands-on practice in the real account over pure theory.

## Out of scope

- AWS Organizations / Service Control Policies (multi-account guardrails) — noted as existing, not chased yet.
- IAM Identity Center deep-dive (the at-scale answer for human access) — mentioned, deferred.
- Cross-account federation with SAML/OIDC identity providers — deferred until roles and trust policies are solid.
