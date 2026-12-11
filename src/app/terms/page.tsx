import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply when you use the EduEncrafters website, programs, partnerships and assessment platform.",
};

// NOTE: original draft written for EduEncrafters. Have it reviewed by legal counsel before going live,
// especially the refund terms, liability cap and jurisdiction.
export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      meta="Effective Date: October 1, 2026 · Last Updated: December 2026"
      intro="These terms explain what you can expect from us and what we expect from you when you use EduEncrafters. Please read them carefully; by using our website or Services you agree to them."
      sections={[
        {
          title: "About These Terms",
          body: [
            `These Terms & Conditions ("Terms") are an agreement between you and Cloud Education Learning Pvt. Ltd., which operates the EduEncrafters brand ("EduEncrafters", "we", "us"), with its office at ${site.address}.`,
            "They apply to our website, online and classroom programs, learner portal, Centers of Excellence, campus and corporate training, and our assessment and proctoring platform (together, the \"Services\"). Our Privacy Policy forms part of these Terms.",
          ],
        },
        {
          title: "Eligibility & Your Account",
          body: "To use the Services you must be at least 18 years old, or have the consent of a parent or guardian, or be enrolled through an institution that has obtained it. When you create an account you agree to:",
          bullets: [
            "Give accurate and complete information and keep it up to date.",
            "Keep your login details confidential and not share your account with anyone.",
            "Tell us promptly at " + site.email + " if you believe your account has been misused.",
          ],
          after: ["You are responsible for activity on your account. We may suspend accounts that appear compromised or are used in breach of these Terms."],
        },
        {
          title: "Institutional & Corporate Engagements",
          body: "Centers of Excellence, campus training and placement programs, corporate training and bulk assessments are governed by the MoU, proposal or agreement signed with the institution or company. If that agreement conflicts with these Terms, the agreement prevails for that engagement. Learners in such programs must still follow the conduct, integrity and intellectual-property rules below.",
        },
        {
          title: "Enrolment, Fees & Payments",
          bullets: [
            "Program fees are shown on the program page or in your offer and are payable in Indian Rupees. Applicable taxes, such as GST, are charged as stated on the invoice.",
            "A seat is confirmed only after the fee, or the first instalment where instalments are offered, has been received.",
            "Payments are processed by third-party payment gateways; we do not store your full card or banking details.",
            "We may change fees for future batches. A change never affects a fee you have already paid.",
            "If a program is listed at an obviously wrong price because of an error, we may cancel the enrolment and refund the amount paid in full.",
          ],
          body: "When you enrol in a program:",
        },
        {
          title: "Cancellations & Refunds",
          body: [
            "Refund eligibility and timelines are those set out in the refund terms shared with you at the time of enrolment or in your engagement agreement.",
            "If we cancel or postpone a batch, you may move to the next available batch or receive a full refund of the fees paid for it. Approved refunds are made to the original payment method.",
          ],
        },
        {
          title: "Course Access, Schedules & Recordings",
          bullets: [
            "Access to live sessions, recordings, labs and course material is personal to you and lasts for the access period of your program.",
            "We may adjust schedules, instructors or the order of modules to keep the program effective. We will give you reasonable notice of significant changes.",
            "Session recordings are for your own learning. You may not download, record, share or publish them, or live sessions, without our written permission.",
            "Cloud labs and sandboxes are provided for coursework only. Using them for unrelated workloads, crypto mining, attacks on other systems or any unlawful activity is not allowed and may lead to immediate suspension.",
          ],
          body: "While you are enrolled:",
        },
        {
          title: "Certificates & Credentials",
          body: "Certificates and digital badges are issued when you meet the completion and assessment criteria of your program. They can be verified by employers. We may withhold or revoke a certificate if it was obtained through malpractice, misrepresentation or a serious breach of these Terms.",
        },
        {
          title: "Placement & Career Support",
          body: "Where a program includes career support, such as mock interviews, résumé reviews, referrals or placement drives, it is assistance, not a guarantee of employment, a particular role or a salary. Hiring decisions are made solely by employers, and outcomes depend on your performance, effort and market conditions. Any outcome figures we publish describe past results and do not promise future ones.",
        },
        {
          title: "Academic Integrity & Code of Conduct",
          body: "We want every classroom, lab and community space to be respectful and fair. You agree not to:",
          bullets: [
            "Submit work that is not your own, help others cheat, or use unauthorised help during assessments.",
            "Harass, abuse, discriminate against or threaten instructors, staff or other learners.",
            "Share course material, assessment questions or account access with others.",
            "Upload malware, attempt to break into our systems, or interfere with the Services in any way.",
            "Use the Services for any unlawful purpose or in breach of anyone's rights.",
          ],
          after: ["Breaches may lead to a warning, disqualification from an assessment, removal from a program without refund, or account termination, depending on how serious they are."],
        },
        {
          title: "Assessments & Proctoring",
          body: "Some assessments are proctored using webcam, screen and browser monitoring. By starting a proctored assessment you consent to this monitoring, as described in our Privacy Policy. Flags are reviewed by a person, and results may be withheld or cancelled where malpractice is confirmed.",
        },
        {
          title: "Intellectual Property",
          body: [
            "All courseware, videos, labs, assessments, question banks, software, logos and website content belong to Cloud Education Learning Pvt. Ltd. or its licensors. We give you a limited, personal, non-transferable licence to use them for your own learning during your access period. You may not copy, resell, reproduce or redistribute them without our written permission.",
            "Projects and code you create remain yours. You allow us to use them to evaluate your work and, only with your permission, to showcase them.",
          ],
        },
        {
          title: "Technology Partnership Disclaimer",
          body: "Our curricula are aligned to industry technologies and certification blueprints. This does not imply endorsement by, or an official partnership with, any technology vendor unless we say so explicitly. All trademarks belong to their respective owners.",
        },
        {
          title: "Third-Party Tools & Links",
          body: "The Services may use or link to third-party tools, platforms and websites, such as video conferencing, code repositories or cloud providers. Those services are governed by their own terms, and we are not responsible for their content, availability or practices.",
        },
        {
          title: "Website Content & Service Availability",
          body: "We work hard to keep information on our website accurate and current, but it is provided for general information and may change without notice. We aim to keep the Services available, but we do not guarantee uninterrupted or error-free operation, and we may modify or discontinue features with reasonable notice where they affect a program you have paid for.",
        },
        {
          title: "Limitation of Liability",
          body: [
            "To the extent permitted by law, the Services are provided on an \"as is\" and \"as available\" basis, and EduEncrafters is not liable for indirect, incidental or consequential losses, such as loss of opportunity, income or data.",
            "Our total liability for any claim relating to a program is limited to the fees you paid for that program. Nothing in these Terms limits liability that cannot be limited under Indian law.",
          ],
        },
        {
          title: "Indemnity",
          body: "You agree to compensate EduEncrafters for losses or claims made by third parties that arise from your breach of these Terms, your misuse of the Services or your violation of any law or someone else's rights.",
        },
        {
          title: "Suspension & Termination",
          body: "You may stop using the Services at any time. We may suspend or end your access if you seriously or repeatedly breach these Terms, if required by law, or to protect other users. Sections that by their nature should continue, such as intellectual property, liability and governing law, survive termination.",
        },
        {
          title: "Governing Law & Disputes",
          body: "These Terms are governed by the laws of India. We encourage you to contact us first so that we can try to resolve any concern informally. Disputes that cannot be resolved this way are subject to the exclusive jurisdiction of the courts at New Delhi.",
        },
        {
          title: "General",
          body: "If any part of these Terms is found unenforceable, the rest remains in effect. Our not enforcing a right is not a waiver of it. These Terms, together with our Privacy Policy and any engagement agreement, are the entire agreement between you and us about the Services.",
        },
        {
          title: "Changes to These Terms",
          body: "We may update these Terms from time to time. The updated version will be posted on this page with a new \"Last Updated\" date, and significant changes will be communicated by email or through the learner portal. Continuing to use the Services after an update means you accept the revised Terms.",
        },
        {
          title: "Contact & Grievances",
          body: [
            "Questions or complaints about these Terms or the Services can be sent to our Grievance Officer:",
            `Grievance Officer, EduEncrafters (Cloud Education Learning Pvt. Ltd.) · ${site.address} · Email: ${site.email} · Phone: ${site.phone} · ${site.hours}`,
            "We acknowledge complaints within 7 business days and aim to resolve them within 30 days.",
          ],
        },
      ]}
    />
  );
}
