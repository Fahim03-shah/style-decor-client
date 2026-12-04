import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import coverage from "../../data/coverage";

// Fix default marker icons with Vite bundling
const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const FlyTo = ({ target }) => {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo([target.lat, target.lng], 11, { duration: 1.2 });
  }, [target, map]);
  return null;
};

const CoverageMap = ({ locations = coverage, focus = null, height = "h-[420px]", zoom = 7 }) => (
  <div className={`${height} w-full overflow-hidden rounded-2xl border border-base-300 shadow-sm`}>
    <MapContainer center={[23.685, 90.3563]} zoom={zoom} scrollWheelZoom={false}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {locations.map((loc) => (
        <Marker key={loc.district} position={[loc.lat, loc.lng]} icon={defaultIcon}>
          <Popup>
            <strong>{loc.district}</strong>
            {loc.hub && <span> · Studio hub</span>}
            <br />
            <span>{loc.areas.join(", ")}</span>
          </Popup>
        </Marker>
      ))}
      {locations
        .filter((l) => l.hub)
        .map((l) => (
          <Circle
            key={`c-${l.district}`}
            center={[l.lat, l.lng]}
            radius={18000}
            pathOptions={{ color: "#9a3b24", fillColor: "#e8b04b", fillOpacity: 0.2 }}
          />
        ))}
      <FlyTo target={focus} />
    </MapContainer>
  </div>
);

export default CoverageMap;
