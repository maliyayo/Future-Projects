import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: `How ${site.name} collects, uses and protects information shared through iathleticg.com.` };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" em="Policy." lede={`How ${site.name} ("IAG", "we", "us") handles the information you share with us through iathleticg.com.`}
      sections={[
        { h: "Information we collect", body: [
          "We only collect information you choose to give us. When you use our inquiry form or email us, that may include your name, email address, phone number, organization, the type of inquiry and anything you write in your message.",
          "Like most websites, our hosting provider automatically records basic technical information when pages are requested, such as IP address, browser type, device type and the pages visited. We do not use advertising cookies or sell-side tracking tools on this site.",
        ] },
        { h: "How we use it", body: [
          "We use the information you send to respond to your inquiry, evaluate potential representation, partnership, sponsorship, appearance or media opportunities, and keep in touch about matters you contacted us about.",
          "Technical information is used to operate, secure and improve the website.",
        ] },
        { h: "How the inquiry form works", body: [
          "Our inquiry form prepares a message in your own email program addressed to IAG. Nothing is sent until you send that email yourself, and the form does not store your details on this website.",
        ] },
        { h: "Sharing", body: [
          "We do not sell or rent your personal information. We share it only when needed to act on your request (for example, with an athlete we represent, a brand partner or a professional advisor you have asked to be introduced to), with service providers who help us run our business under confidentiality obligations, or when required by law.",
        ] },
        { h: "Retention and security", body: [
          "We keep inquiry information for as long as it is needed for the purpose it was shared, or as required by law, and use reasonable safeguards to protect it. No method of transmission over the internet is completely secure.",
        ] },
        { h: "Your choices", body: [
          `You can ask us to access, correct or delete the personal information you have shared with us, or to stop contacting you, by emailing ${site.email}.`,
        ] },
        { h: "Children and student-athletes", body: [
          "This website is not directed to children under 13, and we do not knowingly collect their information. If you are a minor, please have a parent or guardian contact us on your behalf.",
        ] },
        { h: "Third-party links", body: [
          "Our site may link to other websites, such as news coverage or partner pages. Their privacy practices are their own, and we encourage you to review them.",
        ] },
        { h: "Changes to this policy", body: [
          "We may update this policy from time to time. The date at the top of this page shows when it last changed.",
        ] },
      ]} />
  );
}
