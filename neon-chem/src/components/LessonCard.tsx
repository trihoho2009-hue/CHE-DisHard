import type { Lesson } from "@/lib/supabase";

type Props = { lesson: Lesson; index: number; onOpen: (l: Lesson) => void };

function stripHtml(s: string | null) {
  if (!s) return "";
  return s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export default function LessonCard({ lesson, index, onOpen }: Props) {
  const preview = stripHtml(lesson.content).slice(0, 180);
  return (
    <article
      className="lesson-card"
      tabIndex={0}
      onClick={() => onOpen(lesson)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onOpen(lesson)}
    >
      <div className="lesson-num">BÀI {String(index).padStart(2, "0")}</div>
      <h3>📖 {lesson.title}</h3>
      <p>{preview}{preview.length >= 180 ? "…" : ""}</p>
      <span className="lesson-more">› Xem thêm</span>
    </article>
  );
}
