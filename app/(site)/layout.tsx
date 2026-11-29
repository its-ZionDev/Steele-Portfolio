import { draftMode } from "next/headers";

import { PreviewTools } from "@/components/layout/PreviewTools";

export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const preview = (await draftMode()).isEnabled;

  return (
    <>
      {children}
      {preview && <PreviewTools />}
    </>
  );
}
