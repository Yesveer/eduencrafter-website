import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How EduEncrafters collects, uses, shares and protects personal data across its website, programs, partnerships and assessment platform.",
};

// NOTE: original draft written for EduEncrafters. Have it reviewed by legal counsel, and add the Grievance Officer's name, before going live.
export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      meta="Effective Date: October 1, 2026 · Last Updated: December 2026"
      intro="Your trust matters to us. This policy explains, in plain language, what personal data EduEncrafters collects, why we collect it, who we share it with and the choices you have."
      sections={[
        {
          title: "Who We Are & Scope",
          body: [
            `EduEncrafters is a brand of Cloud Education Learning Pvt. Ltd. ("EduEncrafters", "we", "us"), with its office at ${site.address}.`,
            "This policy applies to our website, online and classroom programs, learner portal, Centers of Excellence, campus and corporate training engagements, and our assessment and proctoring platform (together, the \"Services\"). It is written in line with the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000 and its rules.",
          ],
        },
        {
          title: "Information We Collect",
          body: "We collect only what we need to run the Services well:",
          bullets: [
            "Details you give us: name, email, phone number, city, organization, designation, batch or team size and any message you send through our enquiry, enrolment or contact forms.",
            "Account and enrolment details: login credentials, chosen program, academic or professional background you share, and billing information needed to issue invoices.",
            "Learning records: attendance, lab activity, assignment and project submissions, assessment scores, feedback and certificates issued.",
            "Proctoring data during proctored assessments only: webcam and screen snapshots or video, browser and tab events, and system checks, always with notice before the test begins.",
            "Technical data: IP address, device and browser type, pages visited, and cookie identifiers.",
            "Data shared by partners: rosters of students or employees that an institution or employer shares with us under its agreement, so that we can deliver the program they have engaged us for.",
          ],
        },
        {
          title: "How We Use Your Information",
          body: "We use personal data to:",
          bullets: [
            "Respond to enquiries, prepare proposals and process enrolments.",
            "Deliver classes, labs, mentoring, assessments and certificates, and give you access to the learner portal.",
            "Share progress and assessment reports with the institution or employer that sponsored your program.",
            "Process payments, issue invoices and meet tax and accounting obligations.",
            "Send service messages about schedules, assignments, results and account security by email, SMS, call or WhatsApp.",
            "Send updates about new programs and events, only where you have opted in. You can opt out at any time.",
            "Maintain assessment integrity, prevent fraud and misuse, and keep the Services secure.",
            "Understand how the Services are used so that we can improve our programs and website.",
          ],
        },
        {
          title: "Consent & Your Choices",
          body: [
            "We process your personal data on the basis of your consent, or where the law allows us to process it for a legitimate purpose, such as completing a service you asked for or meeting a legal obligation.",
            `You may withdraw consent at any time by writing to ${site.email}. Withdrawal does not affect processing already done, but we may no longer be able to provide some Services, such as assessments or certificates, without that data. Every marketing message includes a way to unsubscribe.`,
          ],
        },
        {
          title: "Assessment & Proctoring Data",
          body: [
            "Proctoring data is used only to verify the integrity of an assessment. Automated flags are reviewed by a person before any decision is taken on a candidate's result.",
            "Raw proctoring video is permanently deleted 30 days after the assessment. Scores and integrity summaries are kept as part of your learning record and shared with the institution or employer that arranged the assessment.",
          ],
        },
        {
          title: "Sharing & Disclosure",
          body: "We do not sell your personal data. We share it only:",
          bullets: [
            "With the institution or employer that sponsored your program or assessment, limited to your participation, progress and results.",
            "With trusted service providers who help us operate the Services (cloud hosting, email and messaging, video conferencing, lab infrastructure and payment processing), under contracts that require them to protect your data and use it only for our instructions.",
            "When required by law, court order or a government authority, or to protect the rights, safety and property of our learners, partners or EduEncrafters.",
            "As part of a merger, acquisition or transfer of business, in which case your data stays protected under this policy.",
          ],
        },
        {
          title: "Payments",
          body: "Online payments are handled by third-party payment gateways that comply with PCI-DSS standards. We do not store your full card number, CVV or banking passwords. We keep only the transaction details we need for receipts, refunds, and tax and accounting records. Your use of a payment gateway is also subject to that gateway's own terms and privacy policy.",
        },
        {
          title: "Cookies & Analytics",
          body: [
            "We use essential cookies to keep you signed in, remember preferences such as light or dark mode, and keep forms secure. We may also use analytics cookies to understand which pages are useful, in aggregated form.",
            "We do not use cookies to identify you on other websites. You can block or delete cookies in your browser settings, though some features, such as signing in, may not work without them.",
          ],
        },
        {
          title: "Data Retention",
          body: "We keep personal data only for as long as it is needed for the purpose it was collected for, or as the law requires:",
          bullets: [
            "Enquiries that do not lead to an engagement: up to 2 years from our last contact.",
            "Learner accounts and learning records: for the duration of your program and as long as needed to verify certificates you have earned.",
            "Raw proctoring video: 30 days after the assessment.",
            "Invoices and payment records: for the period required under tax and company law.",
          ],
          after: ["When data is no longer needed, we delete or anonymise it."],
        },
        {
          title: "How We Protect Your Data",
          body: "Personal data is stored on secured cloud infrastructure with encryption in transit, role-based access limited to people who need it to deliver the Services, and regular reviews of our security practices. No system is completely secure, but if a breach affecting your personal data occurs, we will notify you and the authorities as the law requires.",
        },
        {
          title: "Your Rights",
          body: "Under applicable law you have the right to:",
          bullets: [
            "Get a summary of the personal data we hold about you and how it is used.",
            "Ask us to correct, complete or update inaccurate data.",
            "Ask us to erase data that is no longer needed, subject to legal retention requirements.",
            "Withdraw consent you have given.",
            "Nominate another person to exercise these rights on your behalf in the event of death or incapacity.",
            "Raise a grievance with us, and if it is not resolved, with the Data Protection Board of India.",
          ],
          after: [`To exercise any of these rights, write to ${site.email}. We acknowledge requests within 7 business days and aim to resolve them within 30 days.`],
        },
        {
          title: "Children's Data",
          body: "Our Services are meant for learners aged 18 and above. Where a learner is under 18, for example through a school or college program, we process their data only with verifiable consent of a parent or guardian, or through the institution that has obtained it, and we do not use it for tracking, behavioural monitoring or targeted advertising.",
        },
        {
          title: "Third-Party Links & Brands",
          body: "Our website may link to other websites, which have their own privacy practices that we do not control. References to Microsoft, IBM, AWS, Google Cloud and other technology brands describe curriculum alignment only. All trademarks belong to their respective owners.",
        },
        {
          title: "Changes to This Policy",
          body: "We may update this policy as our Services or the law change. The updated version will be posted on this page with a new \"Last Updated\" date, and where the changes are significant we will notify you by email or through the learner portal.",
        },
        {
          title: "Grievance Officer & Contact",
          body: [
            "If you have a question, complaint or request about your personal data, please contact our Grievance Officer:",
            `Grievance Officer, EduEncrafters (Cloud Education Learning Pvt. Ltd.) · ${site.address} · Email: ${site.email} · Phone: ${site.phone} · ${site.hours}`,
            "We will acknowledge your complaint within 7 business days and resolve it within 30 days.",
          ],
        },
      ]}
    />
  );
}
