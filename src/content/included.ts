// What each service includes. Wording comes from the client's own texts in
// docs/client-copy/ (English lightly edited for grammar). Bilingual in one place so the
// two languages can never drift apart.
import type { AddonId, ServiceId } from "@/lib/pricing/types";

export type Text = { fi: string; en: string };

/** Small picture next to an item, where one helps to recognise it. */
export type ItemIcon = "shower" | "drain" | "sauna";

/** ✓ included, ○ add-on (priced by time). */
export type ChecklistItem = (
  { mark: "included"; text: Text } | { mark: "addon"; addon: AddonId; text: Text }
) & { icon?: ItemIcon };

export type RoomIcon = "kitchen" | "bathroom" | "living" | "other" | "home" | "window";
export type Room = { id: string; icon: RoomIcon; title: Text; items: ChecklistItem[] };

export type ServiceChecklist = {
  service: ServiceId;
  /** Shown above the rooms, never inside a closed accordion: things that change the price. */
  notIncluded: Text;
  rooms: Room[];
};

const inc = (fi: string, en: string): ChecklistItem => ({ mark: "included", text: { fi, en } });
const add = (addon: AddonId, fi: string, en: string): ChecklistItem => ({
  mark: "addon",
  addon,
  text: { fi, en },
});

export const checklists: ServiceChecklist[] = [
  {
    service: "regular",
    notIncluded: {
      fi: "Uuni, jääkaappi, mikroaaltouuni ja sauna ovat lisäpalveluita. Ikkunanpesun voi varata erikseen.",
      en: "The oven, fridge, microwave and sauna are add-ons. Window cleaning can be booked separately.",
    },
    rooms: [
      {
        id: "living",
        icon: "living",
        title: { fi: "Olohuone ja makuuhuoneet", en: "Living room and bedrooms" },
        items: [
          inc(
            "Pölyjen pyyhkiminen pinnoilta ja huonekaluista",
            "Dusting accessible surfaces and furniture",
          ),
          inc("Mattojen ja lattioiden imurointi", "Vacuuming carpets and floors"),
          inc("Lattioiden pesu", "Mopping floors"),
          inc("Peilien puhdistus", "Cleaning mirrors"),
          inc("Roskakorien tyhjennys", "Emptying waste bins"),
        ],
      },
      {
        id: "kitchen",
        icon: "kitchen",
        title: { fi: "Keittiö", en: "Kitchen" },
        items: [
          inc("Keittiötasojen puhdistus", "Cleaning kitchen countertops"),
          inc("Kaapistojen ulkopintojen pyyhkiminen", "Wiping cupboard exteriors"),
          inc("Tiskialtaan ja hanojen puhdistus", "Cleaning the kitchen sink and taps"),
          inc(
            "Kodinkoneiden ulkopintojen pyyhkiminen",
            "Wiping the outside of household appliances",
          ),
          inc("Ruokapöydän puhdistus", "Cleaning the dining table"),
          inc("Lattian imurointi ja pesu", "Vacuuming and mopping the floor"),
          add("oven", "Uunin puhdistus", "Cleaning the oven"),
          add("fridge", "Jääkaapin puhdistus", "Cleaning the fridge"),
          add("microwave", "Mikroaaltouunin puhdistus", "Cleaning the microwave"),
        ],
      },
      {
        id: "bathroom",
        icon: "bathroom",
        title: { fi: "Kylpyhuone ja wc", en: "Bathroom and toilet" },
        items: [
          inc("WC-istuimen puhdistus", "Cleaning the toilet"),
          inc("Pesualtaan ja hanojen puhdistus", "Cleaning the sink and taps"),
          { ...inc("Suihkualueen puhdistus", "Cleaning the shower area"), icon: "shower" },
          inc("Peilien pyyhkiminen", "Wiping mirrors"),
          inc("Pintojen puhdistus", "Cleaning accessible surfaces"),
          inc("Lattian pesu", "Mopping the floor"),
          { ...add("sauna", "Saunan pesu", "Cleaning the sauna"), icon: "sauna" },
        ],
      },
      {
        id: "other",
        icon: "other",
        title: { fi: "Muut tilat", en: "Other areas" },
        items: [
          inc("Pintojen pölyjen pyyhkiminen", "Dusting accessible surfaces"),
          inc("Lattioiden imurointi ja pesu", "Vacuuming and mopping floors"),
          inc("Roskakorien tyhjennys", "Emptying rubbish bins"),
          inc("Sovittujen tilojen yleinen siistiminen", "General tidying of agreed areas"),
        ],
      },
    ],
  },
  {
    service: "moving",
    notIncluded: {
      fi: "Jääkaapin puhdistus sisältyy. Ikkunoiden pesu, uunin puhdistus ja saunan pesu ovat saatavilla erikseen. Kaappien pitää olla tyhjiä.",
      en: "Cleaning the fridge is included. Window cleaning, oven cleaning and sauna cleaning are available separately. Cupboards need to be empty.",
    },
    rooms: [
      {
        id: "home",
        icon: "home",
        title: { fi: "Koko asunto", en: "The whole home" },
        items: [
          inc("Kaikkien huoneiden siivous", "Cleaning all rooms"),
          inc(
            "Pintojen ja jalkalistojen pyyhkiminen pölystä",
            "Dusting surfaces and skirting boards",
          ),
          inc(
            "Keittiön kaappien puhdistus sisältä ja ulkoa (kun ne ovat tyhjiä)",
            "Cleaning kitchen cabinets inside and outside (when empty)",
          ),
          inc("Jääkaapin puhdistus", "Cleaning the fridge"),
          inc("Kylpyhuoneen ja wc:n siivous", "Cleaning the bathroom and toilet"),
          inc(
            "Ovien, ovenkahvojen ja valokatkaisijoiden puhdistus",
            "Cleaning doors, handles and switches",
          ),
          inc("Kaikkien lattioiden imurointi ja moppaus", "Vacuuming and mopping all floors"),
        ],
      },
      {
        id: "extras",
        icon: "other",
        title: { fi: "Saatavilla erikseen", en: "Available separately" },
        items: [
          add("windows", "Ikkunoiden pesu", "Cleaning windows"),
          add("oven", "Uunin puhdistus", "Cleaning the oven"),
          { ...add("sauna", "Saunan pesu", "Cleaning the sauna"), icon: "sauna" },
        ],
      },
    ],
  },
  {
    service: "windows",
    notIncluded: {
      fi: "Pesemme lasit ulkopuolelta siellä, missä se on mahdollista.",
      en: "We clean the outside of the glass wherever it can be reached.",
    },
    rooms: [
      {
        id: "windows",
        icon: "window",
        title: { fi: "Ikkunat", en: "Windows" },
        items: [
          inc(
            "Ikkunalasien pesu sisä- ja ulkopuolelta (missä mahdollista)",
            "Cleaning window glass inside and outside (where accessible)",
          ),
          inc("Ikkunakarmien puhdistus", "Cleaning window frames"),
          inc("Ikkunalautojen puhdistus", "Cleaning window sills"),
          inc("Ikkunoiden reunojen puhdistus", "Cleaning window edges"),
          inc("Näkyvän lian ja jälkien poistaminen", "Removing visible dirt and marks"),
        ],
      },
    ],
  },
];
