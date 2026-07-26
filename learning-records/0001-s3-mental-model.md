# Learning Record 0001 — S3 Mental Model

**Date:** 2026-07-22
**Trigger:** First session — establishing the S3 teaching workspace

## Insight
The user passed AWS Cloud Practitioner, meaning they already understand the *what* of S3 at a conceptual level. The zone of proximal development is at the *how* — hands-on CLI fluency, bucket policy authoring, and architectural decision-making (when to use which storage class, how to structure keys for lifecycle rules).

## Connection to Mission
The two project goals (static website hosting, app backup) require skills in:
- Bucket configuration and policy authoring (static site needs public-read access but locked-down write)
- Lifecycle management (backups need tiering to control cost)
- CLI fluency (both goals involve scripting and automation)

## What Changed
- Established teaching workspace with mission, resources, glossary, shared stylesheet
- Created Lesson 0001: S3 Core Concepts Refresher — retrieval practice on storage classes, durability vs availability, bucket creation lab
- User will proceed with hands-on labs using their active AWS account

## Zone of Proximal Development (next)
- Bucket policies and IAM integration (user needs this for both project goals)
- CORS configuration (needed for static website)
- Versioning (needed for backup project)
