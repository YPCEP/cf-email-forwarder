import { AwsClient } from "aws4fetch";

export default {
	async email(message: any, env: any, ctx: any) {
		const s3 = new AwsClient({
			accessKeyId: env.S3_ACCESS_KEY_ID,
			secretAccessKey: env.S3_SECRET_ACCESS_KEY,
			service: "s3",
			region: env.S3_REGION,
		});

		const timestamp = Date.now();
		const cleanTo = message.to.replace(/[^a-zA-Z0-9@.]/g, "_");
		const objectKey = `emails/${cleanTo}/${timestamp}.eml`;

		const s3Url = `${env.S3_ENDPOINT}/${objectKey}`;

		const rawEmailStream = await new Response(message.raw).arrayBuffer();

		try {
			const b2Response = await s3.fetch(s3Url, {
				method: "PUT",
				headers: {
					"Content-Type": "message/rfc822",
					"X-Amz-Meta-From": message.from,
					"X-Amz-Meta-To": message.to,
				},
				body: rawEmailStream,
			});

			if (!b2Response.ok) {
				const errorText = await b2Response.text();
				console.error(`Backblaze upload failed: ${errorText}`);

				// Reject the email at the SMTP level if severe.
				message.setReject("Internal storage error.");
			}
		} catch (err: any) {
			console.error(`Worker execution error: ${err.message}`);
		}
	},
};
