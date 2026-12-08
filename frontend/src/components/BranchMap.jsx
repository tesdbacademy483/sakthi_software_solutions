import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import iconRetina from "leaflet/dist/images/marker-icon-2x.png";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

// Vite needs the marker images wired up by hand.
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({ iconRetinaUrl: iconRetina, iconUrl, shadowUrl });

const redIcon = new L.DivIcon({
  className: "pin-selected",
  html: '<span class="pin-pulse"></span><span class="pin-dot"></span>',
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

// Fits the map to every branch pin, or flies to one branch when it is selected.
function Camera({ branches, selected, fitAll }) {
  const map = useMap();
  useEffect(() => {
    if (!branches.length) return;
    const points = branches.map((b) => [b.latitude, b.longitude]);
    if (selected && !fitAll) {
      map.flyTo([selected.latitude, selected.longitude], 13, { duration: 1.2 });
    } else if (points.length > 1) {
      map.flyToBounds(points, { padding: [70, 70], duration: 1.2 });
    } else {
      map.setView(points[0], 13);
    }
  }, [branches, selected, fitAll, map]);
  return null;
}

export default function BranchMap({ branches, selectedId, fitAll, onSelect }) {
  if (!branches.length) return <div className="map-empty">No branches added yet.</div>;
  const selected = branches.find((b) => b.id === selectedId);
  const center = [branches[0].latitude, branches[0].longitude];

  return (
    <MapContainer center={center} zoom={7} scrollWheelZoom={false} className="map">
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Camera branches={branches} selected={selected} fitAll={fitAll} />
      {branches.map((b) => (
        <Marker
          key={b.id}
          position={[b.latitude, b.longitude]}
          icon={b.id === selectedId && !fitAll ? redIcon : new L.Icon.Default()}
          eventHandlers={{ click: () => onSelect(b.id) }}
        >
          <Popup>
            <strong>{b.name} branch</strong>
            <br />
            {b.address}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
