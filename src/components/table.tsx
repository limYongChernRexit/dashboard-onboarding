import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";

interface TableProps<T> {
  data: T[];
  headers: readonly {
    key: keyof T;
    label: string;
  }[];
  renderRow?: (row: T, index: number) => React.ReactNode;
}

const TableDisplay = <T extends Record<string, any>>({
  data,
  headers,
  renderRow,
}: TableProps<T>) => {
  return (
    <Card>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              {headers.map((header) => (
                <TableHead key={header.key as string}>{header.label}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row, index) =>
              renderRow ? (
                renderRow(row, index)
              ) : (
                <TableRow key={index}>
                  {headers.map((header) => (
                    <TableCell key={header.key as string}>
                      {row[header.key]}
                    </TableCell>
                  ))}
                </TableRow>
              )
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default TableDisplay;
