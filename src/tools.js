// A tool without a repository is not released yet. Adding the link in the CMS releases it.
export const isReleased = tool => Boolean(tool.githubUrl)

// Titles in the catalog read "Name replaces Paid App".
export const toolName = tool => tool.title.split(' replaces ')[0]
