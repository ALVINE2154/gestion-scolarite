import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { generateReference } from "@/lib/utils";
import { z } from "zod";

const paymentSchema = z.object({
  studentId: z.string().min(1, "L'élève est requis"),
  feeInstallmentId: z.string().optional(),
  amount: z.number().positive("Le montant doit être positif"),
  paymentMethod: z.enum(["cash", "bank_transfer", "mobile_money", "online", "check"]),
  transactionRef: z.string().optional(),
  notes: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";
    const method = searchParams.get("method") || "";

    const payments = await db.payment.findMany({
      where: {
        AND: [
          search
            ? {
                OR: [
                  { reference: { contains: search, mode: "insensitive" } },
                  { student: { firstName: { contains: search, mode: "insensitive" } } },
                  { student: { lastName: { contains: search, mode: "insensitive" } } },
                ],
              }
            : {},
          status ? { status: status as "pending" | "confirmed" | "cancelled" | "refunded" } : {},
          method ? { paymentMethod: method as "cash" | "bank_transfer" | "mobile_money" | "online" | "check" } : {},
        ],
      },
      include: {
        student: true,
        parent: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(payments);
  } catch (error) {
    console.error("Erreur lors de la récupération des paiements:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = paymentSchema.parse(body);

    const payment = await db.payment.create({
      data: {
        reference: generateReference(),
        studentId: validatedData.studentId,
        feeInstallmentId: validatedData.feeInstallmentId,
        amount: validatedData.amount,
        paymentMethod: validatedData.paymentMethod,
        status: "confirmed",
        transactionRef: validatedData.transactionRef,
        notes: validatedData.notes,
        recordedById: session.user?.id,
        confirmedById: session.user?.id,
        confirmedAt: new Date(),
      },
    });

    return NextResponse.json(payment, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Données invalides", details: (error as any).issues },
        { status: 400 }
      );
    }
    console.error("Erreur lors de la création du paiement:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}