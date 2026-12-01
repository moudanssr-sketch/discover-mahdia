import { Crosshair, Radar } from "lucide-react";
import type { ClaimLocation, PublicObject } from "../../shared/types";

const earthRadiusMeters = 6371000;
const radians = (value: number) => (value * Math.PI) / 180;

export const targetDistance = (from: ClaimLocation, target: Pick<PublicObject, "latitude" | "longitude">) => {
  const deltaLatitude = radians(target.latitude - from.latitude);
  const deltaLongitude = radians(target.longitude - from.longitude);
  const originLatitude = radians(from.latitude);
  const targetLatitude = radians(target.latitude);
  const haversine =
    Math.sin(deltaLatitude / 2) ** 2 +
    Math.cos(originLatitude) * Math.cos(targetLatitude) * Math.sin(deltaLongitude / 2) ** 2;
  return earthRadiusMeters * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
};

const targetBearing = (from: ClaimLocation, target: Pick<PublicObject, "latitude" | "longitude">) => {
  const longitudeDifference = radians(target.longitude - from.longitude);
  const originLatitude = radians(from.latitude);
  const targetLatitude = radians(target.latitude);
  const heading = Math.atan2(
    Math.sin(longitudeDifference) * Math.cos(targetLatitude),
    Math.cos(originLatitude) * Math.sin(targetLatitude) - Math.sin(originLatitude) * Math.cos(targetLatitude) * Math.cos(longitudeDifference)
  );
  return (heading * 180) / Math.PI;
};

export function AerospaceRadar({
  objects,
  location,
  selectedObjectId,
  onSelect
}: {
  objects: PublicObject[];
  location: ClaimLocation | null;
  selectedObjectId?: string;
  onSelect: (object: PublicObject) => void;
}) {
  const targets = objects.filter((object) => object.status !== "found");
  const maxDistance = Math.max(75, ...targets.map((target) => (location ? targetDistance(location, target) : 75)));

  return (
    <section className="hud-panel p-4" aria-label="Artifact radar">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="hud-label">Artifact radar</p>
          <p className="mt-1 text-sm text-ivory/65">{location ? `${targets.length} signals tracked` : "Awaiting GPS lock"}</p>
        </div>
        <Radar className="h-5 w-5 text-cyan" />
      </div>
      <div className="radar-screen relative mx-auto mt-4 aspect-square w-full max-w-[18rem] overflow-hidden rounded-full border border-cyan/30">
        <span className="radar-sweep" aria-hidden="true" />
        <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_16px_#fff]" />
        {location &&
          targets.map((target) => {
            const distance = targetDistance(location, target);
            const radius = Math.min(44, 6 + (distance / maxDistance) * 38);
            const angle = targetBearing(location, target);
            const isSelected = target.id === selectedObjectId;
            const isClaimable = distance <= target.claimRadiusMeters;
            const stateClass = isClaimable ? "bg-cyan" : target.status === "available" ? "bg-blue-400" : "bg-white/60";
            return (
              <button
                key={target.id}
                type="button"
                className={`radar-target absolute z-10 grid h-5 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ${stateClass} ${isSelected ? "ring-2 ring-white ring-offset-2 ring-offset-[#06152b]" : ""}`}
                style={{ left: `${50 + Math.sin(radians(angle)) * radius}%`, top: `${50 - Math.cos(radians(angle)) * radius}%` }}
                onClick={() => onSelect(target)}
                aria-label={`Select ${target.name}, ${Math.round(distance)} meters away`}
                title={`${target.name} · ${Math.round(distance)}m`}
              >
                <Crosshair className="h-3 w-3 text-[#06152b]" />
              </button>
            );
          })}
      </div>
      {selectedObjectId && location && (() => {
        const target = objects.find((object) => object.id === selectedObjectId);
        return target ? <p className="mt-3 truncate text-center text-sm font-semibold text-cyan">{target.name} · {Math.round(targetDistance(location, target))}m</p> : null;
      })()}
    </section>
  );
}
