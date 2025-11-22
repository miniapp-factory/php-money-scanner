import { description, title } from "@/lib/metadata";
import { SnakeGame } from "@/components/snake-game";
import { generateMetadata } from "@/lib/farcaster-embed";

export { generateMetadata };

export default function Home() {
  // NEVER write anything here, only use this page to import components
  return (
    <main className="flex flex-col gap-3 place-items-center place-content-center px-4 grow">
      <SnakeGame />
    </main>
  );
}
