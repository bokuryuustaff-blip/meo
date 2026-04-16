// Google Places API (New) ラッパー

import type { PlaceSuggestion, PlaceDetails } from "./types";

const API_KEY = process.env.GOOGLE_PLACES_API_KEY || "";

// Text Search: 店舗サジェスト検索
export async function searchPlaces(query: string): Promise<PlaceSuggestion[]> {
  const res = await fetch(
    "https://places.googleapis.com/v1/places:searchText",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": API_KEY,
        "X-Goog-FieldMask":
          "places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount",
      },
      body: JSON.stringify({
        textQuery: query,
        languageCode: "ja",
        regionCode: "JP",
        maxResultCount: 5,
      }),
    }
  );

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Places API Text Search failed: ${res.status} ${errorText}`);
  }

  const data = await res.json();

  if (!data.places) return [];

  return data.places.map(
    (place: {
      id: string;
      displayName?: { text: string };
      formattedAddress?: string;
      rating?: number;
      userRatingCount?: number;
    }) => ({
      placeId: place.id,
      name: place.displayName?.text || "",
      address: place.formattedAddress || "",
      rating: place.rating,
      reviewCount: place.userRatingCount,
    })
  );
}

// Place Details: 診断用の詳細情報取得
const DETAILS_FIELD_MASK = [
  "displayName",
  "formattedAddress",
  "primaryType",
  "types",
  "regularOpeningHours",
  "internationalPhoneNumber",
  "websiteUri",
  "editorialSummary",
  "rating",
  "userRatingCount",
  "photos",
  "googleMapsUri",
  "businessStatus",
].join(",");

export async function getPlaceDetails(placeId: string): Promise<PlaceDetails> {
  const res = await fetch(
    `https://places.googleapis.com/v1/places/${placeId}`,
    {
      headers: {
        "X-Goog-Api-Key": API_KEY,
        "X-Goog-FieldMask": DETAILS_FIELD_MASK,
      },
    }
  );

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(
      `Places API Details failed: ${res.status} ${errorText}`
    );
  }

  const data = await res.json();

  return {
    displayName: data.displayName?.text || "",
    formattedAddress: data.formattedAddress || "",
    primaryType: data.primaryType,
    types: data.types || [],
    regularOpeningHours: data.regularOpeningHours,
    internationalPhoneNumber: data.internationalPhoneNumber,
    websiteUri: data.websiteUri,
    editorialSummary: data.editorialSummary?.text,
    rating: data.rating,
    userRatingCount: data.userRatingCount,
    photos: data.photos || [],
    googleMapsUri: data.googleMapsUri || "",
    businessStatus: data.businessStatus,
  };
}
