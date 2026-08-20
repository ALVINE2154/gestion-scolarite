"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Save } from "lucide-react";

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Paramètres</h1>
          <p className="text-gray-600">Configuration de l&apos;école</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informations de l&apos;école</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Nom de l&apos;école" placeholder="Mon École" defaultValue="École La Renaissance" />
                <Input label="Téléphone" type="tel" placeholder="+221 77 000 00 00" defaultValue="+221 33 800 00 00" />
              </div>
              <Input label="Email" type="email" placeholder="ecole@email.com" defaultValue="contact@larenaissance.sn" />
              <Input label="Adresse" placeholder="Adresse complète" defaultValue=" Avenue Cheikh Anta Diop, Dakar" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Ville" placeholder="Dakar" defaultValue="Dakar" />
                <Select
                  label="Devise"
                  options={[
                    { value: "FCFA", label: "FCFA (Franc CFA)" },
                    { value: "EUR", label: "EUR (Euro)" },
                    { value: "USD", label: "USD (Dollar)" },
                  ]}
                />
              </div>
              <div className="flex justify-end">
                <Button type="submit">
                  <Save className="mr-2 h-4 w-4" />
                  Enregistrer
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Paramètres de paiement</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Frais de retard (FCFA)" type="number" placeholder="5000" defaultValue="5000" />
                <Select
                  label="Rappels automatiques"
                  options={[
                    { value: "true", label: "Activés" },
                    { value: "false", label: "Désactivés" },
                  ]}
                />
              </div>
              <Input label="Jours de rappel" placeholder="7,3,1" defaultValue="7,3,1" />
              <div className="flex justify-end">
                <Button type="submit">
                  <Save className="mr-2 h-4 w-4" />
                  Enregistrer
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Abonnement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <div>
                <p className="font-medium text-gray-900">Plan Business</p>
                <p className="text-sm text-gray-600">30 000 FCFA/mois - Jusqu&apos;à 1000 élèves</p>
              </div>
              <Button variant="secondary">Gérer l&apos;abonnement</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}