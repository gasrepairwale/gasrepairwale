import { INSPECTION_FEE, LABOUR_CAP, WARRANTY_MONTHS } from "@/data/catalog"
import { pageMeta } from "@/lib/seo"
import { LegalPage } from "../_components/LegalPage"

export const metadata = pageMeta("Terms of Service | Gas Repair Wale", "Terms for booking, prices, payment, cancellation and warranty when you book gas stove, hob or pipeline repair with Gas Repair Wale.", "/terms-of-service")

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" path="/terms-of-service" updated="December 2026" intro="These terms apply when you use this website or book a service with Gas Repair Wale."
      sections={[
        ["Booking", ["You can book through the website, by phone or on WhatsApp.", "A booking is confirmed when our team contacts you. Visits depend on technician availability.", "Please give a correct phone number and address."]],
        ["Prices and payment", [`The visit fee is ₹${INSPECTION_FEE}. It is adjusted in the final bill if you go ahead with the repair.`, `Labour for part changes and minor repairs is charged separately, up to ₹${LABOUR_CAP} per appliance. For work priced by quote, such as chimneys, geysers and new pipelines, labour is part of the written quote.`, "The technician confirms the final price before starting. Work begins only after you agree.", "Payment is due when the work is complete. We accept cash, UPI and digital payments."]],
        ["Cancellation", ["Please cancel at least 2 hours before the visit.", "Cancelling an emergency visit may be charged.", "Repeated cancellations may limit future bookings."]],
        ["Our responsibilities", ["Send a trained technician.", "Use suitable parts and follow safety steps.", "Honour the warranty below."]],
        ["Your responsibilities", ["Give safe access to the appliance and gas connection.", "Have an adult present during the visit.", "Follow the safety advice given by the technician."]],
        ["Warranty", [`Repairs carry a ${WARRANTY_MONTHS}-month warranty for the same problem.`, `New installations carry a ${WARRANTY_MONTHS}-month warranty.`, "Parts follow the manufacturer's warranty."]],
        ["Limit of liability", ["Our liability is limited to the amount you paid for the service in question. We are not liable for indirect or consequential losses."]],
      ]} />
  )
}
