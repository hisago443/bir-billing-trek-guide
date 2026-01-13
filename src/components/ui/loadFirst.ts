/**
 * Marks the one image a page should fetch before the others. React 18 only passes the attribute
 * through in lower case, which its own types do not know about, hence the spread.
 */
export const LOAD_FIRST: Record<string, string> = { fetchpriority: 'high' }
