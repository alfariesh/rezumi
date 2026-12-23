/**
 * Shaders are written readable and sent small: comments and spare white space go. No preprocessor lines (`#define`)
 * in them, which need their own line; the stage adds `#version`.
 */
export const glsl = (parts: TemplateStringsArray, ...values: readonly string[]): string =>
	String.raw(parts, ...values)
		.replace(/\/\/.*$/gm, "")
		.replace(/\s+/g, " ")
		.replace(/ ?([!%&()*+,/:;<=>?[\]^{|}-]) ?/g, "$1")
		.trim();
