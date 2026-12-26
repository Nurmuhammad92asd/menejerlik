
export function shuffle(items) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

export function generateExam(...testBanks) {
  const unique = new Map();

  // Barcha testlar bazasini birlashtirish
  for (const test of testBanks.flat()) {
    if (
      !test.question ||
      !Array.isArray(test.options) ||
      test.options.length < 2 ||
      !Number.isInteger(test.correctIndex) ||
      test.correctIndex < 0 ||
      test.correctIndex >= test.options.length ||
      test.verified === false
    ) continue;

    const key = test.question
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();

    if (!unique.has(key)) {
      unique.set(key, test);
    }
  }

  const allTests = [...unique.values()];

  if (allTests.length < 30) {
    throw new Error(
      "Imtihon uchun kamida 30 ta tayyor test kerak."
    );
  }

  // Oldingi imtihondagi savollarni eslab qolish
  const previous = JSON.parse(
    localStorage.getItem("previousExam") || "[]"
  );

  const fresh = allTests.filter(
    t => !previous.includes(t.question)
  );

  const old = allTests.filter(
    t => previous.includes(t.question)
  );

  // Imkon qadar yangi savollarni tanlash
  const selected = [
    ...shuffle(fresh),
    ...shuffle(old)
  ].slice(0, 30);

  localStorage.setItem(
    "previousExam",
    JSON.stringify(selected.map(t => t.question))
  );

  // Javob variantlarini aralashtirish
  return shuffle(selected).map((test, index) => {
    const options = shuffle(
      test.options.map((text, i) => ({
        text,
        correct: i === test.correctIndex
      }))
    );

    return {
      ...test,
      id: index + 1,
      options: options.map(o => o.text),
      correctIndex: options.findIndex(o => o.correct)
    };
  });
}

export function calculateResult(tests, answers) {
  const correct = tests.filter(
    (test, i) => answers[i] === test.correctIndex
  ).length;

  return {
    total: tests.length,
    correct,
    incorrect: tests.length - correct,
    percentage: Math.round(
      correct / tests.length * 100
    )
  };
}
