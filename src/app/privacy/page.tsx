import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy & Data Protection Disclosures"
      meta="Effective Date: October 1, 2026 · Last Reviewed: October 2026"
      sections={[
        { title: "Overview & Scope", body: "This policy explains how EduEncrafters collects, uses and protects personal data across our website, programs, partnerships and assessment platform, in line with India's Digital Personal Data Protection (DPDP) framework." },
        { title: "Information We Collect", body: "We collect the details you submit through our forms (such as name, email, phone number, organization and role), program and assessment records, and basic technical data needed to operate our services." },
        { title: "How Assessment Proctoring Data is Handled", body: "Proctoring data captured during assessments is used only to verify test integrity. Raw proctoring video is purged after 30 days." },
        { title: "Third-Party Brand & Partnership Disclaimer", body: "References to Microsoft, IBM, AWS, Google Cloud and other technology brands describe curriculum alignment only. All trademarks belong to their respective owners." },
        { title: "Data Security & Storage Architecture", body: "Personal data is stored on secured infrastructure with access limited to authorized personnel who need it to deliver our services." },
        { title: "User Rights & Consent Withdrawal", body: "You may request access, correction or deletion of your data, or withdraw consent, by writing to our Data Protection Officer at privacy@eduencrafters.com. We respond within 7 business days." },
      ]}
    />
  );
}
