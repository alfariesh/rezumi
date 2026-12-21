import type { PortfolioButton } from "@rezumi/schema/portfolio/data";
import { t } from "@lingui/core/macro";

/** What a button opens, as the editor names it. */
export const buttonKindLabel = (kind: PortfolioButton["kind"]) =>
	({
		resume: t`View resume`,
		pdf: t`Download resume PDF`,
		contact: t`Send a message (to Contact)`,
		whatsapp: t`WhatsApp`,
		email: t`Email`,
		profile: t`A profile (LinkedIn, GitHub…)`,
		link: t`Another link`,
		vcard: t`Save contact`,
	})[kind];
