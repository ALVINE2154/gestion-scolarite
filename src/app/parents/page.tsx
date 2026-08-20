"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Plus, Search, Edit, Trash2, Phone, Mail } from "lucide-react";

const mockParents = [
  { id: "1", firstName: "Fatou", lastName: "Diallo", phone: "+221 77 123 45 67", email: "fatou.diallo@email.com", childrenCount: 2, isActive: true },
  { id: "2", firstName: "Awa", lastName: "Ndiaye", phone: "+221 78 234 56 78", email: "awa.ndiaye@email.com", childrenCount: 1, isActive: true },
  { id: "3", firstName: "Ousmane", lastName: "Sow", phone: "+221 76 345 67 89", email: "ousmane.sow@email.com", childrenCount: 3, isActive: true },
  { id: "4", firstName: "Mariama", lastName: "Fall", phone: "+221 70 456 78 90", email: null, childrenCount: 1, isActive: false },
  { id: "5", firstName: "Abdoulaye", lastName: "Ba", phone: "+221 77 567 89 01", email: "abdoulaye.ba@email.com", childrenCount: 2, isActive: true },
];

export default function ParentsPage() {
  const [search, setSearch] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredParents = mockParents.filter((parent) => {
    return (
      parent.firstName.toLowerCase().includes(search.toLowerCase()) ||
      parent.lastName.toLowerCase().includes(search.toLowerCase()) ||
      parent.phone.includes(search)
    );
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Parents</h1>
            <p className="text-gray-600">Gestion des parents et tuteurs</p>
          </div>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un parent
          </Button>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Rechercher un parent..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Liste des parents ({filteredParents.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom complet</TableHead>
                  <TableHead>Téléphone</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Enfants</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredParents.map((parent) => (
                  <TableRow key={parent.id}>
                    <TableCell className="font-medium">
                      {parent.firstName} {parent.lastName}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-gray-400" />
                        {parent.phone}
                      </div>
                    </TableCell>
                    <TableCell>
                      {parent.email ? (
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-gray-400" />
                          {parent.email}
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>{parent.childrenCount}</TableCell>
                    <TableCell>
                      <Badge variant={parent.isActive ? "success" : "warning"}>
                        {parent.isActive ? "Actif" : "Inactif"}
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
          title="Ajouter un parent"
        >
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="Prénom" placeholder="Prénom" required />
              <Input label="Nom" placeholder="Nom" required />
            </div>
            <Input label="Téléphone" type="tel" placeholder="+221 7X XXX XX XX" required />
            <Input label="Email" type="email" placeholder="email@exemple.com" />
            <Input label="Adresse" placeholder="Adresse complète" />
            <Input label="Profession" placeholder="Profession" />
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