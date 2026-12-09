import type { Persona } from "./persona";
import type { TemplateSampleLocale } from "@rezumi/resume/template-sample";
import type { Template } from "@rezumi/schema/templates";
import { de } from "./de";
import { en } from "./en";
import { enGb } from "./en-gb";
import { es } from "./es";
import { fr } from "./fr";
import { id } from "./id";
import { ms } from "./ms";
import { ptBr } from "./pt-br";

/** The gallery's fictional people, one per template in every language that has samples of its own. */
export const personas: Record<TemplateSampleLocale, Record<Template, Persona>> = {
	"en-US": en,
	"de-DE": de,
	"id-ID": id,
	"ms-MY": ms,
	"es-ES": es,
	"fr-FR": fr,
	"pt-BR": ptBr,
	"en-GB": enGb,
};
