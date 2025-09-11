import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import type { Transaction } from "@/types/transaction";

export const statusBadge = (status: string) => {
  if (status === "Paid") {
    return <Badge className="bg-green-100 text-green-500">Paid</Badge>;
  } else if (status === "Late") {
    return <Badge className="bg-yellow-100 text-yellow-500">Late</Badge>;
  } else {
    return <Badge className="bg-red-100 text-red-600">Inactive</Badge>;
  }
};

export const Customer = (customer: string) => {
  return (
    <div className="flex flex-row justify-center gap-3 align-middle">
      <div className="bg-black p-4 border rounded-t-full rounded-b-full"> </div>
      <div className="self-center">{customer}</div>
    </div>
  );
};

export const transactionRow = (row: Transaction, index: number) => (
  <TableRow key={index}>
    <TableCell className="w-[100px]">{Customer(row.customer)}</TableCell>
    <TableCell>{row.userId}</TableCell>

    <TableCell>{row.insurance}</TableCell>
    <TableCell>{row.invoice}</TableCell>
    <TableCell>{row.dueDate}</TableCell>

    <TableCell>{row.totalValue}</TableCell>
    <TableCell>{statusBadge(row.status)}</TableCell>
  </TableRow>
);
