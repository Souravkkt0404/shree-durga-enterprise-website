import type { IncomingMessage, ServerResponse } from 'node:http'

const ratingValues = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
} as const

type Review = {
  id: string
  reviewerName: string
  reviewerPhotoUrl?: string
  rating: number
  comment: string
  createdAt: string
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function sendJson(
  response: ServerResponse,
  statusCode: number,
  body: Record<string, unknown>,
) {
  response.statusCode = statusCode
  response.setHeader('Content-Type', 'application/json; charset=utf-8')
  response.setHeader(
    'Cache-Control',
    statusCode === 200 ? 's-maxage=300, stale-while-revalidate=600' : 'no-store',
  )
  response.end(JSON.stringify(body))
}

async function getAccessToken(clientId: string, clientSecret: string, refreshToken: string) {
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  })

  if (!response.ok) {
    throw new Error(`Google OAuth token request failed with status ${response.status}`)
  }

  const payload: unknown = await response.json()
  if (!isRecord(payload) || typeof payload.access_token !== 'string') {
    throw new Error('Google OAuth token response did not contain an access token')
  }

  return payload.access_token
}

function mapRating(value: unknown): number {
  switch (value) {
    case 'ONE':
      return ratingValues.ONE
    case 'TWO':
      return ratingValues.TWO
    case 'THREE':
      return ratingValues.THREE
    case 'FOUR':
      return ratingValues.FOUR
    case 'FIVE':
      return ratingValues.FIVE
    default:
      return 0
  }
}

async function getAllReviews(accessToken: string, accountId: string, locationId: string) {
  const reviews: Review[] = []
  const visitedPageTokens = new Set<string>()
  let pageToken: string | undefined
  let averageRating: number | null = null
  let totalReviewCount = 0

  do {
    const query = new URLSearchParams({ pageSize: '50', orderBy: 'updateTime desc' })
    if (pageToken) query.set('pageToken', pageToken)
    const url =
      `https://mybusiness.googleapis.com/v4/accounts/${encodeURIComponent(accountId)}` +
      `/locations/${encodeURIComponent(locationId)}/reviews?${query.toString()}`
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })

    if (!response.ok) {
      throw new Error(`Google reviews request failed with status ${response.status}`)
    }

    const payload: unknown = await response.json()
    if (!isRecord(payload)) {
      throw new Error('Google reviews response was not valid JSON data')
    }

    if (reviews.length === 0) {
      averageRating = typeof payload.averageRating === 'number' ? payload.averageRating : null
      totalReviewCount =
        typeof payload.totalReviewCount === 'number' ? payload.totalReviewCount : 0
    }

    if (Array.isArray(payload.reviews)) {
      for (const item of payload.reviews) {
        if (!isRecord(item)) continue
        const reviewer = isRecord(item.reviewer) ? item.reviewer : {}
        const displayName =
          reviewer.isAnonymous === true
            ? ''
            : typeof reviewer.displayName === 'string'
              ? reviewer.displayName.trim()
              : ''

        reviews.push({
          id:
            typeof item.reviewId === 'string'
              ? item.reviewId
              : `review-${reviews.length + 1}`,
          reviewerName: displayName || 'Google reviewer',
          ...(typeof reviewer.profilePhotoUrl === 'string'
            ? { reviewerPhotoUrl: reviewer.profilePhotoUrl }
            : {}),
          rating: mapRating(item.starRating),
          comment: typeof item.comment === 'string' ? item.comment : '',
          createdAt: typeof item.createTime === 'string' ? item.createTime : '',
        })
      }
    }

    const nextPageToken =
      typeof payload.nextPageToken === 'string' ? payload.nextPageToken : undefined
    if (nextPageToken && visitedPageTokens.has(nextPageToken)) {
      throw new Error('Google reviews API returned a repeated page token')
    }
    if (nextPageToken) visitedPageTokens.add(nextPageToken)
    pageToken = nextPageToken
  } while (pageToken)

  return { reviews, averageRating, totalReviewCount }
}

export default async function handler(
  request: IncomingMessage,
  response: ServerResponse,
) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET')
    sendJson(response, 405, { error: 'Method not allowed' })
    return
  }

  const environment = {
    accountId: process.env.GOOGLE_BUSINESS_ACCOUNT_ID,
    clientId: process.env.GOOGLE_OAUTH_CLIENT_ID,
    clientSecret: process.env.GOOGLE_OAUTH_CLIENT_SECRET,
    locationId: process.env.GOOGLE_BUSINESS_LOCATION_ID,
    refreshToken: process.env.GOOGLE_OAUTH_REFRESH_TOKEN,
  }
  if (Object.values(environment).some((value) => !value)) {
    sendJson(response, 503, { error: 'Google reviews are not configured' })
    return
  }

  try {
    const accessToken = await getAccessToken(
      environment.clientId!,
      environment.clientSecret!,
      environment.refreshToken!,
    )
    const result = await getAllReviews(
      accessToken,
      environment.accountId!,
      environment.locationId!,
    )
    sendJson(response, 200, result)
  } catch (error) {
    console.error('Unable to load Google Business Profile reviews', error)
    sendJson(response, 502, { error: 'Google reviews are temporarily unavailable' })
  }
}
