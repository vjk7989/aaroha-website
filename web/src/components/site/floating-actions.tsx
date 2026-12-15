import { BookingFab } from "@/components/site/booking-fab";
import { WhatsAppFab } from "@/components/site/whatsapp-fab";

export function FloatingActions() {
  return (
    <div className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      <BookingFab />
      <WhatsAppFab />
    </div>
  );
}
