import { useState } from "react";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { DUMMY_GOVERNANCE_DOCUMENTS } from "./documentDummyData";
import DocumentCard from "./DocumentCard";
import DocumentsToolbar from "./DocumentsToolbar";
import UploadDocumentModal from "./UploadDocumentModal";
// import { useGetGovernanceDocumentsQuery } from "@/redux/features/governance/governanceApi";

const DocumentsView: React.FC = () => {
  const [, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // TODO: wire to useGetGovernanceDocumentsQuery once the endpoint exists.
  // Change the state above to `const [search, setSearch] = useState("");` when enabling the query.
  // const { data, isFetching } = useGetGovernanceDocumentsQuery(
  //   {
  //     page: 1,
  //     limit: 20,
  //     searchTerm: search.length > 0 ? search : undefined,
  //     category: category !== "ALL" ? category : undefined,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const documents = data?.data?.data ?? [];
  const isFetching = false;
  const documents = DUMMY_GOVERNANCE_DOCUMENTS;

  return (
    <div className="space-y-5">
      <DocumentsToolbar
        category={category}
        onCategoryChange={setCategory}
        onSearchChange={setSearch}
        onUpload={() => setIsUploadOpen(true)}
      />

      {isFetching ? (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      ) : documents.length === 0 ? (
        <div className="py-10 text-center text-sm text-secondbase-color">
          No documents found.
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
          {documents.map((doc) => (
            <DocumentCard key={doc._id} governanceDocument={doc} />
          ))}
        </div>
      )}

      <UploadDocumentModal open={isUploadOpen} onOpenChange={setIsUploadOpen} />
    </div>
  );
};

export default DocumentsView;
