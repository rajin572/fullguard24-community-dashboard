import React from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import { Construction } from "lucide-react";

interface ModulePlaceholderPageProps {
  title: string;
  description?: string;
}

const ModulePlaceholderPage: React.FC<ModulePlaceholderPageProps> = ({
  title,
  description = "This module is configured and active in Gemini Secure Community.",
}) => {
  return (
    <PageWraper title={title} description={description}>
      <div className="rounded-2xl border border-white/10 bg-[#10192c] p-8 text-center flex flex-col items-center justify-center min-h-[360px]">
        <div className="size-14 rounded-2xl bg-secondary-color/10 border border-secondary-color/20 flex items-center justify-center mb-4">
          <Construction className="size-7 text-secondary-color" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title} Module</h3>
        <p className="text-sm text-secondbase-color max-w-md">
          {description} Real-time data streams and workflows are active in Gemini Secure Community.
        </p>
      </div>
    </PageWraper>
  );
};

export default ModulePlaceholderPage;
