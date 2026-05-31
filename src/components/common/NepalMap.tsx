import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { MapPin } from "lucide-react";
import { renderToStaticMarkup } from "react-dom/server";

function createIcon(color: string) {
  return L.divIcon({
    html: renderToStaticMarkup(<MapPin fill={color} color={color} size={28} />),
    className: "", // IMPORTANT: removes default leaflet styles
    iconSize: [28, 28],
    iconAnchor: [14, 28],
  });
}

const dealerIcon = createIcon("red");
const serviceIcon = createIcon("green");
const experienceIcon = createIcon("blue");

function getMarkerIcon(type: string) {
  switch (type) {
    case "dealer":
      return dealerIcon;
    case "service":
      return serviceIcon;
    case "experience":
      return experienceIcon;
    default:
      return dealerIcon;
  }
}

interface Location {
  id: number;
  name: string;
  type: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
}

interface NepalMapProps {
  locations: Location[];
  onLocationSelect: (location: Location) => void;
}

export default function NepalMap({
  locations,
  onLocationSelect,
}: NepalMapProps) {
  return (
    <MapContainer
      center={[28.3949, 84.124]}
      zoom={7}
      scrollWheelZoom={false}
      className="h-full w-full z-0"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {locations.map((location) => (
        <Marker
          key={location.id}
          position={[location.lat, location.lng]}
          icon={getMarkerIcon(location.type)}
          eventHandlers={{
            click: () => onLocationSelect(location),
          }}
        >
          <Popup>
            <div>
              <strong>{location.name}</strong>
              <br />
              {location.city}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
