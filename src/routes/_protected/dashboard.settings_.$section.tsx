import { createFileRoute } from "@tanstack/react-router";
import { SettingsCenter } from "@/components/settings/SettingsCenter";
import { COMPANY_SETTINGS_SECTIONS, type SettingsSectionKey } from "@/lib/company-settings";

export const Route = createFileRoute("/_protected/dashboard/settings_/$section")({
  component: CompanySettingsSection,
  head: ({ params }) => {
    const section = COMPANY_SETTINGS_SECTIONS.find((item) => item.key === params.section);
    const title = `${section?.label ?? "Company settings"} · LoadLink`;
    const description = section
      ? `${section.description} for your LoadLink company workspace.`
      : "Manage preferences for your LoadLink company workspace.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
});

function CompanySettingsSection() {
  const { section } = Route.useParams();
  const validSection = COMPANY_SETTINGS_SECTIONS.find((item) => item.key === section)?.key as SettingsSectionKey | undefined;
  return <SettingsCenter section={validSection ?? "overview"} />;
}