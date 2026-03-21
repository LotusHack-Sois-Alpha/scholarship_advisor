/**
 * Example prompt builder for a specific feature.
 * Keep each feature's prompts structured in their own file.
 */
export const buildFeatureXPrompt = (contextData: string) => {
  return `Act as a scholarship advisor. Use the following context:
${contextData}

Provide your recommendation:`;
};
