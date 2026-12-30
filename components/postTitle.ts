const DRAFT = /\s*\[In Progress\]/i;

/** A post's title without its draft marker, and whether it had one. */
export const postTitle = (title: string) => ({ title: title.replace(DRAFT, ""), draft: DRAFT.test(title) });
