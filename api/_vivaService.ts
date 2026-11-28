import { GenerateContentResponse, GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const PRIMARY_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-3.1-flash-lite';

export type VivaLanguage = 'english' | 'hindi' | 'hinglish';

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export interface ApiRequestLike {
  method?: string;
  body?: unknown;
}

export interface ApiResponseLike {
  status: (code: number) => ApiResponseLike;
  json: (data: unknown) => unknown;
  setHeader?: (name: string, value: string) => void;
  end?: () => void;
}

export function getRequestBody(req: ApiRequestLike): Record<string, unknown> {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      const parsed: unknown = JSON.parse(req.body);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  if (typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  return {};
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new HttpError(
      500,
      'GEMINI_API_KEY is not configured. Add GEMINI_API_KEY in Vercel Project Settings > Environment Variables (or AI Studio Settings > Secrets) and redeploy.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getLanguageInstruction(language: VivaLanguage): string {
  switch (language) {
    case 'hindi':
      return 'Respond strictly in natural, clear academic Hindi written in Devanagari script (हिन्दी). Keep technical terms accurate (you may retain standard scientific symbols/terms in Devanagari or standard form where natural for Indian college vivas).';
    case 'hinglish':
      return 'Respond strictly in conversational Indian college Hinglish written in Latin/Roman script (a natural classroom blend of Hindi and English, e.g., "Ohm\'s law kya kehta hai aur iski condition kya hai?"). Do not use Devanagari script.';
    case 'english':
    default:
      return 'Respond strictly in crisp, clear Indian academic English suitable for a college viva examiner.';
  }
}

function getErrorStatus(err: unknown): number {
  if (typeof err === 'object' && err !== null && 'status' in err) {
    return Number((err as { status?: number }).status) || 0;
  }
  return 0;
}

async function callWithRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const status = getErrorStatus(err);
      const isTransient = status === 500 || status === 503 || status === 504 || status === 0;
      if (!isTransient || attempt === maxRetries) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * Math.pow(2, attempt)));
    }
  }
  throw lastError;
}

async function generateJsonWithFallback(
  ai: GoogleGenAI,
  contents: string,
  config: {
    systemInstruction: string;
    responseSchema: Record<string, unknown>;
  }
): Promise<GenerateContentResponse> {
  try {
    return await callWithRetry(() =>
      ai.models.generateContent({
        model: PRIMARY_MODEL,
        contents,
        config: {
          systemInstruction: config.systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: config.responseSchema,
        },
      })
    );
  } catch (primaryErr: unknown) {
    const status = getErrorStatus(primaryErr);
    const msg = primaryErr instanceof Error ? primaryErr.message : '';
    const shouldFallback =
      status === 429 ||
      status === 404 ||
      msg.includes('RESOURCE_EXHAUSTED') ||
      msg.includes('NOT_FOUND');

    if (!shouldFallback) {
      throw primaryErr;
    }

    return callWithRetry(() =>
      ai.models.generateContent({
        model: FALLBACK_MODEL,
        contents,
        config: {
          systemInstruction: config.systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: config.responseSchema,
        },
      })
    );
  }
}

export function formatApiError(err: unknown): { status: number; message: string } {
  if (err instanceof HttpError) {
    return { status: err.status, message: err.message };
  }

  const rawMessage = err instanceof Error ? err.message : 'Unexpected server error.';
  const status = getErrorStatus(err) || 500;

  if (status === 403 || rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      message:
        'API key authentication failed. Please verify your GEMINI_API_KEY in Settings > Secrets (or Vercel Environment Variables).',
    };
  }
  if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message:
        'Gemini API quota limit reached. Wait a moment and retry, or select a billing-enabled API key in Settings > Secrets.',
    };
  }
  if (rawMessage.includes('GEMINI_API_KEY is not configured')) {
    return {
      status: 500,
      message: rawMessage,
    };
  }
  return {
    status: status >= 400 && status < 600 ? status : 500,
    message: rawMessage || 'Could not reach the examiner service. Please try again.',
  };
}

function sanitizeNotes(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/\r\n/g, '\n').trim().slice(0, 30000);
}

function parseLanguage(raw: unknown): VivaLanguage {
  if (raw === 'hindi' || raw === 'hinglish' || raw === 'english') {
    return raw;
  }
  return 'english';
}

function parseJsonSafe<T>(text: string | undefined, fallbackError: string): T {
  if (!text) {
    throw new Error(fallbackError);
  }
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '');
  return JSON.parse(cleaned) as T;
}

export const MIN_QUESTION_COUNT = 1;
export const MAX_QUESTION_COUNT = 50;

function parseQuestionCount(raw: unknown): number {
  if (raw === undefined) {
    return 5;
  }
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw) || !Number.isInteger(raw)) {
      throw new HttpError(400, 'Question count must be a positive whole number between 1 and 50.');
    }
    if (raw < MIN_QUESTION_COUNT || raw > MAX_QUESTION_COUNT) {
      throw new HttpError(
        400,
        `Question count must be between ${MIN_QUESTION_COUNT} and ${MAX_QUESTION_COUNT}.`
      );
    }
    return raw;
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!/^\d+$/.test(trimmed)) {
      throw new HttpError(400, 'Question count must be a positive whole number between 1 and 50.');
    }
    const parsed = Number.parseInt(trimmed, 10);
    if (!Number.isInteger(parsed) || parsed < MIN_QUESTION_COUNT || parsed > MAX_QUESTION_COUNT) {
      throw new HttpError(
        400,
        `Question count must be between ${MIN_QUESTION_COUNT} and ${MAX_QUESTION_COUNT}.`
      );
    }
    return parsed;
  }
  throw new HttpError(400, 'Question count must be a positive whole number between 1 and 50.');
}

const CANONICAL_TYPES = ['Definition', 'Why / How', 'Formula', 'Application', 'What-if'] as const;

export async function generateQuestionsService(body: Record<string, unknown>) {
  const notes = sanitizeNotes(body.notes);
  const language = parseLanguage(body.language);
  const questionCount = parseQuestionCount(body.questionCount);
  const subjectName =
    typeof body.subjectName === 'string' ? body.subjectName.trim().slice(0, 120) : '';

  if (notes.length < 40) {
    throw new HttpError(
      400,
      'Please provide at least 40 characters of study notes so the examiner can prepare valid questions.'
    );
  }

  const ai = getGeminiClient();
  const langRule = getLanguageInstruction(language);

  interface RawQuestionItem {
    id: number;
    type: string;
    difficulty: number;
    topic: string;
    question: string;
    expectedPoints: string[];
  }

  interface RawGenerated {
    subjectTitle: string;
    questions: RawQuestionItem[];
  }

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      subjectTitle: {
        type: Type.STRING,
        description: 'A short 2-6 word English title summarizing the study notes subject.',
      },
      questions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.INTEGER },
            type: {
              type: Type.STRING,
              description: 'One of: Definition, Why / How, Formula, Application, What-if',
            },
            difficulty: { type: Type.INTEGER },
            topic: {
              type: Type.STRING,
              description: 'Short 2-4 word English topic label from the notes.',
            },
            question: {
              type: Type.STRING,
              description: 'Short viva question (maximum 20 words) in the requested language.',
            },
            expectedPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ['id', 'type', 'difficulty', 'topic', 'question', 'expectedPoints'],
        },
      },
    },
    required: ['subjectTitle', 'questions'],
  };

  const collected: RawQuestionItem[] = [];
  const seenQuestions = new Set<string>();
  let resolvedSubjectTitle = subjectName || 'Study Notes Viva';

  // Generate in reliable batches (max 25 per call) so even 50-question requests return exact counts cleanly
  const MAX_BATCH_SIZE = 25;
  let attempts = 0;
  const maxAttempts = 4;

  while (collected.length < questionCount && attempts < maxAttempts) {
    attempts += 1;
    const remaining = questionCount - collected.length;
    const batchCount = Math.min(remaining, MAX_BATCH_SIZE);
    const startIdx = collected.length;

    const plannedSequence = Array.from({ length: batchCount }, (_, i) => {
      const globalIdx = startIdx + i;
      const type = CANONICAL_TYPES[globalIdx % CANONICAL_TYPES.length];
      const difficulty =
        questionCount === 1
          ? 1
          : Math.min(5, Math.max(1, Math.floor((globalIdx * 5) / questionCount) + 1));
      return `Q${globalIdx + 1}: type="${type}", difficulty=${difficulty}`;
    }).join('; ');

    const alreadyAskedBlock =
      collected.length > 0
        ? `\nALREADY GENERATED QUESTIONS (DO NOT REPEAT OR PARAPHRASE THESE — cover fresh angles/sub-concepts from the notes):\n${collected
            .map((q, i) => `${i + 1}. ${q.question}`)
            .join('\n')}\n`
        : '';

    const subjectContextLine = subjectName
      ? `Subject Context: ${subjectName} (ensure all viva questions use accurate ${subjectName} terminology grounded in the notes).`
      : 'Identify the subject strictly from the study notes.';

    const expectedPointsGuidance =
      questionCount > 15
        ? 'Keep "expectedPoints" as 1-2 ultra-short key facts (under 10 words each) so output stays crisp.'
        : 'Keep "expectedPoints" as 2-3 short key facts from the notes that a strong answer should cover.';

    const prompt = `
You are an experienced, fair Indian college viva examiner conducting a ${questionCount}-question oral examination.
${subjectContextLine}

STRICT RULES:
1. Generate EXACTLY ${batchCount} distinct, non-repetitive questions grounded EXCLUSIVELY in the STUDY NOTES provided below. Do NOT introduce facts, equations, or concepts that are not present in the notes.
2. Each question MUST be short, crisp, and oral-friendly: MAXIMUM 20 WORDS per question. Count carefully and never exceed 20 words.
3. Follow this exact sequence of question types and progressive difficulty (1 = foundational -> 5 = deep probing):
   ${plannedSequence}
   Type guide:
   - "Definition": core definition, property, or fundamental concept from the notes.
   - "Why / How": why something happens, trade-off, or how a mechanism/process in the notes works.
   - "Formula": specific formula, law, syntax, rule, complexity, or quantitative relation present in the notes.
   - "Application": practical use case, real-world scenario, or example mentioned in the notes.
   - "What-if": boundary condition, failure mode, or what-if scenario grounded in the rules/principles from the notes.
4. Language requirement for the "question" field: ${langRule}
5. Keep "topic" as a concise 2-4 word English topic label from the notes (for the student's English performance report).
6. ${expectedPointsGuidance}
${alreadyAskedBlock}
STUDY NOTES:
"""
${notes}
"""
`;

    const response = await generateJsonWithFallback(ai, prompt, {
      systemInstruction:
        'You are a precise college viva examiner. Return EXACTLY the requested number of distinct questions, follow word limits, stay strictly grounded in the supplied notes, and output valid JSON matching the schema.',
      responseSchema,
    });

    const parsed = parseJsonSafe<RawGenerated>(
      response.text,
      'The examiner returned an empty response. Please try again.'
    );

    if (attempts === 1 && typeof parsed.subjectTitle === 'string' && parsed.subjectTitle.trim()) {
      resolvedSubjectTitle = subjectName || parsed.subjectTitle.trim();
    }

    if (Array.isArray(parsed.questions)) {
      for (const item of parsed.questions) {
        if (collected.length >= questionCount) break;
        const qText = String(item?.question || '').trim();
        if (!qText) continue;
        const normalizedKey = qText.toLowerCase().replace(/\s+/g, ' ');
        if (seenQuestions.has(normalizedKey)) continue;
        seenQuestions.add(normalizedKey);
        collected.push(item);
      }
    }
  }

  if (collected.length === 0) {
    throw new HttpError(
      500,
      'Could not extract viva questions from these notes. Try adding more detailed study notes.'
    );
  }

  const normalizedQuestions = collected.slice(0, questionCount).map((q, idx) => {
    const difficulty =
      questionCount === 1
        ? 1
        : Math.min(5, Math.max(1, Math.floor((idx * 5) / questionCount) + 1));
    return {
      id: idx + 1,
      type: CANONICAL_TYPES[idx % CANONICAL_TYPES.length] || q.type || 'Definition',
      difficulty,
      topic: String(q.topic || 'Core Concept').trim(),
      question: String(q.question || '').trim(),
      expectedPoints: Array.isArray(q.expectedPoints)
        ? q.expectedPoints.map((p) => String(p).trim()).filter(Boolean)
        : [],
    };
  });

  return {
    subjectTitle: resolvedSubjectTitle,
    questions: normalizedQuestions,
  };
}

export async function evaluateAnswerService(body: Record<string, unknown>) {
  const notes = sanitizeNotes(body.notes);
  const language = parseLanguage(body.language);
  const question = typeof body.question === 'string' ? body.question.trim() : '';
  const questionType = typeof body.questionType === 'string' ? body.questionType.trim() : 'Concept';
  const topic = typeof body.topic === 'string' ? body.topic.trim() : 'Topic';
  const studentAnswer = typeof body.studentAnswer === 'string' ? body.studentAnswer.trim() : '';
  const skipped = Boolean(body.skipped) || studentAnswer.length === 0;

  if (!notes || !question) {
    throw new HttpError(400, 'Missing notes or question for evaluation.');
  }

  const ai = getGeminiClient();
  const langRule = getLanguageInstruction(language);

  const prompt = `
You are a fair, constructive Indian college viva examiner evaluating a student's oral/written answer.

CONTEXT:
- Question Type: ${questionType}
- Topic: ${topic}
- Examiner Question: "${question}"
- Student Answer (NOTE: the student is allowed to answer in English, Hindi, or Hinglish—grade conceptual accuracy fairly regardless of which language the student used!):
  ${skipped ? '[STUDENT SKIPPED / DID NOT ANSWER]' : `"${studentAnswer}"`}

STUDY NOTES (Ground truth):
"""
${notes}
"""

EVALUATION RULES:
1. Evaluate STRICTLY against the STUDY NOTES above. Be honest and accurate — do not inflate scores for vague, off-topic, or wrong answers, and reward genuinely accurate understanding even if phrased informally or in Hinglish/Hindi.
2. If the student skipped or gave no meaningful answer, score = 0, conceptScore = 0, clarityScore = 0, whatWasRight = [].
3. Provide integer scores from 0 to 10 for:
   - "score": overall viva answer score (0-10)
   - "conceptScore": accuracy and depth of conceptual understanding (0-10)
   - "clarityScore": clarity, structure, and communication effectiveness (0-10)
4. Language requirement for "whatWasRight", "whatWasMissed", "modelExplanation", "followUpQuestion", and "examinerRemark":
   ${langRule}
5. "whatWasRight": 0 to 3 concise, specific bullet strings highlighting correct parts of the student's answer.
6. "whatWasMissed": 0 to 3 concise, specific bullet strings highlighting key facts/steps from the notes that were omitted or inaccurate. If the answer was near-perfect, you may return 1 brief refinement tip or empty array.
7. "modelExplanation": A crisp 2-3 sentence ideal viva answer strictly grounded in the notes.
8. "followUpQuestion": A short (maximum 20 words) natural examiner follow-up question either probing what was missed or asking one deeper check from the same topic in the notes.
9. "examinerRemark": One short, realistic examiner reaction sentence (encouraging yet honest).
`;

  const response = await generateJsonWithFallback(ai, prompt, {
    systemInstruction:
      'You are a fair college viva examiner. Grade accurately from 0 to 10 strictly based on the provided notes and output clean JSON.',
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        score: { type: Type.INTEGER },
        conceptScore: { type: Type.INTEGER },
        clarityScore: { type: Type.INTEGER },
        whatWasRight: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        whatWasMissed: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        modelExplanation: { type: Type.STRING },
        followUpQuestion: { type: Type.STRING },
        examinerRemark: { type: Type.STRING },
      },
      required: [
        'score',
        'conceptScore',
        'clarityScore',
        'whatWasRight',
        'whatWasMissed',
        'modelExplanation',
        'followUpQuestion',
        'examinerRemark',
      ],
    },
  });

  interface RawEval {
    score: number;
    conceptScore: number;
    clarityScore: number;
    whatWasRight: string[];
    whatWasMissed: string[];
    modelExplanation: string;
    followUpQuestion: string;
    examinerRemark: string;
  }

  const parsed = parseJsonSafe<RawEval>(
    response.text,
    'Could not parse examiner evaluation. Please try submitting again.'
  );

  const clamp = (n: number) => Math.max(0, Math.min(10, Math.round(Number(n) || 0)));

  return {
    score: skipped ? 0 : clamp(parsed.score),
    conceptScore: skipped ? 0 : clamp(parsed.conceptScore),
    clarityScore: skipped ? 0 : clamp(parsed.clarityScore),
    whatWasRight: skipped
      ? []
      : (Array.isArray(parsed.whatWasRight) ? parsed.whatWasRight : []).map(String).filter(Boolean),
    whatWasMissed: (Array.isArray(parsed.whatWasMissed) ? parsed.whatWasMissed : [])
      .map(String)
      .filter(Boolean),
    modelExplanation: String(parsed.modelExplanation || '').trim(),
    followUpQuestion: String(parsed.followUpQuestion || '').trim(),
    examinerRemark: String(parsed.examinerRemark || '').trim(),
  };
}

export async function evaluateFollowUpService(body: Record<string, unknown>) {
  const notes = sanitizeNotes(body.notes);
  const language = parseLanguage(body.language);
  const originalQuestion =
    typeof body.originalQuestion === 'string' ? body.originalQuestion.trim() : '';
  const followUpQuestion =
    typeof body.followUpQuestion === 'string' ? body.followUpQuestion.trim() : '';
  const followUpAnswer =
    typeof body.followUpAnswer === 'string' ? body.followUpAnswer.trim() : '';

  if (!notes || !followUpQuestion || !followUpAnswer) {
    throw new HttpError(400, 'Please provide an answer to the follow-up question.');
  }

  const ai = getGeminiClient();
  const langRule = getLanguageInstruction(language);

  const prompt = `
You are a college viva examiner evaluating a student's brief answer to your follow-up question.

- Original Question: "${originalQuestion}"
- Follow-up Question: "${followUpQuestion}"
- Student's Follow-up Answer (may be in English, Hindi, or Hinglish): "${followUpAnswer}"

STUDY NOTES:
"""
${notes}
"""

RULES:
1. Grade fairly strictly against the study notes.
2. Language for "feedback" and "keyTakeaway": ${langRule}
3. "isStrong": true if the student correctly addressed the follow-up concept, false otherwise.
4. "feedback": 1-2 crisp sentences telling the student what was right or missing in their follow-up reply.
5. "keyTakeaway": 1 short sentence capturing the exact takeaway to remember.
`;

  const response = await generateJsonWithFallback(ai, prompt, {
    systemInstruction: 'You are a supportive yet rigorous college viva examiner. Output clean JSON.',
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        isStrong: { type: Type.BOOLEAN },
        feedback: { type: Type.STRING },
        keyTakeaway: { type: Type.STRING },
      },
      required: ['isStrong', 'feedback', 'keyTakeaway'],
    },
  });

  const parsed = parseJsonSafe<{ isStrong: boolean; feedback: string; keyTakeaway: string }>(
    response.text,
    'Could not evaluate follow-up answer.'
  );

  return {
    isStrong: Boolean(parsed.isStrong),
    feedback: String(parsed.feedback || '').trim(),
    keyTakeaway: String(parsed.keyTakeaway || '').trim(),
  };
}

export async function generateReportService(body: Record<string, unknown>) {
  const notes = sanitizeNotes(body.notes);
  const evaluations = Array.isArray(body.evaluations) ? body.evaluations : [];

  if (evaluations.length === 0) {
    throw new HttpError(400, 'No evaluated answers provided for the report.');
  }

  const ai = getGeminiClient();

  const compactResults = evaluations.map((e: Record<string, unknown>, idx: number) => ({
    questionNumber: idx + 1,
    type: e.type,
    topic: e.topic,
    question: e.question,
    studentAnswer: e.studentAnswer || '[Skipped]',
    score: e.score,
    conceptScore: e.conceptScore,
    clarityScore: e.clarityScore,
    whatWasRight: e.whatWasRight,
    whatWasMissed: e.whatWasMissed,
  }));

  const prompt = `
You are generating a concise, honest academic viva performance summary in clear English based ONLY on the student's actual evaluated answers below.

STRICT RULES:
1. Write all output strictly in clear English (UI language).
2. Base every strength, revision topic, and summary observation strictly on the ACTUAL scores and evaluation details below. Never invent strengths if the student scored low, and never invent mistakes if they scored 9-10.
3. "overallSummary": 2 concise sentences summarizing their real viva performance and readiness.
4. "strengths": 1 to 4 concise strings highlighting genuine strengths demonstrated in the answers (if all answers were skipped or scored under 3, return 1 honest encouragement noting their willingness to practice and where to start).
5. "topicsToRevise": Array of specific topics from the questions where the student scored below 8 or missed details, each with "topic" (short title) and "reason" (1 crisp sentence on what to revise from the notes). If the student scored 9-10 on everything, return an empty array or 1 light polish suggestion.

ACTUAL VIVA EVALUATION RESULTS:
${JSON.stringify(compactResults, null, 2)}

REFERENCE NOTES (truncated excerpt):
"""
${notes.slice(0, 6000)}
"""
`;

  const response = await generateJsonWithFallback(ai, prompt, {
    systemInstruction:
      'You are an honest academic evaluator synthesizing a viva report solely from real evaluation data. Output valid JSON in English.',
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        overallSummary: { type: Type.STRING },
        strengths: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        topicsToRevise: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              topic: { type: Type.STRING },
              reason: { type: Type.STRING },
            },
            required: ['topic', 'reason'],
          },
        },
      },
      required: ['overallSummary', 'strengths', 'topicsToRevise'],
    },
  });

  const parsed = parseJsonSafe<{
    overallSummary: string;
    strengths: string[];
    topicsToRevise: Array<{ topic: string; reason: string }>;
  }>(response.text, 'Could not synthesize report insights.');

  return {
    overallSummary: String(parsed.overallSummary || '').trim(),
    strengths: Array.isArray(parsed.strengths) ? parsed.strengths.map(String).filter(Boolean) : [],
    topicsToRevise: Array.isArray(parsed.topicsToRevise)
      ? parsed.topicsToRevise
          .map((t) => ({
            topic: String(t?.topic || '').trim(),
            reason: String(t?.reason || '').trim(),
          }))
          .filter((t) => t.topic)
      : [],
  };
}
