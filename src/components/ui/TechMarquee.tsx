import { TECH_STACK_GROUPS } from '@/data/company';
import { EditorialCard } from '@/components/ui/EditorialCard';

export function TechMarquee() {
  return (
    <div className="border-t border-white/[0.08] pt-12">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-semibold tracking-[0.16em] text-blue-300 uppercase">
          Core Technologies &amp; Engineering Stack
        </p>
        <p className="text-xs text-slate-400">
          Proven tooling across custom apps, CRM ecosystems, cloud infrastructure, and governance.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TECH_STACK_GROUPS.map((group) => (
          <EditorialCard key={group.category} className="p-5">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#E2C07D] uppercase">
              {group.category}
            </h3>
            <ul className="mt-3.5 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="text-sm font-medium text-slate-200">
                  {item}
                </li>
              ))}
            </ul>
          </EditorialCard>
        ))}
      </div>
    </div>
  );
}
