"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Plus, Search, Receipt, Download, Eye } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";

const mockPayments = [
  { id: "1", reference: "PAY-2401-ABC123", studentName: "Aminata Diallo", amount: 150000, method: "cash", status: "confirmed", date: "2024-01-15" },
  { id: "2", reference: "PAY-2401-DEF456", studentName: "Moussa Ndiaye", amount: 75000, method: "mobile_money", status: "confirmed", date: "2024-01-14" },
  { id: "3", reference: "PAY-2401-GHI789", studentName: "Fatou Sow", amount: 200000, method: "bank_transfer", status: "pending", date: "2024-01-13" },
  { id: "4", reference: "PAY-2401-JKL012", studentName: "Ibrahima Fall", amount: 100000, method: "cash", status: "confirmed", date: "2024-01-12" },
  { id: "5", reference: "PAY-2401-MNO345", studentName: "Khady Ba", amount: 150000, method: "online", status: "confirmed", date: "2024-01-11" },
  { id: "6", reference: "PAY-2401-PQR678", studentName: "Ousmane Sy", amount: 250000, method: "check", status: "cancelled", date: "2024-01-10" },
];

const methodLabels: Record<string, string> = {
  cash: "Espèces",
  bank_transfer: "Virement",
  mobile_money: "Mobile Money",
  online: "En ligne",
  check: "Chèque",
};

const statusLabels: Record<string, { label: string; variant: "success" | "warning" | "danger" }> = {
  confirmed: { label: "Confirmé", variant: "success" },
  pending: { label: "En attente", variant: "warning" },
  cancelled: { label: "Annulé", variant: "danger" },
};

export default function PaymentsPage() {
  const [search, setSearch] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredPayments = mockPayments.filter((payment) => {
    const matchesSearch =
      payment.studentName.toLowerCase().includes(search.toLowerCase()) ||
      payment.reference.toLowerCase().includes(search.toLowerCase());
    const matchesMethod = !selectedMethod || payment.method === selectedMethod;
    const matchesStatus = !selectedStatus || payment.status === selectedStatus;
    return matchesSearch && matchesMethod && matchesStatus;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Paiements</h1>
            <p className="text-gray-600">Gestion des encaissements</p>
          </div>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Enregistrer un paiement
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-gray-600">Total encaissé</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(
                  mockPayments
                    .filter((p) => p.status === "confirmed")
                    .reduce((acc, p) => acc + p.amount, 0)
                )}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-gray-600">En attente</p>
              <p className="text-2xl font-bold text-yellow-600">
                {formatCurrency(
                  mockPayments
                    .filter((p) => p.status === "pending")
                    .reduce((acc, p) => acc + p.amount, 0)
                )}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-gray-600">Transactions</p>
              <p className="text-2xl font-bold text-gray-900">{mockPayments.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-gray-600">Aujourd&apos;hui</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockPayments.filter((p) => p.date === "2024-01-15").length}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Rechercher par élève ou référence..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="w-full sm:w-40">
                <Select
                  options={[
                    { value: "", label: "Toutes méthodes" },
                    { value: "cash", label: "Espèces" },
                    { value: "bank_transfer", label: "Virement" },
                    { value: "mobile_money", label: "Mobile Money" },
                    { value: "online", label: "En ligne" },
                    { value: "check", label: "Chèque" },
                  ]}
                  value={selectedMethod}
                  onChange={(e) => setSelectedMethod(e.target.value)}
                />
              </div>
              <div className="w-full sm:w-40">
                <Select
                  options={[
                    { value: "", label: "Tous statuts" },
                    { value: "confirmed", label: "Confirmé" },
                    { value: "pending", label: "En attente" },
                    { value: "cancelled", label: "Annulé" },
                  ]}
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Historique des paiements</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Référence</TableHead>
                  <TableHead>Élève</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Méthode</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-mono text-sm">{payment.reference}</TableCell>
                    <TableCell>{payment.studentName}</TableCell>
                    <TableCell className="font-medium">{formatCurrency(payment.amount)}</TableCell>
                    <TableCell>{methodLabels[payment.method]}</TableCell>
                    <TableCell>{formatDate(payment.date)}</TableCell>
                    <TableCell>
                      <Badge variant={statusLabels[payment.status].variant}>
                        {statusLabels[payment.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Receipt className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Enregistrer un paiement"
        >
          <form className="space-y-4">
            <Select
              label="Élève"
              options={[
                { value: "", label: "Sélectionner un élève" },
                { value: "1", label: "Aminata Diallo (ELV-2024-001)" },
                { value: "2", label: "Moussa Ndiaye (ELV-2024-002)" },
                { value: "3", label: "Fatou Sow (ELV-2024-003)" },
              ]}
              required
            />
            <Select
              label="Type de frais"
              options={[
                { value: "", label: "Sélectionner un frais" },
                { value: "1", label: "Scolarité - 150 000 FCFA" },
                { value: "2", label: "Inscription - 25 000 FCFA" },
                { value: "3", label: "Transport - 50 000 FCFA" },
              ]}
              required
            />
            <Input label="Montant (FCFA)" type="number" placeholder="150000" required />
            <Select
              label="Méthode de paiement"
              options={[
                { value: "", label: "Sélectionner une méthode" },
                { value: "cash", label: "Espèces" },
                { value: "bank_transfer", label: "Virement bancaire" },
                { value: "mobile_money", label: "Mobile Money" },
                { value: "online", label: "Paiement en ligne" },
                { value: "check", label: "Chèque" },
              ]}
              required
            />
            <Input label="Référence transaction" placeholder="Référence externe (optionnel)" />
            <Input label="Notes" placeholder="Notes supplémentaires (optionnel)" />
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
                Annuler
              </Button>
              <Button type="submit">Enregistrer le paiement</Button>
            </div>
          </form>
        </Modal>
      </div>
    </DashboardLayout>
  );
}