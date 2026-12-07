import Image from "next/image";
import Link from "next/link";

function BrandLogo() {
  return (
    <>
      <Link href="/">
        <Image
          src="/img/logo.png"
          alt=""
          width={100}
          height={100}
          priority
          className="h-24 w-38 "
        />
      </Link>
    </>
  );
}

export default BrandLogo;