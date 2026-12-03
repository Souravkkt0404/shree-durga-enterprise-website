import { useEffect, useState } from 'react'
import type { GoogleReview, GoogleReviewsResponse } from '../types/googleReview'

function parseGoogleReviews(value: unknown): GoogleReviewsResponse {
  if (typeof value !== 'object' || value === null) {
    throw new Error('Google reviews response is invalid')
  }

  const payload = value as Record<string, unknown>
  if (
    !Array.isArray(payload.reviews) ||
    (typeof payload.averageRating !== 'number' && payload.averageRating !== null) ||
    typeof payload.totalReviewCount !== 'number'
  ) {
    throw new Error('Google reviews response is invalid')
  }

  const reviews = payload.reviews.map((item): GoogleReview => {
    if (typeof item !== 'object' || item === null) {
      throw new Error('Google review data is invalid')
    }

    const review = item as Record<string, unknown>
    if (
      typeof review.id !== 'string' ||
      typeof review.reviewerName !== 'string' ||
      (review.reviewerPhotoUrl !== undefined && typeof review.reviewerPhotoUrl !== 'string') ||
      (typeof review.rating !== 'number' && review.rating !== null) ||
      typeof review.comment !== 'string' ||
      typeof review.createdAt !== 'string'
    ) {
      throw new Error('Google review data is invalid')
    }

    return {
      id: review.id,
      reviewerName: review.reviewerName,
      ...(typeof review.reviewerPhotoUrl === 'string'
        ? { reviewerPhotoUrl: review.reviewerPhotoUrl }
        : {}),
      rating: review.rating,
      comment: review.comment,
      createdAt: review.createdAt,
      ...(typeof review.displayDate === 'string'
        ? { displayDate: review.displayDate }
        : {}),
    }
  })

  return {
    reviews,
    averageRating: payload.averageRating,
    totalReviewCount: payload.totalReviewCount,
  }
}

export function useGoogleReviews() {
  const [googleReviews, setGoogleReviews] = useState<GoogleReviewsResponse | null>(null)
  const [reviewsError, setReviewsError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/reviews', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Google reviews request failed with status ${response.status}`)
        }
        return parseGoogleReviews(await response.json())
      })
      .then(setGoogleReviews)
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        console.error('Unable to load Google reviews', error)
        setReviewsError(true)
      })

    return () => controller.abort()
  }, [])

  return { googleReviews, reviewsError }
}
