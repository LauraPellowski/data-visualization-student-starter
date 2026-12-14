//TODO: improve this file: DRY
//decide on what to call train vs vehicle

import { useEffect, useState } from 'react';
import { getAllTrains } from './apiService';

export interface Train {
  id: string;
  routeId: string;
  latitude: number;
  longitude: number;
  stopName: string | null;
  bearing: number | null;
  speed: number | null;
  currentStatus: string | null;
  stopId: string | null;
}

export function useTrainData() {
  const [trains, setTrains] = useState<Train[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function loadTrains() {
      try {
        const response = await getAllTrains();
        const stopNames = new Map<string, string>();
        for (const resource of response.included ?? []) {
          const name = resource.attributes.name;
          if (resource.type === 'stop' && typeof name === 'string') {
            stopNames.set(resource.id, name);
          }
        }

        const vehicleData: Train[] = response.data.flatMap((vehicle) => {
          const { latitude, longitude } = vehicle.attributes;
          if (latitude == null || longitude == null) {
            return [];
          }
          const stopId = vehicle.relationships?.stop?.data?.id ?? null;
          return [
            {
              id: vehicle.id,
              routeId: vehicle.relationships?.route?.data?.id ?? 'Unknown',
              latitude,
              longitude,
              stopName: stopId ? (stopNames.get(stopId) ?? null) : null,
              bearing: vehicle.attributes.bearing ?? null,
              speed: vehicle.attributes.speed ?? null,
              currentStatus: vehicle.attributes.current_status ?? null,
              stopId,
            },
          ];
        });

        setTrains(vehicleData);
        setLastUpdated(new Date());
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to load MBTA vehicles'));
      } finally {
        setLoading(false);
      }
    }

    loadTrains();

    const interval = setInterval(() => {
      loadTrains();
    }, 10_000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return {
    vehicles: trains,
    lastUpdated,
    loading,
    error,
  };
}
