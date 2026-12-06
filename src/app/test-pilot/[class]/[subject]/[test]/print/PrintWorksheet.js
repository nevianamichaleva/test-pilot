"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import styles from "./print.module.css";

function getPoints(q) {
  const raw = q?.points;
  if (typeof raw === "number" && Number.isFinite(raw)) return raw;
  return 1;
}

function isTextQuestion(q) {
  return q?.type === "text" || q?.type === "rewrite";
}

function isMatchingQuestion(q) {
  return q?.type === "matching" && Array.isArray(q.pairs);
}

function isOrderingQuestion(q) {
  return q?.type === "ordering" && Array.isArray(q.items);
}

function getOptions(q) {
  if (Array.isArray(q?.options) && q.options.length) return q.options;
  const opts = [];
  if (q?.correct) opts.push(q.correct);
  if (q?.wrong1) opts.push(q.wrong1);
  if (q?.wrong2) opts.push(q.wrong2);
  if (q?.wrong3) opts.push(q.wrong3);
  return opts;
}

function answerText(q) {
  if (!q) return "—";
  if (isMatchingQuestion(q)) {
    return q.pairs.map(([a, b]) => `${a} → ${b}`).join("; ");
  }
  if (isOrderingQuestion(q)) {
    return q.items.filter(Boolean).join(" → ");
  }
  return String(q.correct ?? "—");
}

export default function PrintWorksheet({
  classNum,
  subject,
  subjectLabel,
  testSlug,
  title,
  questions,
  gradeScale,
}) {
  const [showKey, setShowKey] = useState(false);

  const totalPoints = useMemo(
    () => questions.reduce((sum, q) => sum + getPoints(q), 0),
    [questions]
  );

  const backHref = `/test-pilot/${encodeURIComponent(classNum)}/${encodeURIComponent(subject)}/${encodeURIComponent(testSlug)}`;

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <Link href={backHref} className={styles.link}>
            ← Към онлайн теста
          </Link>
          <Link href="/test-pilot" className={styles.link}>
            Всички тестове
          </Link>
        </div>
        <div className={styles.toolbarRight}>
          <button
            type="button"
            className={`${styles.btn} ${styles.btnSecondary}`}
            onClick={() => setShowKey((v) => !v)}
          >
            {showKey ? "Скрий ключа" : "Покажи ключа"}
          </button>
          <button
            type="button"
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={() => window.print()}
          >
            Разпечатай / PDF
          </button>
        </div>
      </div>

      <article className={styles.sheet}>
        <div className={styles.metaRow}>
          <div>
            <span className={styles.metaLabel}>Име</span>
            <div className={styles.metaField} />
          </div>
          <div>
            <span className={styles.metaLabel}>Клас / №</span>
            <div className={styles.metaField} />
          </div>
          <div>
            <span className={styles.metaLabel}>Дата</span>
            <div className={styles.metaField} />
          </div>
        </div>

        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>
          {classNum}. клас · {subjectLabel} · {questions.length} въпроса · макс. {totalPoints} т.
        </p>

        <p className={styles.hint}>
          Огради верния отговор при въпросите с избор. При попълване пиши ясно на линията.
          Работни самостоятелно.
        </p>

        {questions.map((q, index) => {
          const points = getPoints(q);
          const options = getOptions(q);
          return (
            <section key={index} className={styles.q}>
              <div className={styles.qHead}>
                <p className={styles.qText}>{q.q || `Въпрос ${index + 1}`}</p>
                <span className={styles.points}>{points} т.</span>
              </div>

              {typeof q.imageSrc === "string" && q.imageSrc ? (
                <div className={styles.imgWrap}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className={styles.img}
                    src={q.imageSrc}
                    alt={q.imageAlt || `Илюстрация към въпрос ${index + 1}`}
                  />
                </div>
              ) : null}

              {isMatchingQuestion(q) ? (
                <ul className={styles.options}>
                  {q.pairs.map(([left], i) => (
                    <li key={`${index}-m-${i}`} className={styles.option}>
                      {left} — ________________
                    </li>
                  ))}
                </ul>
              ) : isOrderingQuestion(q) ? (
                <ul className={styles.options}>
                  {q.items.map((item, i) => (
                    <li key={`${index}-o-${i}`} className={styles.option}>
                      ____ {item}
                    </li>
                  ))}
                </ul>
              ) : isTextQuestion(q) || options.length < 2 ? (
                <div className={points >= 3 ? styles.blankTall : styles.blank} />
              ) : (
                <ul className={styles.options}>
                  {options.map((opt, i) => (
                    <li key={`${index}-opt-${i}`} className={styles.option}>
                      {opt}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}

        {Array.isArray(gradeScale) && gradeScale.length > 0 ? (
          <section className={styles.scale}>
            <h2 className={styles.scaleTitle}>Скала за оценяване</h2>
            <ul className={styles.scaleList}>
              {gradeScale.map((row, i) => (
                <li key={`scale-${i}`}>
                  {row.label || `Оценка ${row.grade}`}: от {row.min} т.
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {showKey ? (
          <section className={styles.keyPage}>
            <h2 className={styles.keyTitle}>Ключ с верни отговори (за учителя)</h2>
            <ul className={styles.keyList}>
              {questions.map((q, index) => (
                <li key={`key-${index}`} className={styles.keyItem}>
                  <strong>{index + 1}.</strong> {answerText(q)}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </div>
  );
}
