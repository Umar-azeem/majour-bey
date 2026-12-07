
import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

function BrandLogo({
  className = "h-24 w-38",
  priority = false,
}: BrandLogoProps) {
  return (
    <Link href="/" className="inline-block">
      <Image
        src="/img/logo.png"
        alt="Brand Logo"
        width={180}
        height={100}
        priority={priority}
        className={className}
      />
    </Link>
  );
}

export default BrandLogo;
