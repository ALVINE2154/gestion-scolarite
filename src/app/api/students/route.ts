import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { z } from "zod";

const studentSchema = z.object({
  firstName: z.string().min(1, "Le prénom est requis"),
  lastName: z.string().min(1, "Le nom est requis"),
  dateOfBirth: z.string().optional(),
  gender: z.enum(["M", "F"]).optional(),
  classId: z.string().optional(),
  parentId: z.string().optional(),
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
    const classId = searchParams.get("classId") || "";

    const students = await db.student.findMany({
      where: {
        AND: [
          search
            ? {
                OR: [
                  { firstName: { contains: search, mode: "insensitive" } },
                  { lastName: { contains: search, mode: "insensitive" } },
                  { matricule: { contains: search, mode: "insensitive" } },
                ],
              }
            : {},
          classId ? { classId } : {},
        ],
      },
      include: {
        class: true,
        parent: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(students);
  } catch (error) {
    console.error("Erreur lors de la récupération des élèves:", error);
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
    const validatedData = studentSchema.parse(body);

    const lastStudent = await db.student.findFirst({
      orderBy: { createdAt: "desc" },
    });

    const year = new Date().getFullYear();
    const sequence = lastStudent
      ? parseInt(lastStudent.matricule.split("-").pop() || "0") + 1
      : 1;
    const matricule = `ELV-${year}-${sequence.toString().padStart(3, "0")}`;

    const student = await db.student.create({
      data: {
        matricule,
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        dateOfBirth: validatedData.dateOfBirth
          ? new Date(validatedData.dateOfBirth)
          : undefined,
        gender: validatedData.gender,
        classId: validatedData.classId,
        parentId: validatedData.parentId,
        notes: validatedData.notes,
        academicYearId: "current",
      },
    });

    return NextResponse.json(student, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Données invalides", details: (error as any).issues },
        { status: 400 }
      );
    }
    console.error("Erreur lors de la création de l'élève:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}