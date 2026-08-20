"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, GraduationCap, CreditCard, TrendingUp, AlertCircle } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const stats = [
  {
    name: "Total Élèves",
    value: "1 234",
    icon: GraduationCap,
    change: "+12%",
    changeType: "positive",
  },
  {
    name: "Total Parents",
    value: "856",
    icon: Users,
    change: "+8%",
    changeType: "positive",
  },
  {
    name: "Encaissements du mois",
    value: formatCurrency(4500000),
    icon: CreditCard,
    change: "+23%",
    changeType: "positive",
  },
  {
    name: "Taux de recouvrement",
    value: "87%",
    icon: TrendingUp,
    change: "+5%",
    changeType: "positive",
  },
];

const recentPayments = [
  { id: 1, student: "Aminata Diallo", amount: 150000, date: "2024-01-15", status: "confirmed" },
  { id: 2, student: "Moussa Ndiaye", amount: 75000, date: "2024-01-14", status: "confirmed" },
  { id: 3, student: "Fatou Sow", amount: 200000, date: "2024-01-13", status: "pending" },
  { id: 4, student: "Ibrahima Fall", amount: 100000, date: "2024-01-12", status: "confirmed" },
  { id: 5, student: "Khady Ba", amount: 150000, date: "2024-01-11", status: "confirmed" },
];

const pendingFees = [
  { student: "Ousmane Sy", amount: 250000, dueDate: "2024-01-20" },
  { student: "Awa Touré", amount: 150000, dueDate: "2024-01-22" },
  { student: "Abdoulaye Diop", amount: 300000, dueDate: "2024-01-25" },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="text-gray-600">Vue d&apos;ensemble de votre école</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.name}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className="rounded-lg bg-blue-50 p-3">
                    <stat.icon className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-sm font-medium text-green-600">{stat.change}</span>
                  <span className="text-sm text-gray-600"> vs mois dernier</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Paiements récents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPayments.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between rounded-lg border border-gray-100 p-3"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{payment.student}</p>
                      <p className="text-sm text-gray-500">{payment.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">
                        {formatCurrency(payment.amount)}
                      </p>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                          payment.status === "confirmed"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {payment.status === "confirmed" ? "Confirmé" : "En attente"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-orange-500" />
                Frais en attente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingFees.map((fee, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-lg border border-orange-100 bg-orange-50 p-3"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{fee.student}</p>
                      <p className="text-sm text-gray-500">Échéance : {fee.dueDate}</p>
                    </div>
                    <p className="font-medium text-orange-600">
                      {formatCurrency(fee.amount)}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}