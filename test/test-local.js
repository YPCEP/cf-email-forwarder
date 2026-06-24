import { unstable_dev } from "wrangler";
import fs from "fs";
import path from "path";
import emlWorker from "../src/index.ts";

import { configDotenv } from "dotenv";
configDotenv();

async function runLocalTest() {
	console.log("Starting local worker environment...");

	// Start local Wrangler dev instance.
	const worker = await unstable_dev("src/index.ts", {
		experimental: { disableLocalPersistence: true },
	});

	// Read the local mock email file.
	const rawEmailPath = path.resolve("./test/mock.eml");
	const rawEmailBuffer = fs.readFileSync(rawEmailPath);

	// Construct mock message.
	const mockMessage = {
		from: "sender@example.com",
		to: "test@yourdomain.com",
		raw: new Uint8Array(rawEmailBuffer),
		setReject: (reason) => console.log(`[Mock Reject Triggered]: ${reason}`),
	};

	try {
		console.log("Dispatching mock email event into handler...");

		// Trigger worker method.
		await emlWorker.email(mockMessage, process.env, undefined);

		console.log("Execution completed successfully.");
	} catch (error) {
		console.error("Execution caught an error:", error);
	} finally {
		// Cleanup.
		await worker.stop();
	}
}

runLocalTest();
