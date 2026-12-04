/** True for copy still waiting on real details, e.g. "[EMAIL — e.g. …]". */
export const isPlaceholder = (s: string) => /^\s*\[[^\]]*\]/.test(s);
