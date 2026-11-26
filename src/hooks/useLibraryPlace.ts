import { useEffect, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';

export interface PlacePhotoItem {
  url: string;
  attributionName?: string;
  attributionUri?: string;
  widthPx?: number;
  heightPx?: number;
}

export interface LibraryPlaceDetails {
  placeId: string;
  displayName: string;
  formattedAddress: string;
  location: { lat: number; lng: number };
  rating?: number;
  userRatingCount?: number;
  googleMapsURI?: string;
  weekdayDescriptions?: string[];
  isOpenNow?: boolean;
  photos: PlacePhotoItem[];
}

interface UseLibraryPlaceResult {
  place: LibraryPlaceDetails | null;
  loading: boolean;
  error: string | null;
}

const FALLBACK_COORDS = { lat: 36.7400663, lng: 3.0298059 };

export function useLibraryPlace(hasApiKey: boolean): UseLibraryPlaceResult {
  const placesLib = useMapsLibrary('places');
  const [place, setPlace] = useState<LibraryPlaceDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(hasApiKey);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!hasApiKey) {
      setLoading(false);
      return;
    }
    if (!placesLib) return;

    let cancelled = false;

    async function fetchPlace() {
      setLoading(true);
      setError(null);
      try {
        const { places } = await placesLib!.Place.searchByText({
          textQuery: "Librairie L'Arbre à Dires Sidi yahia",
          locationBias: {
            center: FALLBACK_COORDS,
            radius: 500,
          },
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'photos',
            'rating',
            'userRatingCount',
            'regularOpeningHours',
            'googleMapsURI',
          ],
          maxResultCount: 1,
        });

        if (cancelled) return;

        const match = places?.[0];
        if (!match) {
          setPlace(null);
          setLoading(false);
          return;
        }

        interface PlacePhotoLike {
          getURI: (options?: { maxWidth?: number; maxHeight?: number }) => string;
          authorAttributions?: Array<{ displayName?: string | null; uri?: string | null }>;
          widthPx?: number | null;
          heightPx?: number | null;
        }

        const photoItems: PlacePhotoItem[] = ((match.photos ?? []) as unknown as PlacePhotoLike[])
          .slice(0, 8)
          .map((photo: PlacePhotoLike) => {
            const firstAttr = photo.authorAttributions?.[0];
            return {
              url: photo.getURI({ maxWidth: 1200, maxHeight: 900 }),
              attributionName: firstAttr?.displayName ?? undefined,
              attributionUri: firstAttr?.uri ?? undefined,
              widthPx: photo.widthPx ?? undefined,
              heightPx: photo.heightPx ?? undefined,
            };
          })
          .filter((p: PlacePhotoItem) => Boolean(p.url));

        const loc = match.location;
        const lat = typeof loc?.lat === 'function' ? loc.lat() : FALLBACK_COORDS.lat;
        const lng = typeof loc?.lng === 'function' ? loc.lng() : FALLBACK_COORDS.lng;

        let isOpenNow: boolean | undefined;
        try {
          isOpenNow = await match.isOpen();
        } catch {
          isOpenNow = undefined;
        }

        if (cancelled) return;

        setPlace({
          placeId: match.id,
          displayName: match.displayName ?? "Librairie L'Arbre à Dires",
          formattedAddress:
            match.formattedAddress ?? '48 Chemin Sidi Yahia, Hydra, Alger',
          location: { lat, lng },
          rating: match.rating ?? undefined,
          userRatingCount: match.userRatingCount ?? undefined,
          googleMapsURI: match.googleMapsURI ?? undefined,
          weekdayDescriptions:
            match.regularOpeningHours?.weekdayDescriptions ?? undefined,
          isOpenNow,
          photos: photoItems,
        });
      } catch (err) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setError(msg);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchPlace();
    return () => {
      cancelled = true;
    };
  }, [placesLib, hasApiKey]);

  return { place, loading, error };
}
