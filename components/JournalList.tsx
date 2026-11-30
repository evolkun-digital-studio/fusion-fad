"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import ArticleCard from "./ArticleCard";
import { categories, type Article } from "@/lib/data";

const ease = [0.16, 1, 0.3, 1] as const;

export default function JournalList({ articles }: { articles: Article[] }) {
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? articles : articles.filter((a) => a.category === filter);

  return (
    <section className="container section" style={{ paddingTop: 0 }}>
      <div className="filters" style={{ marginTop: 0, marginBottom: "3.5rem" }}>
        {["All", ...categories].map((c) => (
          <button key={c} className={`chip ${filter === c ? "active" : ""}`} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>
      <LayoutGroup>
        <motion.div layout className="list">
          <AnimatePresence mode="popLayout">
            {list.map((a, i) => (
              <motion.div
                key={a.slug}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.9, ease, delay: i * 0.05 }}
              >
                <ArticleCard a={a} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </section>
  );
}
