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
import { Plus, Edit, Trash2, CreditCard } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const mockFees = [
  { id: "1", name: "Frais de scolarité", category: "tuition", amount: 150000, isMandatory: true, installments: 3, isActive: true },
  { id: "2", name: "Frais d'inscription", category: "registration", amount: 25000, isMandatory: true, installments: 1, isActive: true },
  { id: "3", name: "Transport scolaire", category: "transport", amount: 50000, isMandatory: false, installments: 2, isActive: true },
  { id: "4", name: "Cantine", category: "canteen", amount: 75000, isMandatory: false, installments: 3, isActive: true },
  { id: "5", name: "Activités parascolaires", category: "activities", amount: 30000, isMandatory: false, installments: 1, isActive: true },
  { id: "6", name: "Examens", category: "exam", amount: 15000, isMandatory: true, installments: 2, isActive: true },
];

const categoryOptions = [
  { value: "", label: "Toutes les catégories" },
  { value: "tuition", label: "Scolarité" },
  { value: "registration", label: "Inscription" },
  { value: "transport", label: "Transport" },
  { value: "canteen", label: "Cantine" },
  { value: "activities", label: "Activités" },
  { value: "exam", label: "Examens" },
];

const categoryLabels: Record<string, string> = {
  tuition: "Scolarité",
  registration: "Inscription",
  transport: "Transport",
  canteen: "Cantine",
  activities: "Activités",
  exam: "Examens",
  uniform: "Uniforme",
  other: "Autre",
};

export default function FeesPage() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredFees = mockFees.filter((fee) => {
    return !selectedCategory || fee.category === selectedCategory;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Frais scolaires</h1>
            <p className="text-gray-600">Gestion des structures de frais</p>
          </div>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un frais
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total frais</p>
                  <p className="text-2xl font-bold text-gray-900">{mockFees.length}</p>
                </div>
                <div className="rounded-lg bg-blue-50 p-3">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Frais obligatoires</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {mockFees.filter((f) => f.isMandatory).length}
                  </p>
                </div>
                <div className="rounded-lg bg-orange-50 p-3">
                  <CreditCard className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Montant moyen</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(
                      mockFees.reduce((acc, f) => acc + f.amount, 0) / mockFees.length
                    )}
                  </p>
                </div>
                <div className="rounded-lg bg-green-50 p-3">
                  <CreditCard className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Structure des frais</CardTitle>
              <div className="w-48">
                <Select
                  options={categoryOptions}
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Catégorie</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Tranches</TableHead>
                  <TableHead>Obligatoire</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFees.map((fee) => (
                  <TableRow key={fee.id}>
                    <TableCell className="font-medium">{fee.name}</TableCell>
                    <TableCell>
                      <Badge variant="info">{categoryLabels[fee.category]}</Badge>
                    </TableCell>
                    <TableCell>{formatCurrency(fee.amount)}</TableCell>
                    <TableCell>{fee.installments}</TableCell>
                    <TableCell>
                      <Badge variant={fee.isMandatory ? "danger" : "default"}>
                        {fee.isMandatory ? "Oui" : "Non"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={fee.isActive ? "success" : "warning"}>
                        {fee.isActive ? "Actif" : "Inactif"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4 text-red-500" />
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
          title="Ajouter un frais"
        >
          <form className="space-y-4">
            <Input label="Nom du frais" placeholder="Ex: Frais de scolarité" required />
            <Select
              label="Catégorie"
              options={[
                { value: "", label: "Sélectionner une catégorie" },
                { value: "tuition", label: "Scolarité" },
                { value: "registration", label: "Inscription" },
                { value: "transport", label: "Transport" },
                { value: "canteen", label: "Cantine" },
                { value: "activities", label: "Activités" },
                { value: "exam", label: "Examens" },
                { value: "uniform", label: "Uniforme" },
                { value: "other", label: "Autre" },
              ]}
              required
            />
            <Input label="Montant total (FCFA)" type="number" placeholder="150000" required />
            <Input label="Nombre de tranches" type="number" placeholder="3" min="1" max="12" />
            <Input label="Description" placeholder="Description du frais" />
            <div className="flex items-center gap-2">
              <input type="checkbox" id="mandatory" className="rounded" />
              <label htmlFor="mandatory" className="text-sm text-gray-700">
                Frais obligatoire
              </label>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
                Annuler
              </Button>
              <Button type="submit">Enregistrer</Button>
            </div>
          </form>
        </Modal>
      </div>
    </DashboardLayout>
  );
}