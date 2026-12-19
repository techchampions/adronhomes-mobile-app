import { DownloadCloud } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { getContractTransactionReceipt } from "../../../../data/api";
import { useToastStore } from "../../../../zustand/useToastStore";

const ContractReceiptButton = ({
  id,
  reference,
}: {
  id: number;
  reference?: string;
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useToastStore();

  const download = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (isLoading) return;

    try {
      setIsLoading(true);
      const blob = await getContractTransactionReceipt(id);
      if (blob.type && blob.type.includes("application/json")) {
        throw new Error("Could not generate receipt");
      }
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      const safeRef = (reference || String(id)).replace(/[^A-Za-z0-9_-]/g, "");
      link.href = blobUrl;
      link.download = `contract-receipt-${safeRef || id}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
      showToast("Receipt downloaded", "success");
    } catch {
      showToast("Receipt download failed", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={download}
      disabled={isLoading}
      className="inline-flex items-center justify-center gap-1 rounded-full bg-[#79B833] px-3 py-1.5 text-xs text-white disabled:cursor-not-allowed disabled:opacity-50"
    >
      <DownloadCloud size={14} />
      {isLoading ? "Downloading" : "Receipt"}
    </button>
  );
};

export default ContractReceiptButton;
