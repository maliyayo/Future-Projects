import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Disclaimer", description: `Important information about the content on the ${site.name} website.` };

export default function DisclaimerPage() {
  return (
    <LegalPage title="Site" em="Disclaimer." lede="Please read this before relying on anything you find on this website."
      sections={[
        { h: "General information only", body: [
          "Content on this website is for general information about Infinity Athletic Group and its services. It is not legal, tax, financial, investment or medical advice, and should not be relied on as a substitute for advice from a qualified professional about your own situation.",
        ] },
        { h: "Legal, tax and financial matters", body: [
          "IAG is a sports management and representation agency, not a law firm, accounting firm or registered investment advisor. Where our services involve legal, tax, wealth or financial matters, we coordinate with or refer you to independent licensed professionals, who are solely responsible for the advice they give.",
        ] },
        { h: "NFLPA certification", body: [
          `${site.founder} is an NFLPA Certified Contract Advisor. Contract advisor services for NFL players are provided under the NFLPA Regulations Governing Contract Advisors. NFLPA certification is not an endorsement by the NFL Players Association of any advisor or agency.`,
        ] },
        { h: "No guarantee of results", body: [
          "Past results, career outcomes, contracts and endorsements described on this site do not guarantee or predict similar results for any other athlete. Every career depends on many factors outside any agency's control.",
        ] },
        { h: "Athletes and third parties", body: [
          "Athlete profiles, statistics and career histories are compiled from public sources. Mentions of teams, leagues, schools, brands and companies are for identification only and do not imply their sponsorship or endorsement of IAG. Brand names listed are examples of companies in the categories where IAG pursues opportunities and do not indicate a current partnership unless stated.",
        ] },
        { h: "Images", body: [
          "Photographs and videos on this site remain the property of their respective owners. Some images are illustrative and may not depict IAG clients. If you believe content on this site infringes your rights, please contact us and we will review it promptly.",
        ] },
      ]} />
  );
}
