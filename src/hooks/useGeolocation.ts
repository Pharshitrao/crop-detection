import { useState, useCallback } from 'react';

interface GeoPosition {
  latitude: number;
  longitude: number;
  accuracy: number;
}

const KARNATAKA_BOUNDS = {
  minLat: 11.5,
  maxLat: 18.0,
  minLng: 74.0,
  maxLng: 78.5,
};

const DEFAULT_LOCATION: GeoPosition = {
  latitude: 12.9716,
  longitude: 77.5946,
  accuracy: 0,
};

export function useGeolocation() {
  const [position, setPosition] = useState<GeoPosition | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const requestPosition = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported. Using default Bengaluru location.');
      setPosition(DEFAULT_LOCATION);
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        if (
          latitude >= KARNATAKA_BOUNDS.minLat && latitude <= KARNATAKA_BOUNDS.maxLat &&
          longitude >= KARNATAKA_BOUNDS.minLng && longitude <= KARNATAKA_BOUNDS.maxLng
        ) {
          setPosition({ latitude, longitude, accuracy });
        } else {
          setError('Location outside Karnataka. Using default Bengaluru location.');
          setPosition(DEFAULT_LOCATION);
        }
        setLoading(false);
      },
      (err) => {
        setError(`${err.message}. Using default Bengaluru location.`);
        setPosition(DEFAULT_LOCATION);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  }, []);

  return { position, error, loading, requestPosition, defaultPosition: DEFAULT_LOCATION };
}
