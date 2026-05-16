import { useCallback, useEffect, useState } from "react";
import { supabase, type Lesson } from "@/lib/supabase";
import LessonCard from "@/components/LessonCard";
import LessonModal from "@/components/LessonModal";

export default function App() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState<Lesson | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from("dulieuhoahoc")
      .select("id,title,content,sort_order,created_at")
      .order("sort_order", { ascending: true });
    if (error) setError(error.message);
    else setLessons((data ?? []) as Lesson[]);
    setLoading(false);
  }, []);

  // Initial + tab visibility + page show reload (no stale cache)
  useEffect(() => {
    load();
    const onVis = () => document.visibilityState === "visible" && load();
    const onShow = () => load();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pageshow", onShow);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pageshow", onShow);
    };
  }, [load]);

  // Realtime auto-update
  useEffect(() => {
    const channel = supabase
      .channel("dulieuhoahoc-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "dulieuhoahoc" },
        () => load()
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [load]);

  // Refresh modal content if currently-open lesson changes
  useEffect(() => {
    if (!active) return;
    const fresh = lessons.find((l) => l.id === active.id);
    if (fresh && fresh !== active) setActive(fresh);
  }, [lessons, active]);

  return (
    <div className="container">
      <header className="header">
        <div className="brand">⚡ NEON CHEMISTRY</div>
        <nav style={{ color: "var(--muted)", fontFamily: "Orbitron", letterSpacing: 2, fontSize: 12 }}>
          HÓA HỌC 11 · CYBERPUNK EDITION
        </nav>
      </header>

      <section className="hero">
        <h1>Bảng Bài Học Tương Tác</h1>
        <p>Dữ liệu trực tiếp từ Lovable Cloud — tự cập nhật theo thời gian thực.</p>
      </section>

      <h2 className="section-title">// LESSONS</h2>

      {loading && <div className="state">⏳ Đang tải dữ liệu từ Cloud…</div>}
      {error && <div className="state" style={{ color: "#ff6b9a" }}>❌ {error}</div>}
      {!loading && !error && lessons.length === 0 && (
        <div className="state">Chưa có bài học nào trong bảng dulieuhoahoc.</div>
      )}

      <div className="lesson-grid">
        {lessons.map((l, i) => (
          <LessonCard key={l.id} lesson={l} index={i + 1} onOpen={setActive} />
        ))}
      </div>

      <LessonModal
        lesson={active}
        index={active ? lessons.findIndex((x) => x.id === active.id) + 1 : undefined}
        onClose={() => setActive(null)}
      />
    </div>
  );
}
