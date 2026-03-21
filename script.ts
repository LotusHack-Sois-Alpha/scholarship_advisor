export async function saveProfileAnalysis(
  formData: FormData,
) {
  const summary = formData.get("summary")?.toString() || "";
  const strengths = formData.getAll("strength").map(s => JSON.parse(s.toString()));
  const weaknesses = formData.getAll("weakness").map(w => JSON.parse(w.toString()));
  const recommendedActions = formData.getAll("recommendedAction").map(a => JSON.parse(a.toString()));

  try {
    await apiRequest("/profile/me", {
      method: "POST",
      body: JSON.stringify({
        aiAnalysisSummary: summary,
        aiAnalysisStrengths: strengths,
        aiAnalysisWeaknesses: weaknesses,
        aiAnalysisRecommendedActions: recommendedActions,
      }),
    });
    return { status: "success", message: "Analysis saved successfully." };
  } catch (err) {
    return { status: "error", message: err instanceof Error ? err.message : "Error saving analysis." };
  }
}
