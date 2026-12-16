// Pengganti macro actionFields Muse untuk website: atribut input yang sama
// (maxLength dari skema server Space) tanpa mengubah file UI.
const MAX: Record<string, Record<string, number>> = {
  sendChatMessage: { text: 2000 },
  saveAssessment: { name: 60, goal: 200 },
  updateProfile: { name: 60, goal: 200 },
  addAiKey: { apiKey: 300 },
  setMissionDone: { note: 500 },
  saveDraft: { title: 120, opening: 6000, body: 16000, closing: 6000 },
  logSession: { topic: 200, strength: 500, improvement: 500, transcript: 20000 },
};

export function actionFields<T>(): {
  [K in keyof T]: Record<string, { maxLength?: number }>;
} {
  return new Proxy(
    {},
    {
      get: (_t, action: string) =>
        new Proxy(
          {},
          {
            get: (_t2, field: string) => {
              const maxLength = MAX[action]?.[field];
              return maxLength ? { maxLength } : {};
            },
          },
        ),
    },
  ) as { [K in keyof T]: Record<string, { maxLength?: number }> };
}
