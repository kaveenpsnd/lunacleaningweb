import { formatPrice } from "@/lib/format";

// Temporary placeholder page so the CI/CD pipeline has something to build and test.
export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-4 p-8">
      <h1 className="text-4xl font-bold">Luna-siivouspalvelu</h1>
      <p className="text-lg">Uusi verkkosivustomme on tulossa pian.</p>
      <p>Säännöllinen kotisiivous alkaen {formatPrice(33.5, "fi")}/tunti (sis. ALV).</p>
    </main>
  );
}
