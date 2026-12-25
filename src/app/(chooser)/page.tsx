import { ButtonLink } from "@/components/ui/ButtonLink";
import { MoonIcon } from "@/components/ui/icons";
import { en } from "@/i18n/dictionaries/en";
import { fi } from "@/i18n/dictionaries/fi";

export default function LanguageChooser() {
  return (
    <main className="on-dark bg-night text-on-dark grid min-h-dvh place-items-center px-5">
      <div className="text-center">
        <MoonIcon className="text-moon mx-auto mb-6 size-12" />
        <h1 className="font-display text-4xl font-semibold">
          luna <span className="sr-only">– {fi.chooser.title}</span>
        </h1>
        <p className="text-on-dark-muted mt-3">
          {fi.chooser.prompt} · <span lang="en">{en.chooser.prompt}</span>
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <ButtonLink href="/fi/" hrefLang="fi" variant="primaryOnDark">
            {fi.language.fi}
          </ButtonLink>
          <ButtonLink href="/en/" hrefLang="en" lang="en" variant="primaryOnDark">
            {en.language.en}
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
