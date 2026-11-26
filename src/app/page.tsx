import { business } from "@/content/site";

export const ensureStatic = "navigation";

export default function Home() {
  return (
    <main data-surface="dark" className="grid min-h-svh place-items-center bg-soot-950 p-8 text-white">
      <div className="text-center">
        <p className="label-mono text-amber">Build in progress</p>
        <h1 className="font-display-tight mt-4 text-display-l">{business.name}</h1>
      </div>
    </main>
  );
}
