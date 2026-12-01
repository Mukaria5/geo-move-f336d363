import { createFileRoute } from "@tanstack/react-router";
import { SettingsCenter } from "@/components/settings/SettingsCenter";

export const Route = createFileRoute("/_protected/dashboard/settings")({
  component: CompanySettingsOverview,
  head: () => ({
    meta: [
      { title: "Company administration · LoadLink" },
      { name: "description", content: "Manage your LoadLink company profile, team access, workspace preferences, and activity history." },
      { property: "og:title", content: "Company administration · LoadLink" },
      { property: "og:description", content: "Manage your LoadLink company profile, team access, workspace preferences, and activity history." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function CompanySettingsOverview() {
  return <SettingsCenter section="overview" />;
}