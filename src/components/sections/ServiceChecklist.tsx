import {
  AddonIcon,
  BathroomIcon,
  CheckIcon,
  DoorIcon,
  DrainIcon,
  HomeIcon,
  KitchenIcon,
  LivingIcon,
  SaunaIcon,
  ShowerIcon,
  WindowIcon,
} from "@/components/ui/icons";
import { pricing } from "@/config/pricing";
import { checklists, type ChecklistItem, type ItemIcon, type RoomIcon } from "@/content/included";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { ServiceId } from "@/lib/pricing/types";

const roomIcons: Record<RoomIcon, typeof KitchenIcon> = {
  kitchen: KitchenIcon,
  bathroom: BathroomIcon,
  living: LivingIcon,
  other: DoorIcon,
  home: HomeIcon,
  window: WindowIcon,
};

const itemIcons: Record<ItemIcon, typeof KitchenIcon> = {
  shower: ShowerIcon,
  drain: DrainIcon,
  sauna: SaunaIcon,
};

function ItemPicture({ icon }: { icon: ItemIcon }) {
  const Picture = itemIcons[icon];
  return <Picture className="text-trust ml-2 inline size-5 align-[-0.2em]" />;
}

function addonNote(item: ChecklistItem, service: ServiceId, t: Dictionary): string | null {
  if (item.mark !== "addon") return null;
  const addon = pricing.services[service].addons.find((a) => a.id === item.addon);
  if (!addon) return null;
  return addon.kind === "fixed"
    ? t.included.addonTime.replace("{minutes}", String(addon.minutes))
    : t.included.addonPerWindow.replace("{minutes}", String(addon.minutesPerUnit));
}

/** One service's room-by-room checklist: ✓ included, ○ add-on with its time. */
export function ServiceChecklist({
  service,
  locale,
  t,
}: {
  service: ServiceId;
  locale: Locale;
  t: Dictionary;
}) {
  const list = checklists.find((l) => l.service === service);
  if (!list) return null;
  // Window cleaning has no add-ons, so its key shows only "Included".
  const hasAddons = list.rooms.some((room) => room.items.some((item) => item.mark === "addon"));
  return (
    // The note runs full width above the room lists, so the two never sit side by side at
    // different heights (Chamika, 2026-12-26).
    <div className="space-y-3">
      <div className="rounded-card bg-card ring-line flex flex-col gap-4 p-5 ring-1 md:flex-row md:items-center md:justify-between md:gap-8">
        <div>
          <p className="text-deep font-bold">{t.included.noteTitle}</p>
          <p className="text-muted mt-1 max-w-[60ch] text-base">{list.notIncluded[locale]}</p>
        </div>
        <ul className="text-muted flex shrink-0 gap-5 text-base md:flex-col md:gap-1">
          <li className="flex items-center gap-2">
            <CheckIcon className="text-included size-5" /> {t.included.legendIncluded}
          </li>
          {hasAddons && (
            <li className="flex items-center gap-2">
              <AddonIcon className="text-muted size-5" /> {t.included.legendAddon}
            </li>
          )}
        </ul>
      </div>
      <div className="space-y-3">
        {list.rooms.map((room, index) => {
          const Icon = roomIcons[room.icon];
          return (
            <details
              key={room.id}
              open={index === 0}
              className="group rounded-card bg-card ring-line ring-1"
            >
              <summary className="rounded-card text-deep flex min-h-12 cursor-pointer list-none items-center gap-3 px-5 py-3 font-bold [&::-webkit-details-marker]:hidden">
                <Icon className="text-trust size-6 shrink-0" />
                <span className="flex-1">{room.title[locale]}</span>
                <span
                  aria-hidden="true"
                  className="text-muted text-2xl leading-none font-normal group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="text-muted hidden text-2xl leading-none font-normal group-open:inline"
                >
                  −
                </span>
              </summary>
              <ul className="space-y-2 px-5 pt-1 pb-5">
                {room.items.map((item) => {
                  const note = addonNote(item, list.service, t);
                  return (
                    <li key={item.text.en} className="flex gap-3 text-base">
                      {item.mark === "included" ? (
                        <CheckIcon className="text-included mt-0.5 size-5 shrink-0" />
                      ) : (
                        <AddonIcon className="text-muted mt-0.5 size-5 shrink-0" />
                      )}
                      <span className="sr-only">
                        {item.mark === "included"
                          ? t.included.legendIncluded
                          : t.included.legendAddon}
                        :
                      </span>
                      <span className={item.mark === "addon" ? "text-muted" : "text-ink"}>
                        {item.text[locale]}
                        {item.icon && <ItemPicture icon={item.icon} />}
                        {note && <span className="ml-2 text-sm">({note})</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </details>
          );
        })}
      </div>
    </div>
  );
}
