import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import type { Invoice } from "@/types/invoice"; // Import the Invoice interface

export const statusBadge = (status: string) => {
  if (status === "Active") {
    return <Badge className="bg-green-100 text-green-500">Active</Badge>;
  }
  return <Badge className="bg-red-100 text-red-600">Inactive</Badge>;
};

export const Customer = (customer: string, index: number) => {
  return (
    <div className="flex flex-row justify-center gap-3 align-middle">
      <div className="self-center font-medium">{index + 1}.</div>
      <div className="bg-black p-4 border rounded-t-full rounded-b-full"> </div>
      <div className="self-center">{customer}</div>
    </div>
  );
};

export const renderInvoiceRow = (row: Invoice, index: number) => (
  <TableRow key={index}>
    <TableCell className="w-[100px]">{Customer(row.customer, index)}</TableCell>
    <TableCell>{row.insurance}</TableCell>
    <TableCell>{row.totalValue}</TableCell>
    <TableCell>{statusBadge(row.status)}</TableCell>
  </TableRow>
);
