import { useState } from "react";
import { useParams } from "react-router-dom";
import { useGetContractTransactions } from "../../../../data/hooks";
import { TransactionData } from "../../../../data/types/transaction";
import { formatDate, formatPrice } from "../../../../data/utils";
import SmallLoader from "../../../SmallLoader";
import Pagination from "../Pagination";
import ContractReceiptButton from "./ContractReceiptButton";

export default function ContractsPage() {
  const [page, setPage] = useState(1);
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError } = useGetContractTransactions({
    contractId: id,
    page,
    per_page: 15,
  });

  const transactions: TransactionData[] = data?.data?.data || [];
  const pagination = data?.data;

  return (
    <div className="px-1 pb-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">
        Transaction History
      </h1>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <SmallLoader />
        </div>
      ) : isError ? (
        <div className="rounded-2xl bg-white px-4 py-10 text-center text-sm text-gray-500">
          Could not load contract transactions.
        </div>
      ) : transactions.length === 0 ? (
        <div className="rounded-2xl bg-white px-4 py-10 text-center text-sm text-gray-500">
          No transactions found.
        </div>
      ) : (
        <div className="space-y-3">
          {transactions.map((tx) => (
            <article
              key={tx.id}
              className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Reference</p>
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {tx.TransactionReference || "-"}
                  </p>
                </div>
                <p
                  className={`shrink-0 text-sm font-semibold ${
                    tx.TransactionDRCR === "C"
                      ? "text-red-500"
                      : "text-green-600"
                  }`}
                >
                  {formatPrice(Math.abs(tx.TransactionAmount || 0))}
                </p>
              </div>

              <p className="mt-3 text-sm text-gray-700">
                {tx.TransactionDescription || "Contract payment"}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>
                    {tx.TransactionDate
                      ? formatDate(tx.TransactionDate)
                      : "-"}
                  </span>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 font-medium text-gray-700">
                    {tx.TransactionDRCR === "C" ? "Credit" : "Debit"}
                  </span>
                </div>
                <ContractReceiptButton
                  id={tx.id}
                  reference={tx.TransactionReference}
                />
              </div>
            </article>
          ))}
        </div>
      )}

      {pagination && pagination.last_page > 1 && (
        <Pagination
          pagination={{
            currentPage: pagination.current_page,
            totalPages: pagination.last_page,
            perPage: pagination.per_page,
          }}
          onPageChange={(nextPage: number) => setPage(nextPage)}
          className="mt-6"
        />
      )}
    </div>
  );
}
