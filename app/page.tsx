"use client";

import { useState } from "react";
import React from "react";

interface Discipline {
    name: string;
    course: string;
    sem: string;
}

interface Teacher {
    id: number;
    name: string;
    disciplines: Discipline[];
}

interface FormState {
    name: string;
    subject: string;
    message: string;
}

interface ModalState extends FormState {
    teacher: string;
}

type Page = "home" | number;

const TEACHERS: Teacher[] = [
    {
        id: 1,
        name: "Rodolfo",
        disciplines: [
            { name: "Estruturas de Dados", course: "Ciência da Computação", sem: "3º Semestre" },
            { name: "Algoritmos e Programação", course: "Sistemas de Informação", sem: "1º Semestre" },
            { name: "Engenharia de Software", course: "Ciência da Computação", sem: "5º Semestre" },
        ],
    },
    {
        id: 2,
        name: "Andre",
        disciplines: [
            { name: "Cálculo Diferencial", course: "Engenharia Elétrica", sem: "1º Semestre" },
            { name: "Álgebra Linear", course: "Ciência da Computação", sem: "2º Semestre" },
            { name: "Probabilidade e Estatística", course: "Administração", sem: "4º Semestre" },
        ],
    },
    {
        id: 3,
        name: "Alvaro",
        disciplines: [
            { name: "Design de Interface (UI)", course: "Design Digital", sem: "2º Semestre" },
            { name: "Experiência do Usuário (UX)", course: "Sistemas de Informação", sem: "6º Semestre" },
            { name: "Fundamentos do Design", course: "Publicidade e Propaganda", sem: "1º Semestre" },
        ],
    },
];

const empty: FormState = { name: "", subject: "", message: "" };

export default function App(): React.JSX.Element {
    const [page, setPage] = useState<Page>("home");
    const [form, setForm] = useState<FormState>(empty);
    const [modal, setModal] = useState<ModalState | null>(null);

    const teacher = TEACHERS.find((t) => t.id === page);

    const navigate = (p: Page): void => {
        setPage(p);
        setForm(empty);
    };

    const submit = (): void => {
        if (!form.name || !form.subject || !form.message) {
            alert("Preencha todos os campos.");
            return;
        }
        if (teacher) setModal({ ...form, teacher: teacher.name });
    };

    const closeModal = (): void => {
        setModal(null);
        setForm(empty);
    };

    return (
        <div style={{ fontFamily: "sans-serif", maxWidth: 700, margin: "0 auto", padding: "24px 16px" }}>
            {/* Nav */}
            <nav style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32, borderBottom: "1px solid #ddd", paddingBottom: 12 }}>
                {(["home", ...TEACHERS.map((t) => t.id)] as Page[]).map((p) => (
                    <button
                        key={String(p)}
                        onClick={() => navigate(p)}
                        style={{
                            padding: "6px 14px", borderRadius: 4, border: "1px solid #ccc", cursor: "pointer",
                            background: page === p ? "#1a73e8" : "white",
                            color: page === p ? "white" : "#333",
                            fontWeight: page === p ? 600 : 400,
                        }}
                    >
                        {p === "home" ? "Início" : TEACHERS.find((t) => t.id === p)?.name}
                    </button>
                ))}
            </nav>

            {/* Home */}
            {page === "home" && (
                <div>
                    <h1 style={{ marginBottom: 8 }}>Portal dos Professores</h1>
                    <p style={{ color: "#555", marginBottom: 24 }}>
                        Selecione um professor no menu para ver suas disciplinas e entrar em contato.
                    </p>
                    <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                        {TEACHERS.map((t) => (
                            <li key={t.id}>
                                <button
                                    onClick={() => navigate(t.id)}
                                    style={{ width: "100%", textAlign: "left", padding: "14px 16px", border: "1px solid #ddd", borderRadius: 6, cursor: "pointer", background: "white", fontSize: 15 }}
                                >
                                    {t.name}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Teacher page */}
            {teacher && (
                <div>
                    <h2 style={{ marginBottom: 20 }}>Prof. {teacher.name}</h2>

                    <h3 style={{ marginBottom: 10, color: "#444" }}>Disciplinas</h3>
                    <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 32 }}>
                        <thead>
                            <tr style={{ background: "#f5f5f5", textAlign: "left" }}>
                                <th style={th}>Disciplina</th>
                                <th style={th}>Curso</th>
                                <th style={th}>Semestre</th>
                            </tr>
                        </thead>
                        <tbody>
                            {teacher.disciplines.map((d, i) => (
                                <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                                    <td style={td}>{d.name}</td>
                                    <td style={td}>{d.course}</td>
                                    <td style={td}>{d.sem}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <h3 style={{ marginBottom: 14, color: "#444" }}>Entrar em Contato</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        <input
                            style={inputStyle}
                            placeholder="Nome do aluno"
                            value={form.name}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, name: e.target.value })}
                        />
                        <input
                            style={inputStyle}
                            placeholder="Assunto"
                            value={form.subject}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, subject: e.target.value })}
                        />
                        <textarea
                            style={{ ...inputStyle, minHeight: 100, resize: "vertical" }}
                            placeholder="Mensagem"
                            value={form.message}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setForm({ ...form, message: e.target.value })}
                        />
                        <button
                            onClick={submit}
                            style={{ padding: "10px 20px", background: "#1a73e8", color: "white", border: "none", borderRadius: 4, cursor: "pointer", fontWeight: 600, alignSelf: "flex-start" }}
                        >
                            Enviar
                        </button>
                    </div>
                </div>
            )}

            {/* Modal */}
            {modal && (
                <div
                    style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 }}
                    onClick={closeModal}
                >
                    <div
                        style={{ background: "white", borderRadius: 8, padding: 28, width: "min(460px, 90vw)", boxShadow: "0 8px 32px rgba(0,0,0,0.15)" }}
                        onClick={(e: React.MouseEvent) => e.stopPropagation()}
                    >
                        <h3 style={{ marginBottom: 16 }}>✅ Mensagem enviada para Prof. {modal.teacher}</h3>
                        <p><strong>Aluno:</strong> {modal.name}</p>
                        <p style={{ marginTop: 6 }}><strong>Assunto:</strong> {modal.subject}</p>
                        <p style={{ marginTop: 6 }}><strong>Mensagem:</strong> {modal.message}</p>
                        <button
                            onClick={closeModal}
                            style={{ marginTop: 20, padding: "8px 18px", background: "#1a73e8", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}
                        >
                            Fechar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

const th: React.CSSProperties = { padding: "10px 12px", fontWeight: 600, fontSize: 13, color: "#555" };
const td: React.CSSProperties = { padding: "10px 12px", fontSize: 14 };
const inputStyle: React.CSSProperties = { padding: "9px 12px", border: "1px solid #ccc", borderRadius: 4, fontSize: 14, fontFamily: "sans-serif", width: "100%" };