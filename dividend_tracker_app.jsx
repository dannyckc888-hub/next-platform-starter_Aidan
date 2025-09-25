import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function DividendTracker() {
  const [dividends, setDividends] = useState([]);
  const [form, setForm] = useState({ stock: "", amount: "", payDate: "", exDate: "", yield: "" });

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addDividend = () => {
    if (form.stock && form.amount && form.payDate && form.exDate && form.yield) {
      setDividends([...dividends, { ...form }]);
      setForm({ stock: "", amount: "", payDate: "", exDate: "", yield: "" });
    }
  };

  return (
    <div className="p-4 grid gap-4 bg-blue-900 min-h-screen text-white">
      <Card className="p-4 shadow-lg rounded-2xl bg-blue-800">
        <CardContent>
          <h2 className="text-xl mb-2">Add Dividend Record</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <Input className="bg-blue-700 text-white" name="stock" placeholder="Stock Name" value={form.stock} onChange={handleInputChange} />
            <Input className="bg-blue-700 text-white" name="amount" placeholder="Dividend Amount" value={form.amount} onChange={handleInputChange} />
            <Input className="bg-blue-700 text-white" name="yield" placeholder="Yield Percentage" value={form.yield} onChange={handleInputChange} />
            <Input className="bg-blue-700 text-white" name="payDate" type="date" value={form.payDate} onChange={handleInputChange} />
            <Input className="bg-blue-700 text-white" name="exDate" type="date" value={form.exDate} onChange={handleInputChange} />
          </div>
          <Button className="mt-4 bg-blue-600 hover:bg-blue-700" onClick={addDividend}>Add Dividend</Button>
        </CardContent>
      </Card>

      <Card className="p-4 shadow-lg rounded-2xl bg-blue-800">
        <CardContent>
          <h2 className="text-xl mb-2">Dividend History</h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-white">Stock</TableHead>
                <TableHead className="text-white">Amount</TableHead>
                <TableHead className="text-white">Yield %</TableHead>
                <TableHead className="text-white">Pay Date</TableHead>
                <TableHead className="text-white">Ex-Dividend Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dividends.map((div, idx) => (
                <TableRow key={idx}>
                  <TableCell>{div.stock}</TableCell>
                  <TableCell>{div.amount}</TableCell>
                  <TableCell>{div.yield}</TableCell>
                  <TableCell>{div.payDate}</TableCell>
                  <TableCell>{div.exDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
