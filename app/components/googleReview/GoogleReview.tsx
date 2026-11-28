import { FaGoogle } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import { IoArrowForward } from "react-icons/io5";
import Link from "next/link";

const GoogleReview = () => {
  const rating = 4.9;
  const reviewCount = 30;

  return (
    <section className="bg-[#211E1A] px-5 py-20 text-[#F2E8D5]">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden border border-[#D6B477]/20 bg-[#171513] px-6 py-12 md:px-12 md:py-16">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-[#D6B477]/10" />
          <div className="pointer-events-none absolute -right-10 -top-20 h-60 w-60 rounded-full border border-[#D6B477]/10" />

          <div className="relative flex flex-col items-center justify-between gap-10 text-center md:flex-row md:text-left">
            <div className="max-w-xl">
              <div className="mb-5 flex items-center justify-center gap-3 md:justify-start">
                <FaGoogle className="text-2xl text-white" />
                <span className="text-sm tracking-[0.25em] text-[#D6B477]">
                  GOOGLE REVIEWS
                </span>
              </div>

              <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
                თქვენი აზრი ჩვენთვის
                <span className="text-[#D6B477]"> მნიშვნელოვანია.</span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-white/50 md:text-base">
                თქვენი შეფასება გვეხმარება გავხდეთ უკეთესები და სხვა სტუმრებსაც
                გავუზიაროთ The Grill House-ის გამოცდილება.
              </p>
            </div>

            <div className="flex w-full max-w-xs flex-col items-center border-t border-[#D6B477]/20 pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
              <span className="text-6xl font-semibold">
                {rating.toFixed(1)}
              </span>

              <div className="mt-3 flex gap-1 text-[#D6B477]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <FaStar key={index} className="text-xl" />
                ))}
              </div>

              <p className="mt-3 text-sm text-white/50">
                {reviewCount}+ შეფასება Google-ზე
              </p>

              <Link
                href="https://www.google.com/maps/place/The+grill+hause+Batumi/@41.6333111,41.603589,1475m/data=!3m1!1e3!4m12!1m2!2m1!1sRestaurants!3m8!1s0x406785c123530f95:0x5fc9ce97400a5abd!8m2!3d41.6331856!4d41.6132816!9m1!1b1!15sCgtSZXN0YXVyYW50c1oNIgtyZXN0YXVyYW50c5IBE2JhcmJlY3VlX3Jlc3RhdXJhbnSaAURDaTlEUVVsUlFVTnZaRU5vZEhsalJqbHZUMnc1VWxReVNtdGFha1pFV1dwc1RGZFhXbXBhTVdoelRXNXdNV0pHUlJBQuABAPoBBAgAEDM!16s%2Fg%2F11zyyzzgvp?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex items-center gap-3 bg-[#D6B477] px-7 py-4 text-sm font-semibold text-[#171513] transition-all duration-300 hover:bg-[#F2E8D5]"
              >
                დატოვეთ შეფასება
                <IoArrowForward className="text-lg" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleReview;
