import { useEffect } from "react";
import type { Lesson } from "@/lib/supabase";

type Props = { lesson: Lesson | null; index?: number; onClose: () => void };

export default function LessonModal({ lesson, index, onClose }: Props) {
  useEffect(() => {
    if (!lesson) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lesson, onClose]);

  if (!lesson) return null;

  return (
    <div className="lm-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lm-card" onClick={(e) => e.stopPropagation()}>
        <button className="lm-close" onClick={onClose} aria-label="Đóng">×</button>
        <div className="lm-num">BÀI {String(index ?? lesson.sort_order).padStart(2, "0")}</div>
        <h2 className="lm-title">📖 {lesson.title}</h2>
        <div className="lm-divider" />
        <div
          className="lm-body"
          dangerouslySetInnerHTML={{ __html: lesson.content ?? "<em>Chưa có nội dung</em>" }}
        />
      </div>
    </div>
  );
}
