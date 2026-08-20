import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Création des données de test...");

  const existingAdmin = await prisma.platformUser.findUnique({
    where: { email: "admin@ecolepay.sn" },
  });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("admin123", 12);

    const admin = await prisma.platformUser.create({
      data: {
        email: "admin@ecolepay.sn",
        passwordHash,
        name: "Administrateur",
        role: "platform_admin",
      },
    });

    console.log("✅ Admin créé:", admin.email);
  } else {
    console.log("ℹ️  Admin existe déjà");
  }

  const starterPlan = await prisma.plan.upsert({
    where: { id: "plan-starter" },
    update: {},
    create: {
      id: "plan-starter",
      name: "Starter",
      type: "starter",
      priceMonthly: 15000,
      priceYearly: 150000,
      maxStudents: 300,
      maxUsers: 5,
      features: ["students", "parents", "fees", "payments", "reports"],
    },
  });

  const businessPlan = await prisma.plan.upsert({
    where: { id: "plan-business" },
    update: {},
    create: {
      id: "plan-business",
      name: "Business",
      type: "business",
      priceMonthly: 30000,
      priceYearly: 300000,
      maxStudents: 1000,
      maxUsers: 15,
      features: ["students", "parents", "fees", "payments", "reports", "notifications", "sms"],
    },
  });

  const enterprisePlan = await prisma.plan.upsert({
    where: { id: "plan-enterprise" },
    update: {},
    create: {
      id: "plan-enterprise",
      name: "Enterprise",
      type: "enterprise",
      priceMonthly: 75000,
      priceYearly: 750000,
      maxStudents: 999999,
      maxUsers: 999,
      features: ["students", "parents", "fees", "payments", "reports", "notifications", "sms", "api", "support"],
    },
  });

  console.log("✅ Plans créés:", starterPlan.name, businessPlan.name, enterprisePlan.name);

  console.log("\n📋 Données de test créées avec succès !");
  console.log("\n🔑 Identifiants de connexion :");
  console.log("   Email: admin@ecolepay.sn");
  console.log("   Mot de passe: admin123");
}

main()
  .catch((e) => {
    console.error("❌ Erreur:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });