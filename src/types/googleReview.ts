export type GoogleReview = {
  id: string
  reviewerName: string
  reviewerPhotoUrl?: string
  rating: number | null
  comment: string
  createdAt: string
  displayDate?: string
}

export type GoogleReviewsResponse = {
  reviews: GoogleReview[]
  averageRating: number | null
  totalReviewCount: number
}
