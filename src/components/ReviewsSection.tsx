import { MessageSquareQuote } from 'lucide-react';
import { ReviewItem } from '../data/storeData';
import { getReviewWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ReviewsSectionProps {
  reviews: ReviewItem[];
}

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  return (
    <section id="reviews" className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0891B2] mb-2.5">Customer Reviews</p>
            <h2
              className="font-display font-semibold text-[#06243D] tracking-tight leading-[1.15] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)' }}
            >
              Stories From Our Customers
            </h2>
          </div>
          <a
            href={getReviewWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg border border-[#D4E6EE] text-[#06243D] hover:bg-[#F3FAFC] hover:border-[#0891B2] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Share Your Review</span>
          </a>
        </div>

        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="bg-[#F7FBFC] rounded-2xl border border-[#E2EEF3] p-6 flex flex-col justify-between"
              >
                <div>
                  <MessageSquareQuote className="w-5 h-5 text-[#C8A24D] mb-4" />
                  <p className="text-sm sm:text-[15px] text-[#2F4B60] leading-relaxed">
                    “{review.comment}”
                  </p>
                  {review.photoUrl && (
                    <div className="mt-4 aspect-[16/10] rounded-xl overflow-hidden bg-[#06243D]">
                      <img
                        src={review.photoUrl}
                        alt={`Aquarium shared by ${review.customerName}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2EEF3]">
                  <p className="text-sm font-semibold text-[#06243D]">{review.customerName}</p>
                  <p className="text-xs text-[#5A7588] mt-0.5">
                    {review.location}
                    {review.dateLabel && (
                      <>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span>{review.dateLabel}</span>
                      </>
                    )}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-[#F5FAFC] border border-[#E2EEF3] px-6 sm:px-10 py-14 text-center">
            <div className="w-12 h-12 rounded-xl bg-white border border-[#DCEBF1] text-[#C8A24D] flex items-center justify-center mx-auto mb-5">
              <MessageSquareQuote className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#06243D]">
              Verified Customer Reviews Coming Soon
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] text-[#4A6578] max-w-xl mx-auto leading-relaxed">
              We only publish real experiences shared by Sridhar Aquarium customers. Bought a tank,
              fish, or custom setup from us? Send your photos and feedback on WhatsApp and we will
              feature them here.
            </p>
            <div className="mt-7">
              <a
                href={getReviewWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-[#06243D] text-white hover:bg-[#0B3556] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send Feedback on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
