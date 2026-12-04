import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service & Engagement Agreement"
      meta="Effective Date: October 1, 2026"
      sections={[
        { title: "Agreement to Terms", body: "By using this website or enrolling in any EduEncrafters program, partnership or assessment, you agree to these terms." },
        { title: "Institutional MoUs & Centers of Excellence", body: "Institutional engagements, including Centers of Excellence, are governed by the specific MoU or agreement signed with each institution." },
        { title: "Academic Integrity & Candidate Code of Conduct", body: "Learners and candidates must complete coursework and assessments honestly. Malpractice detected during proctored assessments may lead to disqualification." },
        { title: "Intellectual Property & Courseware", body: "All courseware, assessments and platform content are the intellectual property of Cloud Education Learning Pvt. Ltd. and may not be copied or redistributed without permission." },
        { title: "Technology Partnership Disclaimer", body: "Curricula are aligned to industry technologies and certification blueprints. This does not imply endorsement by, or official partnership with, any technology vendor unless explicitly stated." },
        { title: "Governing Law & Jurisdiction", body: "These terms are governed by the laws of India, and disputes are subject to the jurisdiction of the courts in Bengaluru." },
      ]}
    />
  );
}
