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
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react";

const mockStudents = [
  { id: "1", matricule: "ELV-2024-001", firstName: "Aminata", lastName: "Diallo", className: "CM2", status: "active", parentName: "Fatou Diallo" },
  { id: "2", matricule: "ELV-2024-002", firstName: "Moussa", lastName: "Ndiaye", className: "CE1", status: "active", parentName: "Awa Ndiaye" },
  { id: "3", matricule: "ELV-2024-003", firstName: "Fatou", lastName: "Sow", className: "CM1", status: "active", parentName: "Ousmane Sow" },
  { id: "4", matricule: "ELV-2024-004", firstName: "Ibrahima", lastName: "Fall", className: "CP", status: "inactive", parentName: "Mariama Fall" },
  { id: "5", matricule: "ELV-2024-005", firstName: "Khady", lastName: "Ba", className: "CE2", status: "active", parentName: "Abdoulaye Ba" },
];

const classOptions = [
  { value: "", label: "Toutes les classes" },
  { value: "CP", label: "CP" },
  { value: "CE1", label: "CE1" },
  { value: "CE2", label: "CE2" },
  { value: "CM1", label: "CM1" },
  { value: "CM2", label: "CM2" },
];

export default function StudentsPage() {
  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredStudents = mockStudents.filter((student) => {
    const matchesSearch =
      student.firstName.toLowerCase().includes(search.toLowerCase()) ||
      student.lastName.toLowerCase().includes(search.toLowerCase()) ||
      student.matricule.toLowerCase().includes(search.toLowerCase());
    const matchesClass = !selectedClass || student.className === selectedClass;
    return matchesSearch && matchesClass;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Élèves</h1>
            <p className="text-gray-600">Gestion des élèves de l&apos;école</p>
          </div>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un élève
          </Button>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Rechercher un élève..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="w-full sm:w-48">
                <Select
                  options={classOptions}
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Liste des élèves ({filteredStudents.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Matricule</TableHead>
                  <TableHead>Nom complet</TableHead>
                  <TableHead>Classe</TableHead>
                  <TableHead>Parent</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-mono text-sm">{student.matricule}</TableCell>
                    <TableCell>
                      {student.firstName} {student.lastName}
                    </TableCell>
                    <TableCell>{student.className}</TableCell>
                    <TableCell>{student.parentName}</TableCell>
                    <TableCell>
                      <Badge variant={student.status === "active" ? "success" : "warning"}>
                        {student.status === "active" ? "Actif" : "Inactif"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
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
          title="Ajouter un élève"
        >
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="Prénom" placeholder="Prénom" required />
              <Input label="Nom" placeholder="Nom" required />
            </div>
            <Input label="Date de naissance" type="date" />
            <Select
              label="Classe"
              options={[
                { value: "", label: "Sélectionner une classe" },
                { value: "CP", label: "CP" },
                { value: "CE1", label: "CE1" },
                { value: "CE2", label: "CE2" },
                { value: "CM1", label: "CM1" },
                { value: "CM2", label: "CM2" },
              ]}
            />
            <Select
              label="Parent"
              options={[
                { value: "", label: "Sélectionner un parent" },
                { value: "1", label: "Fatou Diallo" },
                { value: "2", label: "Awa Ndiaye" },
                { value: "3", label: "Ousmane Sow" },
              ]}
            />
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