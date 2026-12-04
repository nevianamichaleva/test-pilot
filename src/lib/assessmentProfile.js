/**
 * Оценъчни (психологически / профилни) тестове: точки по скали → заключение.
 * Няма верни/грешни отговори.
 */

/**
 * @param {unknown} opt
 * @returns {string}
 */
export function assessmentOptionText(opt) {
  if (typeof opt === "string") return opt.trim();
  if (!opt || typeof opt !== "object") return "";
  const raw = opt.label ?? opt.text ?? opt.value;
  return typeof raw === "string" ? raw.trim() : String(raw ?? "").trim();
}

/**
 * @param {string} a
 * @param {string} b
 */
function sameAnswer(a, b) {
  return String(a ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ") ===
    String(b ?? "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
}

/**
 * @param {object} question
 * @param {string} answer
 * @returns {Record<string, number>}
 */
export function scoresForAnswer(question, answer) {
  /** @type {Record<string, number>} */
  const out = {};
  if (!question || typeof answer !== "string" || !answer.trim()) return out;
  const options = Array.isArray(question.options) ? question.options : [];
  for (const opt of options) {
    if (!sameAnswer(assessmentOptionText(opt), answer)) continue;
    const scores =
      opt && typeof opt === "object" && opt.scores && typeof opt.scores === "object"
        ? opt.scores
        : null;
    if (!scores) return out;
    for (const [scaleId, raw] of Object.entries(scores)) {
      const n = Number(raw);
      if (!Number.isFinite(n) || !scaleId) continue;
      out[scaleId] = (out[scaleId] || 0) + n;
    }
    return out;
  }
  return out;
}

/**
 * @param {object[]} questions
 * @param {Map<string, string>|Record<string, string>} answersByQIndex
 *   Map/object: question index (number or "0") → selected option text
 * @param {{
 *   scales?: { id: string, label?: string, emoji?: string }[],
 *   profiles?: Record<string, { title?: string, summary?: string, tips?: string[] }>,
 *   closeMargin?: number,
 * }} [config]
 */
export function computeAssessmentProfile(questions, answersByQIndex, config = {}) {
  const scales = Array.isArray(config.scales) ? config.scales.filter((s) => s?.id) : [];
  const scaleIds = scales.map((s) => String(s.id));
  /** @type {Record<string, number>} */
  const totals = {};
  for (const id of scaleIds) totals[id] = 0;

  const list = Array.isArray(questions) ? questions : [];
  const getAnswer = (i) => {
    if (answersByQIndex instanceof Map) {
      return answersByQIndex.get(String(i)) ?? answersByQIndex.get(i);
    }
    if (answersByQIndex && typeof answersByQIndex === "object") {
      return answersByQIndex[String(i)] ?? answersByQIndex[i];
    }
    return undefined;
  };

  let answered = 0;
  for (let i = 0; i < list.length; i += 1) {
    const ans = getAnswer(i);
    if (typeof ans !== "string" || !ans.trim()) continue;
    answered += 1;
    const delta = scoresForAnswer(list[i], ans);
    for (const [id, n] of Object.entries(delta)) {
      totals[id] = (totals[id] || 0) + n;
      if (!scaleIds.includes(id)) scaleIds.push(id);
    }
  }

  const ranked = scaleIds
    .map((id) => {
      const meta = scales.find((s) => s.id === id) || { id, label: id };
      return {
        id,
        label: meta.label || id,
        emoji: meta.emoji || "",
        score: Number(totals[id]) || 0,
      };
    })
    .sort((a, b) => b.score - a.score || a.label.localeCompare(b.label, "bg"));

  const margin =
    typeof config.closeMargin === "number" && Number.isFinite(config.closeMargin)
      ? Math.max(0, config.closeMargin)
      : 1;

  const top = ranked[0];
  const second = ranked[1];
  const isMixed =
    Boolean(top && second) &&
    top.score > 0 &&
    second.score > 0 &&
    top.score - second.score <= margin;

  const profiles = config.profiles && typeof config.profiles === "object" ? config.profiles : {};
  const primaryIds = isMixed ? [top.id, second.id] : top?.score > 0 ? [top.id] : [];
  const profileKey = isMixed ? "mixed" : primaryIds[0] || "mixed";
  const profile = profiles[profileKey] || profiles.mixed || {};

  const styleLabels = primaryIds
    .map((id) => ranked.find((r) => r.id === id)?.label || id)
    .filter(Boolean);
  const stylesText = styleLabels.join(" и ");

  const title =
    typeof profile.title === "string" && profile.title.trim()
      ? profile.title.trim()
      : isMixed
        ? `Смесен стил: ${stylesText}`
        : styleLabels[0]
          ? `${styleLabels[0]} стил на учене`
          : "Твоят стил на учене";

  const summaryTemplate =
    typeof profile.summary === "string" && profile.summary.trim()
      ? profile.summary.trim()
      : isMixed
        ? `Най-силни са страните ти в ${stylesText}. Комбинирай подходите според задачата.`
        : stylesText
          ? `Водещият ти стил е ${stylesText}.`
          : "Отговори на въпросите, за да видиш заключението.";

  const summary = summaryTemplate.replaceAll("{styles}", stylesText || "няколко стила");

  const tips = Array.isArray(profile.tips)
    ? profile.tips.map((t) => String(t).trim()).filter(Boolean)
    : [];

  const maxScore = ranked.reduce((m, r) => Math.max(m, r.score), 0);

  return {
    answered,
    totalQuestions: list.length,
    totals,
    ranked,
    primaryIds,
    isMixed,
    profileKey,
    title,
    summary,
    tips,
    maxScore,
    display: title,
  };
}
