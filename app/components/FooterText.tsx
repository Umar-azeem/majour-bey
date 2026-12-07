import Disclaimer from "./shared/Disclaimer";
import { site } from "@/app/data/site-config";

const FooterText = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="mt-6 border-t border-white/10 pt-10">
      <Disclaimer tone="dark" />
      <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {currentYear} {site.name} · Loan Officer · NMLS #{site.nmls} ·{" "}
          {site.companyLegalName}. All rights reserved.
        </p>
        <p>
          {site.address.line1}, {site.address.line2}
        </p>
      </div>
    </div>
  );
};

export default FooterText;
