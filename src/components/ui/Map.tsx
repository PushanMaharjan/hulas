import { useEffect, useState } from "react";
import NepalMap from "../common/NepalMap";
import Container from "../common/Container";
import { motion } from "framer-motion";
import Button from "../common/Button";

export const locations = [
  {
    id: 1,
    name: "Hulas Experience Center",
    type: "experience",
    city: "Kathmandu",
    address: "Durbar Marg, Kathmandu",
    phone: "+977 1 444 5555",
    hours: "Mon - Sat · 10 AM - 7 PM",
    lat: 27.7172,
    lng: 85.324,
  },
  {
    id: 2,
    name: "Hulas Service Center",
    type: "service",
    city: "Pokhara",
    address: "Lakeside, Pokhara",
    phone: "+977 61 555 555",
    hours: "Mon - Fri · 9 AM - 6 PM",
    lat: 28.2096,
    lng: 83.9856,
  },
  {
    id: 3,
    name: "Hulas Dealer",
    type: "dealer",
    city: "Lalitpur",
    address: "Jawalakhel, Lalitpur",
    phone: "+977 1 555 1234",
    hours: "Mon - Sat · 10 AM - 6 PM",
    lat: 27.673,
    lng: 85.325,
  },
];

export default function MapSection() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);

  const filteredLocations = locations.filter((location) => {
    const matchesSearch =
      location.name.toLowerCase().includes(search.toLowerCase()) ||
      location.city.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "all" || location.type === activeFilter;

    return matchesSearch && matchesFilter;
  });

  useEffect(() => {
    if (
      filteredLocations.length > 0 &&
      !filteredLocations.some((location) => location.id === selectedLocation.id)
    ) {
      setSelectedLocation(filteredLocations[0]);
    }
  }, [filteredLocations, selectedLocation.id]);

  return (
    <section className="py-12 sm:py-24 md:py-32 bg-surface">
      <Container>
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          <motion.p
            className="text-sm font-medium tracking-widest text-primary uppercase"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Find Us
          </motion.p>

          <motion.h2
            className="mt-3 text-3xl md:text-5xl font-semibold text-primarytext"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.2,
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            Explore Our Network Across Nepal
          </motion.h2>
          <motion.p
            className="mt-4 max-w-2xl mx-auto text-tertiarytext"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            Locate authorized dealers, service centers, and experience stores
            near you through our nationwide network.
          </motion.p>
        </motion.div>
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="w-full lg:max-w-md">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search city or district..."
                className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                ["all", "All Locations"],
                ["dealer", "Dealers"],
                ["service", "Service Centers"],
                ["experience", "Experience Stores"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  onClick={() => setActiveFilter(value)}
                  className={
                    activeFilter === value
                      ? "rounded-full bg-primary px-5 py-2 text-sm text-white  cursor-pointer"
                      : "rounded-full border border-border px-5 py-2 text-sm text-tertiarytext hover:border-primary hover:text-primary  cursor-pointer"
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">
              <div className="relative h-[550px] rounded-3xl border border-border overflow-hidden">
                <div className="absolute top-5 right-5 z-[1000] rounded-xl border border-border bg-surface px-4 py-2 shadow-sm">
                  <p className="text-sm font-medium text-primarytext">
                    {filteredLocations.length} Locations Found
                  </p>
                </div>

                <NepalMap
                  locations={filteredLocations}
                  onLocationSelect={setSelectedLocation}
                />
              </div>

              <div className="mt-6 rounded-3xl border border-border bg-background p-4">
                <h4 className="mb-4 font-medium text-primarytext">
                  Available Locations
                </h4>

                <div className="grid md:grid-cols-2 gap-3">
                  {filteredLocations.map((location) => (
                    <button
                      key={location.id}
                      onClick={() => setSelectedLocation(location)}
                      className={`cursor-pointer rounded-xl border p-4 text-left transition ${
                        selectedLocation.id === location.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary"
                      }`}
                    >
                      <div className="font-medium text-primarytext">
                        {location.name}
                      </div>

                      <div className="text-sm text-tertiarytext">
                        {location.city}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="rounded-3xl border border-border bg-background p-6 sticky top-6">
                <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {selectedLocation.type === "dealer"
                    ? "Dealer"
                    : selectedLocation.type === "service"
                      ? "Service Center"
                      : "Experience Store"}
                </span>

                <h3 className="mt-4 text-xl font-semibold text-primarytext">
                  {selectedLocation.name}
                </h3>

                <p className="mt-2 text-sm text-tertiarytext">
                  {selectedLocation.address}
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <p className="text-sm font-medium text-primarytext">
                      Hours
                    </p>
                    <p className="text-sm text-tertiarytext">
                      {selectedLocation.hours}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-primarytext">
                      Contact
                    </p>
                    <p className="text-sm text-tertiarytext">
                      {selectedLocation.phone}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-primarytext">City</p>
                    <p className="text-sm text-tertiarytext">
                      {selectedLocation.city}
                    </p>
                  </div>
                </div>

                <Button className="mt-6 w-full">Get Directions</Button>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
