# AWS IAM Resources

Curated high-trust sources for AWS IAM. Knowledge for lessons is drawn from these, not from memory.

## Knowledge

- [AWS docs: What is IAM?](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html)
  The canonical overview: identities, authentication vs authorization, eventual consistency, pricing. Use for: framing any lesson, verifying definitions.
- [AWS docs: Security best practices in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
  The official checklist: root protection, MFA, least privilege, roles over long-lived keys, Access Analyzer. Use for: anything claiming "best practice" — check here first.
- [AWS docs: Policies and permissions](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html)
  The IAM policy language and how policies are evaluated. Use for: writing/reading policy JSON.
- [AWS Skill Builder: Introduction to IAM (10-min video)](https://skillbuilder.aws/learn/M1QWQ1MURQ/introduction-to-aws-identity-and-access-management-iam/W4W2NQF2AR)
  Official video intro recommended in the docs themselves. Use for: quick refresher before lessons.
- [AWS docs: Root user best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.md)
  What the root user is for, what requires it, how to lock it away. Use for: the "stop using root" lesson.
- [AWS certification: Solutions Architect Associate](https://aws.amazon.com/certification/certified-solutions-architect-associate/)
  Official exam page with exam guide and practice exams. Use for: calibrating what IAM depth the cert needs.
- [AWS re:Post — IAM topic](https://repost.aws/topics/TAgrqBL5v0GVb4PXNNs6Vr2w/iam)
  Official Q&A community, answered with AWS's own knowledge. Use for: real-world debugging questions.

## Wisdom (Communities)

- [AWS re:Post](https://repost.aws/)
  Official community; high-signal answers verified by AWS. Use for: permission-denied debugging in the real world, policy questions too niche for docs.
- [r/AWSCertifications](https://www.reddit.com/r/AWSCertifications/)
  Certification-focused subreddit with exam-tip threads and study-plan reviews. Use for: calibrating cert prep, finding practice-exam recommendations.
- [r/aws](https://www.reddit.com/r/aws/)
  General practitioner community. Use for: seeing how IAM issues show up in real production stories.

## Gaps

- No resource yet covering IAM Access Analyzer deeply; AWS's best-practices page covers it, but a dedicated lesson source is missing until the user reaches that topic.
