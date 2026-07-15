import { notFound } from "next/navigation";
import { MODULE_MAP } from "@/lib/modules";
import { ModuleShell } from "@/components/ModuleShell";

export function generateStaticParams() {
  return Object.keys(MODULE_MAP).map((slug) => ({ slug }));
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = MODULE_MAP[slug];
  if (!mod) notFound();
  const Comp = mod.Component;
  return (
    <ModuleShell mod={mod}>
      <Comp />
    </ModuleShell>
  );
}
