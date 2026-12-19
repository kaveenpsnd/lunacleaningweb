import { Section } from "@/components/ui/Section";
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
import { IncludedTabs } from "./IncludedTabs";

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

export function Included({ locale, t }: { locale: Locale; t: Dictionary }) {
  const tabs = checklists.map((list) => ({
    id: `included-${list.service}`,
    label: t.services.items[list.service].title,
    panel: (
      <div className="grid gap-6 md:grid-cols-[1fr_1.6fr]">
        <div className="rounded-card bg-card ring-line self-start p-5 ring-1">
          <p className="text-deep font-bold">{t.included.noteTitle}</p>
          <p className="text-muted mt-1 text-base">{list.notIncluded[locale]}</p>
          <ul className="text-muted mt-4 space-y-1 text-base">
            <li className="flex items-center gap-2">
              <CheckIcon className="text-included size-5" /> {t.included.legendIncluded}
            </li>
            <li className="flex items-center gap-2">
              <AddonIcon className="text-muted size-5" /> {t.included.legendAddon}
            </li>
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
                          {note && <span className="ml-2 text-sm whitespace-nowrap">({note})</span>}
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
    ),
  }));

  return (
    <Section
      id="included"
      eyebrow={t.included.eyebrow}
      title={t.included.title}
      lead={t.included.lead}
    >
      <IncludedTabs tabs={tabs} label={t.included.tabsLabel} />
    </Section>
  );
}
