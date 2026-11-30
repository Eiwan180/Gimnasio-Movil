import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

// ITSON Náinari, coordenadas aproximadas indicadas en la práctica.
const GIMNASIO = { latitude: 27.4918, longitude: -109.9705 };

type Estado =
  | { tipo: 'buscando' }
  | { tipo: 'sin-permiso' }
  | { tipo: 'error'; mensaje: string }
  | { tipo: 'listo'; km: number };

type Punto = { latitude: number; longitude: number };

export function useDistancia(): Estado {
  const [estado, setEstado] = useState<Estado>({ tipo: 'buscando' });

  useEffect(() => {
    let vigente = true;

    async function medir() {
      // Primero pedimos autorización; nunca consultamos el GPS si se rechaza.
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        if (vigente) setEstado({ tipo: 'sin-permiso' });
        return;
      }

      const posicion = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      if (vigente) {
        setEstado({ tipo: 'listo', km: distanciaKm(posicion.coords, GIMNASIO) });
      }
    }

    void medir().catch(() => {
      if (vigente) setEstado({ tipo: 'error', mensaje: 'GPS no disponible' });
    });

    return () => {
      vigente = false;
    };
  }, []);

  return estado;
}

// Distancia en línea recta, no de recorrido en automóvil.
function distanciaKm(a: Punto, b: Punto): number {
  const rad = (grados: number) => (grados * Math.PI) / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) *
    Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}
