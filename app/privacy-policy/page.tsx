import { pageMeta } from "@/lib/seo"
import { LegalPage } from "../_components/LegalPage"

export const metadata = pageMeta("Privacy Policy | Gas Repair Wale", "What information Gas Repair Wale collects when you book a repair, how it is used and how to ask for changes or deletion.", "/privacy-policy")

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" path="/privacy-policy" updated="December 2026" intro="This policy explains what we collect when you use this website or book a repair, and how we use it. By using our services you agree to it."
      sections={[
        ["What we collect", ["Your name, mobile number, city, area and any address or notes you add to a booking.", "The service, options, day and time you select.", "Pages visited, buttons tapped, search words, device type and the site you came from. This helps us see where people get stuck. We never record what you type in a form until you send it.", "Cookies and usage data through Google Analytics."]],
        ["How we use it", ["To confirm, schedule and complete your repair.", "To answer questions and handle warranty visits.", "To understand which pages are used and improve the website.", "To meet legal requirements."]],
        ["Who receives it", ["Our team receives booking details and button activity by email and Telegram.", "If you choose WhatsApp, your message is handled by WhatsApp under its own policy.", "Google Analytics receives usage data. We do not send it your name or phone number.", "We do not sell your personal information."]],
        ["How we protect it", ["This website uses an encrypted connection.", "Booking details are shared only with people who need them to do the work."]],
        ["Your choices", ["Ask for a copy of your information, or ask us to correct or delete it.", "Ask us to stop sending service updates or offers."]],
      ]} />
  )
}
