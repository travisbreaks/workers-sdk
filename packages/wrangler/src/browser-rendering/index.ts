import { createNamespace } from "../core/create-command";

export const browserNamespace = createNamespace({
	metadata: {
		description: "🌐 Manage Browser Rendering sessions",
		status: "open beta",
		owner: "Product: Browser Rendering",
		category: "Compute & AI",
	},
});

export { browserAcquireCommand } from "./acquire";
export { browserCloseCommand } from "./close";
export { browserListCommand } from "./list";
export { browserOpenCommand } from "./open";
