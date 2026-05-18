import Link from "next/link";
import Image from "next/image";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Image
        src="/logo.png"
        alt="VibrantHive"
        width={240}
        height={72}
        priority
        className="h-14 md:h-16 w-auto"
      />
      <span className="sr-only">VibrantHive</span>
    </Link>
  );
}
