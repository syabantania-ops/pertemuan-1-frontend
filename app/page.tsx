import { Container } from "@/app/components/ui/container";
import { Button } from "@/app/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Container className="py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
            Software Engineering Division
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Frontend Next.js
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Project Frontend menggunakan Next.js, TypeScript, Tailwind CSS,
            dan CMLabs UI.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Button>
              Mulai Project
            </Button>

            <Button variant="outline">
              Pelajari
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}