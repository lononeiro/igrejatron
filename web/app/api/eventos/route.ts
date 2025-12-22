export const runtime = "nodejs";

import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// ==========================
// LISTAR EVENTOS
// ==========================
export async function GET() {
  try {
    const eventos = await prisma.evento.findMany({
      orderBy: {
        date: "asc", // CONFIRA SE EXISTE NO schema.prisma
      },
    });

    return NextResponse.json(eventos);
  } catch (error) {
    console.error("Erro ao listar eventos:", error);
    return NextResponse.json(
      { error: "Erro ao buscar eventos" },
      { status: 500 }
    );
  }
}

// ==========================
// CRIAR EVENTO
// ==========================
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validação básica
    if (!body.title || !body.date) {
      return NextResponse.json(
        { error: "Título e data são obrigatórios" },
        { status: 400 }
      );
    }

    // Ajuste de fuso horário (date input)
    const dataAjustada = new Date(`${body.date}T12:00:00Z`);

    const novoEvento = await prisma.evento.create({
      data: {
        title: body.title,
        date: dataAjustada,
        backgroundColor: body.backgroundColor || "#1e3a8a",
        textColor: "#ffffff",
        description: body.description || "",
      },
    });

    return NextResponse.json(novoEvento, { status: 201 });
  } catch (error: any) {
    console.error("ERRO CRÍTICO NO PRISMA:", error);

    return NextResponse.json(
      {
        error: "Erro interno",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

