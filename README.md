# cf-email-forwarder

Extremely lightweight Cloudflare email worker for loading emails into an S3 bucket.
It can be deployed to Cloudflare and used as a routing rule.

Emails are saved in the following directory structure:
`/emails/<cleaned To address>/<timestamp>.eml`

[YP Manager](https://github.com/YPCEP/yp-manager) ingests these emails in
a [cron job](https://github.com/YPCEP/yp-manager/blob/main/api/app/cron/email_ingest.py).

A basic test is available for local development.

This repo exists as an internal worker, and is released under the MIT license for public reference.

Public contributions are not expected and will likely be declined. If you discover a security vulnerability, please
email details to `support@ypcep.org`.
