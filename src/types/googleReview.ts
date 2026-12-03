export type GoogleReview = {
  id: string
  reviewerName: string
  rating: number
  comment: string
  createdAt: string
}

export type GoogleReviewsResponse = {
  reviews: GoogleReview[]
  averageRating: number | null
  totalReviewCount: number
}
