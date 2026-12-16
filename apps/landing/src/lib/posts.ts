/** Only the editorial links used by RabtX. The portfolio owns the articles and archive. */
export const articleTitles = {
	"architecture-for-the-agent-era": "Architecting a project for the agent era",
	"building-grid-with-the-agents-it-runs": "Building Grid with the agents it runs",
	"building-multi-tenant-admin-systems": "Building multi-tenant admin systems",
	"frontend-performance-under-real-traffic": "Frontend performance under real traffic",
	"make-shipping-boring-on-purpose": "Make shipping boring on purpose",
	"synone-a-life-app-that-works-offline": "Synone: a life app that works offline first",
	"two-sites-one-bun-workspace": "Two sites, one Bun workspace",
	"ui-ux-design-in-the-ai-era": "UI/UX design in the AI era: tips, tricks and a cheat sheet",
};

export type ArticleSlug = keyof typeof articleTitles;
