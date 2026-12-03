import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import type { GoogleReviewsResponse } from '../types/googleReview'
import { containerClasses, eyebrowClasses, sectionPaddingClasses } from '../styles'

type GoogleReviewsSectionProps = {
  googleReviews: GoogleReviewsResponse | null
  reviewsError: boolean
}

export default function GoogleReviewsSection({
  googleReviews,
  reviewsError,
}: GoogleReviewsSectionProps) {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0)
  const reviewCount = googleReviews?.reviews.length ?? 0
  const activeReview = googleReviews?.reviews[activeReviewIndex]

  return (
    <section className={`${sectionPaddingClasses} bg-[#f5f8f5]`} id="reviews">
      <div className={containerClasses}>
        <div className="mb-[27px] flex items-end justify-between gap-6 max-[700px]:items-start">
          <div>
            <div className={eyebrowClasses}>SHARED BY OUR CUSTOMERS</div>
            <h2 className="mt-3 font-manrope text-[clamp(30px,3.4vw,40px)] font-extrabold leading-[1.2] tracking-[-1.6px] text-ink max-[700px]:text-[31px]">
              Google reviews for SD RO SERVICE
            </h2>
          </div>
          {googleReviews && (
            <div className="flex items-center gap-2 text-[#d49a4e] max-[700px]:flex-wrap max-[700px]:justify-end max-[700px]:gap-[5px]">
              <Star size={20} fill="currentColor" />
              <strong className="font-manrope text-lg font-bold text-ink">
                {googleReviews.averageRating?.toFixed(1) ?? '—'}
              </strong>
              <span className="text-xs text-[#758689] max-[700px]:w-full max-[700px]:text-right">
                {googleReviews.totalReviewCount} reviews
              </span>
            </div>
          )}
        </div>
        {reviewsError && (
          <p className="m-0 text-[13px] text-[#718184]" role="alert">
            Google reviews are temporarily unavailable. Please try again later.
          </p>
        )}
        {!reviewsError && !googleReviews && (
          <p className="m-0 text-[13px] text-[#718184]" aria-live="polite">
            Loading Google reviews…
          </p>
        )}
        {googleReviews && reviewCount === 0 && (
          <p className="m-0 text-[13px] text-[#718184]">
            No Google reviews were found for this business.
          </p>
        )}
        {activeReview && (
          <div className="max-w-[760px]" role="region" aria-label="Google reviews" aria-roledescription="carousel">
            <article
              className="min-h-[225px] rounded-[10px] border border-[#e6eeea] bg-white px-[30px] pt-7 pb-[21px] shadow-[0_12px_35px_rgba(23,63,59,0.05)] max-[700px]:min-h-0 max-[700px]:px-[19px] max-[700px]:pt-[22px] max-[700px]:pb-[17px]"
              aria-live="polite"
            >
              <div className="flex items-start justify-between gap-5">
                <div>
                  <div
                    className="flex gap-0.5 text-[#e2a353]"
                    role="img"
                    aria-label={activeReview.rating > 0 ? `${activeReview.rating} out of 5 stars` : 'No star rating'}
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={17}
                        fill={index < activeReview.rating ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                  <strong className="font-manrope text-sm font-bold text-ink">
                    {activeReview.reviewerName}
                  </strong>
                </div>
                <span className="text-[11px] font-bold text-[#738588]">Google</span>
              </div>
              <p className="my-[23px] min-h-[46px] whitespace-pre-wrap text-sm leading-[1.8] text-[#52686d] [overflow-wrap:anywhere] max-[700px]:my-[19px] max-[700px]:text-[13px]">
                {activeReview.comment || 'This reviewer left a star rating without a comment.'}
              </p>
              <div className="flex items-center justify-between gap-4 border-t border-[#edf1ef] pt-[15px] text-[10px] text-[#8a999b] max-[700px]:items-end max-[700px]:text-[9px]">
                <span>
                  {activeReview.createdAt
                    ? new Date(activeReview.createdAt).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })
                    : ''}
                </span>
                <div className="flex items-center gap-[10px] max-[700px]:gap-[7px]">
                  <span className="mr-1" aria-live="polite">
                    Review {activeReviewIndex + 1} of {reviewCount}
                  </span>
                  <button
                    type="button"
                    className="grid size-[35px] place-items-center rounded-full border border-[#dfe8e4] bg-white text-blue enabled:cursor-pointer enabled:hover:border-blue enabled:hover:bg-blue enabled:hover:text-white disabled:cursor-not-allowed disabled:text-[#aab6b5] max-[700px]:size-8"
                    aria-label="Previous review"
                    disabled={reviewCount < 2}
                    onClick={() => setActiveReviewIndex((activeReviewIndex - 1 + reviewCount) % reviewCount)}
                  >
                    <ChevronLeft size={19} />
                  </button>
                  <button
                    type="button"
                    className="grid size-[35px] place-items-center rounded-full border border-[#dfe8e4] bg-white text-blue enabled:cursor-pointer enabled:hover:border-blue enabled:hover:bg-blue enabled:hover:text-white disabled:cursor-not-allowed disabled:text-[#aab6b5] max-[700px]:size-8"
                    aria-label="Next review"
                    disabled={reviewCount < 2}
                    onClick={() => setActiveReviewIndex((activeReviewIndex + 1) % reviewCount)}
                  >
                    <ChevronRight size={19} />
                  </button>
                </div>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  )
}
