import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Service", description: `Terms that apply when you use the ${site.name} website.` };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of" em="Service." lede={`These terms apply to your use of iathleticg.com, operated by ${site.name}. By using the site, you agree to them.`}
      sections={[
        { h: "Use of the site", body: [
          "You may browse this website and contact us for lawful, personal or business purposes. You agree not to misuse the site, interfere with its operation, attempt to access it without authorization, or use it to send unlawful, misleading or harmful material.",
        ] },
        { h: "Copyright and trademarks", body: [
          `© ${new Date().getFullYear()} ${site.name}. All rights reserved. The ${site.name} name, logo, running-man mark and site design are the property of ${site.name}. Text, graphics and layout may not be copied, reproduced or distributed without our written permission.`,
          "Athlete names, photographs and team marks belong to their respective owners and are used for identification and editorial purposes. Team names and logos do not imply endorsement by any team or league.",
        ] },
        { h: "No agency relationship", body: [
          "Using this website or sending an inquiry does not create an agent, attorney, advisor or other professional relationship with IAG. Any representation relationship begins only when both parties sign a written agreement, including any standard representation agreement required by the NFLPA.",
        ] },
        { h: "Information on the site", body: [
          "We work to keep the information here accurate, but it is provided for general information and may change without notice. Statistics, career details and news references come from public sources and may not be complete or current.",
        ] },
        { h: "Links to other sites", body: [
          "Links to third-party websites are provided for convenience. We are not responsible for their content, products or practices.",
        ] },
        { h: "Disclaimer of warranties", body: [
          'The site is provided "as is" and "as available", without warranties of any kind, express or implied, to the fullest extent permitted by law.',
        ] },
        { h: "Limitation of liability", body: [
          `To the fullest extent permitted by law, ${site.name} is not liable for any indirect, incidental or consequential damages arising from your use of, or inability to use, this website.`,
        ] },
        { h: "Governing law", body: [
          "These terms are governed by the laws of the State of Florida, without regard to its conflict-of-law rules. Any dispute relating to the site will be handled in the state or federal courts located in Miami-Dade County, Florida.",
        ] },
        { h: "Changes", body: [
          "We may update these terms at any time. Continued use of the site after changes are posted means you accept the updated terms.",
        ] },
      ]} />
  );
}
