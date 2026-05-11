import Image from "next/image";
import { DynamicSearch } from "./components/dynamicsearch";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <DynamicSearch />
    </div>
  );
}
