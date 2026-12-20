export const CONTACT_EMAIL = "prajwalhr0803@gmail.com";

export const GITHUB_URL = "https://github.com/prajwalhr0803-hash";

export const LINKEDIN_URL = "https://linkedin.com/in/prajwal-h-rao-a5849825a";

/** Pre-filled draft so the first click already has a subject and a skeleton. */
export const CONTACT_SUBJECT = "Project or role?";

export const CONTACT_DRAFT = `Hi Prajwal,

I'm [your name] from [company], writing about [a role / a project].

A little context:

Timeline:
Budget (if a project):

Best,
[your name]`;

export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  CONTACT_SUBJECT
)}&body=${encodeURIComponent(CONTACT_DRAFT)}`;
