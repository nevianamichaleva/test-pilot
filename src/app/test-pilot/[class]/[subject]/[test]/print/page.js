import AdminGate from "@/components/AdminGate";
import { getTest } from "@/data/tests";
import { isTestSubjectLocked } from "@/lib/adminAccess";
import { SUBJECT_LABELS } from "@/lib/subjectLabels";
import Link from "next/link";

import PrintWorksheet from "./PrintWorksheet";

export async function generateMetadata({ params }) {
  const resolved = await params;
  const classNum = decodeURIComponent(resolved.class ?? "");
  const subject = decodeURIComponent(resolved.subject ?? "");
  const testSlug = decodeURIComponent(resolved.test ?? "");
  const testData = getTest(classNum, subject, testSlug);
  const subjectLabel = SUBJECT_LABELS[subject] ?? subject;

  if (!testData) {
    return {
      title: "Тестът не е намерен",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `Разпечатване: ${testData.title}`,
    description: `Вариант за разпечатване / PDF на теста ${testData.title} (${classNum}. клас, ${subjectLabel}).`,
    robots: { index: false, follow: false },
  };
}

export default async function TestPrintPage({ params }) {
  const resolved = await params;
  const classNum = decodeURIComponent(resolved.class ?? "");
  const subject = decodeURIComponent(resolved.subject ?? "");
  const testSlug = decodeURIComponent(resolved.test ?? "");
  const testData = getTest(classNum, subject, testSlug);
  const subjectLabel = SUBJECT_LABELS[subject] ?? subject;

  if (!testData) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ margin: 0 }}>Тестът не е намерен</h1>
          <p style={{ marginTop: 10 }}>
            <Link href="/test-pilot">Към тестовете</Link>
          </p>
        </div>
      </div>
    );
  }

  const content = (
    <PrintWorksheet
      classNum={classNum}
      subject={subject}
      subjectLabel={subjectLabel}
      testSlug={testSlug}
      title={testData.title}
      questions={testData.questions}
      gradeScale={Array.isArray(testData.gradeScale) ? testData.gradeScale : null}
    />
  );

  if (isTestSubjectLocked(subject) && !testData.publicAccess) {
    return (
      <AdminGate
        title="Достъп до разпечатването"
        description="Този тест е за влезли потребители. Без вход — с админска парола."
        allowLessonsEmail
      >
        {content}
      </AdminGate>
    );
  }

  return content;
}
