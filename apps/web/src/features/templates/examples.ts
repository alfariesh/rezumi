import type { TemplateExamples } from "@rezumi/resume/template-sample";
import type { Template } from "@rezumi/schema/templates";

// One small file per template, so its page loads its own examples and nothing else.
const files = import.meta.glob<TemplateExamples>(["./examples/*.json", "!./examples/readings.json"], {
	import: "default",
});

/** A template's sample resumes as words, one per sample language, with how its sentences survive in the PDF. */
export function loadTemplateExamples(id: Template): Promise<TemplateExamples> {
	const load = files[`./examples/${id}.json`];
	if (!load) throw new Error(`No examples for "${id}": run templates:examples in tooling.`);
	return load();
}
