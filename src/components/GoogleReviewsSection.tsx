import { useState } from 'react'
import { Star } from 'lucide-react'
import { fallbackGoogleReviews } from '../constants/googleReviewsFallback'
import type { GoogleReview, GoogleReviewsResponse } from '../types/googleReview'
import { containerClasses, sectionPaddingClasses } from '../styles'
import Carousel from './Carousel'
import SectionHeading from './SectionHeading'

type GoogleReviewsSectionProps = {
  googleReviews: GoogleReviewsResponse | null
  reviewsError: boolean
}

function ReviewerAvatar({
  name,
  photoUrl,
}: {
  name: string
  photoUrl?: string
}) {
  const [imageFailed, setImageFailed] = useState(false)
  const initial = name.trim().charAt(0).toLocaleUpperCase() || '?'

  if (photoUrl && !imageFailed) {
    return (
      <img
        className="size-10 shrink-0 rounded-full object-cover"
        src={photoUrl}
        alt=""
        referrerPolicy="no-referrer"
        draggable={false}
        onError={() => setImageFailed(true)}
      />
    )
  }

  return (
    <span
      className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e5f1ed] font-manrope text-base font-bold text-blue"
      aria-hidden="true"
    >
      {initial}
    </span>
  )
}

function GoogleMark() {
  return (
    <svg className="size-5 shrink-0" viewBox="0 0 48 48" role="img" aria-label="Google">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  )
}

function formatReviewDate(displayDate?: string, createdAt?: string) {
  if (displayDate) return displayDate
  if (!createdAt) return 'Google review'
  return new Date(createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function ReviewCard({ review }: { review: GoogleReview }) {
  const rating = review.rating ?? 0
  return (
    <article className="group flex h-full min-h-[230px] flex-col rounded-[9px] border border-solid border-[#d9e4e0] bg-[#f8fbf8] px-6 pt-[23px] pb-[21px] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(25,57,58,0.08)] max-[700px]:min-h-0 max-[700px]:p-[21px]">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-bold uppercase tracking-[1px] text-[#6f8584]">
          {formatReviewDate(review.displayDate, review.createdAt)}
        </span>
        <GoogleMark />
      </div>

      <div className="mt-[23px] mb-2 flex items-center gap-3 max-[700px]:mt-[17px]">
        <ReviewerAvatar name={review.reviewerName} photoUrl={review.reviewerPhotoUrl} />
        <div className="min-w-0">
          <h4 className="truncate font-manrope text-[17px] font-bold tracking-[-0.4px] text-ink">
            {review.reviewerName}
          </h4>
          {rating > 0 && (
            <div className="mt-1 flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={index}
                  size={12}
                  className={index < rating ? 'text-[#f5a623]' : 'text-[#d9dfdd]'}
                  fill="currentColor"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="mb-[17px] line-clamp-4 min-h-[60px] text-[11px] leading-[1.7] text-[#6d7f81] max-[700px]:mb-[14px] max-[700px]:min-h-0">
        “{review.comment || 'Rated us on Google.'}”
      </p>

      <span className="mt-auto inline-flex items-center gap-[7px] text-[10px] font-bold text-[#286f71]">
        Verified Google review
      </span>
    </article>
  )
}

export default function GoogleReviewsSection({
  googleReviews,
  reviewsError,
}: GoogleReviewsSectionProps) {
  const reviewsToDisplay = googleReviews ?? (reviewsError ? fallbackGoogleReviews : null)
  const reviews = reviewsToDisplay?.reviews ?? []

  return (
    <section className={`${sectionPaddingClasses} bg-[#f5f8f5]`} id="reviews">
      <div className={containerClasses}>
        <div className="mb-10">
          <SectionHeading
            eyebrow="Shared by our customers"
            title="Google reviews for SD RO SERVICE"
            subtitle="Real feedback from homes we’ve helped with their water purifiers, geysers and chimneys."
          />
          {googleReviews && (
            <div className="mt-4 flex items-center justify-center gap-2 text-[#f5a623]">
              <Star size={20} fill="currentColor" />
              <strong className="font-manrope text-lg font-bold text-ink">
                {googleReviews.averageRating?.toFixed(1) ?? '—'}
              </strong>
              <span className="text-sm text-muted">· {googleReviews.totalReviewCount} reviews</span>
            </div>
          )}
        </div>

        {!reviewsError && !reviewsToDisplay && (
          <p className="text-center text-sm text-muted" aria-live="polite">
            Loading Google reviews…
          </p>
        )}

        {reviewsToDisplay && reviews.length === 0 && (
          <p className="text-center text-sm text-muted">
            No Google reviews were found for this business.
          </p>
        )}

        <Carousel
          items={reviews}
          getKey={(review) => review.id}
          renderItem={(review) => <ReviewCard review={review} />}
          ariaLabel="Google customer reviews"
          itemLabel="review"
        />
      </div>
    </section>
  )
}
