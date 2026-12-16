"use client";

import { useMemo, useState } from "react";

import { renderLessonText } from "@/lib/lessonRichText";

import styles from "./LessonView.module.css";

const richStyles = {
  hl: styles.hl,
  quote: styles.quote,
  en: styles.en,
  metaphorLabel: styles.metaphorLabel,
};

function normalizeText(s) {
  return String(s ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[„“"']/g, "")
    .replace(/[–—]/g, "-");
}

function isAnswerCorrect(item, answer) {
  const user = normalizeText(answer);
  if (!user) return false;
  const accepted = Array.isArray(item.acceptedAnswers) ? item.acceptedAnswers : [];
  const candidates = [item.correct, ...accepted]
    .filter((x) => typeof x === "string" && x.trim())
    .map(normalizeText)
    .filter(Boolean);
  if (!candidates.length) return false;
  return candidates.some((c) => user === c || user.includes(c) || c.includes(user));
}

/**
 * Попълваеми упражнения в урок.
 * @param {{ items: Array<{ prompt: string, hint?: string, correct: string, acceptedAnswers?: string[], placeholder?: string }> }} props
 */
export default function LessonPractice({ items }) {
  const list = Array.isArray(items) ? items : [];
  const [answers, setAnswers] = useState(() => list.map(() => ""));
  const [checked, setChecked] = useState(() => list.map(() => false));

  const results = useMemo(
    () =>
      list.map((item, i) =>
        checked[i] ? (isAnswerCorrect(item, answers[i]) ? "ok" : "bad") : null
      ),
    [list, answers, checked]
  );

  const scored = results.filter(Boolean).length;
  const correctCount = results.filter((r) => r === "ok").length;

  if (!list.length) return null;

  return (
    <div className={styles.practiceBox}>
      <div className={styles.practiceHead}>
        <span className={styles.practiceHeadLabel}>Попълни</span>
        {scored > 0 ? (
          <span className={styles.practiceScore}>
            {correctCount}/{scored} верни
          </span>
        ) : null}
      </div>

      <ol className={styles.practiceList}>
        {list.map((item, i) => {
          const status = results[i];
          return (
            <li key={`${item.prompt}-${i}`} className={styles.practiceItem}>
              <div className={styles.practicePrompt}>
                {renderLessonText(item.prompt, richStyles)}
              </div>
              {item.hint ? (
                <p className={styles.practiceHint}>{renderLessonText(item.hint, richStyles)}</p>
              ) : null}
              <div className={styles.practiceRow}>
                <input
                  className={`${styles.practiceInput}${
                    status === "ok"
                      ? ` ${styles.practiceInputOk}`
                      : status === "bad"
                        ? ` ${styles.practiceInputBad}`
                        : ""
                  }`}
                  type="text"
                  value={answers[i]}
                  placeholder={item.placeholder || "Напиши отговора"}
                  aria-label={`Отговор ${i + 1}`}
                  onChange={(e) => {
                    const value = e.target.value;
                    setAnswers((prev) => {
                      const next = [...prev];
                      next[i] = value;
                      return next;
                    });
                    setChecked((prev) => {
                      if (!prev[i]) return prev;
                      const next = [...prev];
                      next[i] = false;
                      return next;
                    });
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      setChecked((prev) => {
                        const next = [...prev];
                        next[i] = true;
                        return next;
                      });
                    }
                  }}
                />
                <button
                  type="button"
                  className={styles.practiceCheck}
                  onClick={() =>
                    setChecked((prev) => {
                      const next = [...prev];
                      next[i] = true;
                      return next;
                    })
                  }
                >
                  Провери
                </button>
              </div>
              {status === "ok" ? (
                <p className={styles.practiceFeedbackOk}>Верен отговор!</p>
              ) : null}
              {status === "bad" ? (
                <p className={styles.practiceFeedbackBad}>
                  Опитай пак. Примерен отговор: {item.correct}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
