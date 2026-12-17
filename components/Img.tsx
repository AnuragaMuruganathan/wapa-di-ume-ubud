import Image from "next/image";
import sizes from "@/lib/sizes.json";

type Name = keyof typeof sizes;

export default function Img({ name, alt, eager }: { name: string; alt: string; eager?: boolean }) {
  const [w, h] = sizes[name as Name];
  return <Image src={`/img/${name}.webp`} alt={alt} width={w} height={h} draggable={false} {...(eager ? { priority: true } : { loading: "lazy" as const })} />;
}
