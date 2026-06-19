"use client";

import * as React from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  ArrowLeft,
  Play,
  FileText,
  HelpCircle,
  CheckCircle2,
  Circle,
  Clock,
  Star,
  Award,
  Download,
  Bot,
  Heart,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { courses } from "@/lib/mock-data";
import type { Lesson } from "@/types";

const lessonIcon = { video: Play, text: FileText, quiz: HelpCircle };

export default function CourseDetailPage() {
  const params = useParams();
  const course = courses.find((c) => c.id === params.id);
  const { toast } = useToast();
  const [active, setActive] = React.useState<Lesson | null>(
    course?.modules[0]?.lessons[0] ?? null,
  );

  if (!course) return notFound();

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedLessons = course.modules.reduce(
    (acc, m) => acc + m.lessons.filter((l) => l.completed).length,
    0,
  );

  return (
    <div>
      <Link
        href="/courses"
        className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Voltar aos cursos
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Hero / player */}
          <Card className="overflow-hidden">
            <div
              className={`relative flex aspect-video items-center justify-center bg-gradient-to-br ${course.cover}`}
            >
              <button
                onClick={() => toast({ title: "A reproduzir (demo)", description: active?.title })}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white/25 backdrop-blur transition-transform hover:scale-110"
              >
                <Play className="h-7 w-7 fill-white text-white" />
              </button>
              <Badge tone="muted" className="absolute left-4 top-4 bg-black/30 text-white">
                {active?.type === "video" ? "Vídeo" : active?.type === "quiz" ? "Quiz" : "Leitura"}
              </Badge>
            </div>
            <CardContent>
              <h1 className="text-xl font-bold">{active?.title ?? course.title}</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Conteúdo de demonstração. Em produção, esta aula carrega o vídeo ou texto real, com
                acompanhamento de progresso e quizzes interativos.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  onClick={() =>
                    toast({ title: "Aula marcada como concluída! +50 XP 🎉" })
                  }
                >
                  <CheckCircle2 className="h-4 w-4" /> Marcar como concluída
                </Button>
                <Link href="/ai">
                  <Button variant="outline">
                    <Bot className="h-4 w-4" /> Perguntar à IA sobre esta aula
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  onClick={() => toast({ title: "Download iniciado (demo)" })}
                >
                  <Download className="h-4 w-4" /> Recursos
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">As minhas notas</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea placeholder="Escreve aqui as tuas notas sobre esta aula..." />
              <Button
                size="sm"
                className="mt-3"
                onClick={() => toast({ title: "Nota guardada (demo)" })}
              >
                Guardar nota
              </Button>
            </CardContent>
          </Card>

          {/* About */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Sobre este curso</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{course.description}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <span className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-warning text-warning" /> {course.rating} ·{" "}
                  {course.students} alunos
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> {course.durationHours}h
                </span>
                {course.certificate && (
                  <span className="flex items-center gap-1.5">
                    <Award className="h-4 w-4 text-primary" /> Certificado
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Formador: <span className="font-medium text-foreground">{course.instructor}</span>
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar: curriculum */}
        <div className="space-y-4">
          <Card>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">O teu progresso</p>
                  <p className="text-xs text-muted-foreground">
                    {completedLessons} de {totalLessons} aulas
                  </p>
                </div>
                <button
                  className="text-muted-foreground hover:text-danger"
                  onClick={() => toast({ title: course.favorite ? "Removido dos favoritos" : "Adicionado aos favoritos ❤️" })}
                  aria-label="Favorito"
                >
                  <Heart className={course.favorite ? "h-5 w-5 fill-danger text-danger" : "h-5 w-5"} />
                </button>
              </div>
              <Progress value={course.progress} className="mt-3" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Conteúdo do curso</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {course.modules.map((mod, mi) => (
                <div key={mod.id}>
                  <p className="mb-2 text-sm font-semibold">
                    Módulo {mi + 1}: {mod.title}
                  </p>
                  <div className="space-y-1">
                    {mod.lessons.map((lesson) => {
                      const Icon = lessonIcon[lesson.type];
                      const isActive = active?.id === lesson.id;
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => setActive(lesson)}
                          className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left text-sm transition-colors ${
                            isActive ? "border-primary bg-primary/5" : "border-transparent hover:bg-muted"
                          }`}
                        >
                          {lesson.completed ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                          ) : (
                            <Circle className="h-4 w-4 shrink-0 text-muted-foreground" />
                          )}
                          <span className="flex-1 truncate">{lesson.title}</span>
                          <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                          <span className="shrink-0 text-xs text-muted-foreground">
                            {lesson.duration}m
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
