"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Mail, MessageSquare, Send, Check, Clock } from "lucide-react";

const mockNotifications = [
  { id: "1", type: "email", subject: "Rappel de paiement", message: "Frais de scolarité en attente pour Aminata Diallo", status: "sent", date: "2024-01-15" },
  { id: "2", type: "sms", subject: "Confirmation de paiement", message: "Paiement de 150 000 FCFA reçu pour Moussa Ndiaye", status: "delivered", date: "2024-01-14" },
  { id: "3", type: "in_app", subject: "Nouvel élève inscrit", message: "Fatou Sow a été inscrite en CM1", status: "read", date: "2024-01-13" },
  { id: "4", type: "email", subject: "Rappel échéance", message: "Échéance de paiement dans 7 jours pour Ibrahima Fall", status: "pending", date: "2024-01-12" },
  { id: "5", type: "sms", subject: "Facture mensuelle", message: "Votre facture du mois de janvier est disponible", status: "failed", date: "2024-01-11" },
];

const typeIcons: Record<string, typeof Mail> = {
  email: Mail,
  sms: MessageSquare,
  in_app: Bell,
  whatsapp: Send,
};

const statusConfig: Record<string, { label: string; variant: "success" | "warning" | "danger" | "info" }> = {
  sent: { label: "Envoyé", variant: "info" },
  delivered: { label: "Livré", variant: "success" },
  read: { label: "Lu", variant: "success" },
  pending: { label: "En attente", variant: "warning" },
  failed: { label: "Échoué", variant: "danger" },
};

export default function NotificationsPage() {
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const filteredNotifications = mockNotifications.filter(
    (n) => !selectedType || n.type === selectedType
  );

  const counts = {
    email: mockNotifications.filter((n) => n.type === "email").length,
    sms: mockNotifications.filter((n) => n.type === "sms").length,
    in_app: mockNotifications.filter((n) => n.type === "in_app").length,
    total: mockNotifications.length,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-600">Gestion des notifications et alertes</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <Card
            className={`cursor-pointer transition-colors ${
              !selectedType ? "border-blue-500 bg-blue-50" : ""
            }`}
            onClick={() => setSelectedType(null)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Toutes</p>
                  <p className="text-lg font-bold">{counts.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card
            className={`cursor-pointer transition-colors ${
              selectedType === "email" ? "border-blue-500 bg-blue-50" : ""
            }`}
            onClick={() => setSelectedType("email")}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600">Emails</p>
                  <p className="text-lg font-bold">{counts.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card
            className={`cursor-pointer transition-colors ${
              selectedType === "sms" ? "border-blue-500 bg-blue-50" : ""
            }`}
            onClick={() => setSelectedType("sms")}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-green-500" />
                <div>
                  <p className="text-sm text-gray-600">SMS</p>
                  <p className="text-lg font-bold">{counts.sms}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card
            className={`cursor-pointer transition-colors ${
              selectedType === "in_app" ? "border-blue-500 bg-blue-50" : ""
            }`}
            onClick={() => setSelectedType("in_app")}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-purple-500" />
                <div>
                  <p className="text-sm text-gray-600">Dans l&apos;app</p>
                  <p className="text-lg font-bold">{counts.in_app}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Historique des notifications</CardTitle>
              <Button>
                <Send className="mr-2 h-4 w-4" />
                Nouvelle notification
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredNotifications.map((notification) => {
                const TypeIcon = typeIcons[notification.type] || Bell;
                const status = statusConfig[notification.status];

                return (
                  <div
                    key={notification.id}
                    className="flex items-start gap-4 rounded-lg border border-gray-100 p-4"
                  >
                    <div className="rounded-lg bg-gray-100 p-2">
                      <TypeIcon className="h-5 w-5 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-gray-900">{notification.subject}</h4>
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </div>
                      <p className="mt-1 text-sm text-gray-600">{notification.message}</p>
                      <p className="mt-2 text-xs text-gray-400">{notification.date}</p>
                    </div>
                    <div className="flex gap-2">
                      {notification.status === "pending" && (
                        <Button variant="ghost" size="sm">
                          <Send className="h-4 w-4" />
                        </Button>
                      )}
                      {notification.status === "sent" && (
                        <Button variant="ghost" size="sm">
                          <Check className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}