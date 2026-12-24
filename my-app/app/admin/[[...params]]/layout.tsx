import { getBrandingCss } from "nextly/config";

import config from "@/nextly.config";

const brandingCss = getBrandingCss(config.admin?.branding);

//sidebar is cut down to Dashboard, Forms, Media and Settings. 
// Nextly has no setting to hide the other buttons (Builders is hidden by showBuilder in nextly.config.ts), so
// they are hidden with CSS by their icon. Only icon-rail buttons are matched
// The pages still open by URL, e.g. /admin/email if you ever set up a sender for form notification emails. 
// have to rechheck after upgrading Nextly as they may add new icons or change the icon names.
const HIDDEN_RAIL_ICONS = [
  "layers", // Collections
  "calendar-clock", // Releases
  "languages", // Translations
  //"mail", // Email
  "puzzle", // Plugins
];
const hiddenNavCss =
  HIDDEN_RAIL_ICONS.map(
    (icon) => `.h-11.w-11[data-active]:has(svg.lucide-${icon})`,
  ).join(",\n") + " { display: none !important; }";


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {brandingCss && (
        <style dangerouslySetInnerHTML={{ __html: brandingCss }} />
      )}
      <style dangerouslySetInnerHTML={{ __html: hiddenNavCss }} /> 
      {children}
    </>
  );
}