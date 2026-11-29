export const ExperienceItem = ({
  role,
  company,
  year,
}: {
  role: string;
  company: string;
  year: string;
}) => (
  <div className="group flex flex-col sm:flex-row sm:justify-between sm:items-center py-4 border-b border-neutral-800 px-4 -mx-4 rounded-lg hover:bg-neutral-800/50 transition-colors duration-300">
    <div className="flex flex-col transition-transform duration-300 group-hover:translate-x-1">
      <span className="text-neutral-200 font-medium text-base">{role}</span>
      <span className="text-neutral-500 text-xs mt-1">{company}</span>
    </div>
    <span className="text-neutral-400 text-xs mt-2 sm:mt-0 tabular-nums">{year}</span>
  </div>
);
