export function scoreIssue({ bodyLength, comments, updatedAt, labels }) {
  let score = 50;

  if (bodyLength > 200) score += 15;
  else if (bodyLength < 50) score -= 20;

  if (comments <= 3) score += 10;
  else if (comments > 10) score -= 15;

  const days = (Date.now() - new Date(updatedAt).getTime()) / 86400000;
  if (days < 30) score += 15;
  else if (days > 180) score -= 20;

  if (labels.some((l) => /doc|typo/i.test(l))) score += 10;

  score = Math.max(0, Math.min(100, score));
  const fit = score >= 70 ? "great" : score >= 50 ? "good" : "okay";
  return { score, fit };
}