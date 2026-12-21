import { COMPANY } from "@/data/qodo";

const WHATSAPP_NUMBER = COMPANY.phones[0].replace(/\D/g, "");
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Qodo team, I would like to know more about Qodo for our institution."
)}`;

export function WhatsAppFloatingButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Qodo on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] hover:shadow-[0_14px_34px_rgba(37,211,102,0.48)] hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center"
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="w-7 h-7 fill-current"
      >
        <path d="M16 3C8.832 3 3 8.832 3 16c0 2.536.732 4.902 1.995 6.905L3.36 28.64l5.893-1.545A12.936 12.936 0 0 0 16 29c7.168 0 13-5.832 13-13S23.168 3 16 3zm0 23.688c-2.183 0-4.21-.663-5.895-1.797l-.422-.266-3.497.917.934-3.41-.275-.438A10.635 10.635 0 0 1 5.313 16C5.313 10.107 10.107 5.313 16 5.313S26.688 10.107 26.688 16 21.893 26.688 16 26.688z" />
        <path d="M21.845 18.74c-.32-.16-1.893-.934-2.186-1.04-.293-.107-.507-.16-.72.16-.214.32-.827 1.04-1.014 1.254-.187.214-.373.24-.693.08-.32-.16-1.351-.498-2.574-1.589-.952-.849-1.594-1.897-1.781-2.217-.187-.32-.02-.493.14-.653.144-.143.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.734-.987-2.374-.26-.624-.524-.539-.72-.549-.186-.009-.4-.011-.613-.011-.213 0-.56.08-.853.4-.294.32-1.12 1.094-1.12 2.668s1.147 3.094 1.307 3.307c.16.213 2.257 3.446 5.468 4.832.764.33 1.36.527 1.825.675.767.244 1.465.21 2.017.127.615-.092 1.893-.774 2.16-1.521.267-.747.267-1.387.187-1.52-.08-.134-.294-.214-.614-.374z" />
      </svg>
    </a>
  );
}
