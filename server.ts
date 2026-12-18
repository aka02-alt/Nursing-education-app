import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('MISSING_GEMINI_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getFriendlyApiError(err: unknown, language: 'ar' | 'en'): { status: number; message: string; code: string } {
  const raw = err instanceof Error ? `${err.name} ${err.message}` : String(err);
  const lower = raw.toLowerCase();

  if (
    lower.includes('permission_denied') ||
    lower.includes('permissiondenied') ||
    lower.includes('free tier is not available') ||
    lower.includes('billing') ||
    lower.includes('403')
  ) {
    return {
      status: 403,
      code: 'BILLING_REQUIRED',
      message:
        language === 'en'
          ? 'The connected Google Cloud project requires a billing-enabled Gemini API key in Settings > Secrets. You can also test all workflows immediately using the ready sample presets below.'
          : 'المشروع المرتبط بمفتاح Gemini API يتطلب تفعيل الفوترة أو اختيار مفتاح مدفوع في لوحة Settings > Secrets. يمكنك أيضاً استخدام النماذج الجاهزة أدناه للاختبار الفوري.',
    };
  }

  if (lower.includes('missing_gemini_api_key') || lower.includes('api_key_invalid')) {
    return {
      status: 400,
      code: 'API_KEY_INVALID',
      message:
        language === 'en'
          ? 'Gemini API key is missing or invalid. Please verify your key in Settings > Secrets, or use the preloaded sample presets below.'
          : 'مفتاح Gemini API غير صالح أو غير مُعد. يرجى التحقق منه في Settings > Secrets، أو استخدام النماذج الجاهزة أدناه.',
    };
  }

  if (lower.includes('resource_exhausted') || lower.includes('429')) {
    return {
      status: 429,
      code: 'RATE_LIMIT',
      message:
        language === 'en'
          ? 'Rate limit reached for the AI service. Please wait a moment or try the preloaded samples.'
          : 'تم تجاوز حد الطلبات المؤقت للذكاء الاصطناعي. يرجى المحاولة بعد لحظات أو تجربة النماذج الجاهزة.',
    };
  }

  return {
    status: 500,
    code: 'SERVER_ERROR',
    message:
      language === 'en'
        ? 'An unexpected error occurred while generating academic content. Please try again.'
        : 'حدث خطأ أثناء الاتصال بالخادم لتوليد المحتوى الأكاديمي. يرجى المحاولة مرة أخرى.',
  };
}

app.post('/api/generate-case', async (req, res) => {
  const language: 'ar' | 'en' = req.body?.language === 'en' ? 'en' : 'ar';
  try {
    const specialtyId = typeof req.body?.specialtyId === 'string' ? req.body.specialtyId.trim() : 'med_surg';
    const specialtyName = typeof req.body?.specialtyName === 'string' ? req.body.specialtyName.trim() : '';
    const isAdministrative = Boolean(req.body?.isAdministrative || specialtyId === 'nursing_admin');
    const diagnosis = typeof req.body?.diagnosis === 'string' ? req.body.diagnosis.trim() : '';

    if (!specialtyName || !diagnosis) {
      res.status(400).json({
        error:
          language === 'en'
            ? 'Please select a nursing specialty and enter a diagnosis or administrative problem.'
            : 'يرجى تحديد التخصص التمريضي وكتابة التشخيص أو المشكلة الإدارية.',
      });
      return;
    }

    const ai = getAiClient();

    const schema = {
      type: 'object',
      properties: {
        title: { type: 'string' },
        subjectProfile: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            roleOrAge: { type: 'string' },
            contextLabel: { type: 'string' },
            unit: { type: 'string' },
            chiefIssue: { type: 'string' },
          },
          required: ['name', 'roleOrAge', 'contextLabel', 'unit', 'chiefIssue'],
        },
        scenarioSummary: { type: 'string' },
        backgroundHistory: { type: 'array', items: { type: 'string' } },
        metrics: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              label: { type: 'string' },
              value: { type: 'string' },
            },
            required: ['label', 'value'],
          },
        },
        indicators: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              testName: { type: 'string' },
              value: { type: 'string' },
              normalRange: { type: 'string' },
              flag: { type: 'string', enum: ['normal', 'high', 'low', 'critical'] },
            },
            required: ['testName', 'value', 'normalRange', 'flag'],
          },
        },
        diagnoses: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              code: { type: 'string' },
              diagnosis: { type: 'string' },
              relatedTo: { type: 'string' },
              evidencedBy: { type: 'string' },
              priority: { type: 'string', enum: ['urgent', 'moderate', 'routine'] },
            },
            required: ['code', 'diagnosis', 'relatedTo', 'evidencedBy', 'priority'],
          },
        },
        interventions: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              action: { type: 'string' },
              rationale: { type: 'string' },
              expectedOutcome: { type: 'string' },
            },
            required: ['title', 'action', 'rationale', 'expectedOutcome'],
          },
        },
      },
      required: [
        'title',
        'subjectProfile',
        'scenarioSummary',
        'backgroundHistory',
        'metrics',
        'indicators',
        'diagnoses',
        'interventions',
      ],
    };

    const langDirective =
      language === 'en'
        ? 'Write all text values in clear, formal academic Medical/Nursing English.'
        : 'اكتب جميع النصوص والحقول باللغة العربية الفصحى الطبية والأكاديمية السليمة.';

    const roleDirective = isAdministrative
      ? language === 'en'
        ? 'You are a Professor of Nursing Administration and Healthcare Leadership. Design a realistic nursing management & organizational simulation case with 6 operational/staffing KPIs in metrics, 4 quality/safety benchmarks in indicators, 2-3 root-cause management diagnoses (codes ADM-01, ADM-02), and 3-4 evidence-based leadership interventions.'
        : 'أنت أستاذ دكتور في إدارة التمريض والقيادة الصحية. صمّم حالة إدارية وتنظيمية متكاملة تتضمن 6 مؤشرات أداء إدارية في metrics، و4 مؤشرات جودة وسلامة في indicators، وتشخيصين أو 3 تشخيصات إدارية وتحليل جذري (رموز ADM-01 وADM-02)، و3 إلى 4 حلول قيادية وتدخلات إدارية مبنية على الدليل.'
      : language === 'en'
        ? 'You are a Professor of Clinical Nursing Simulation. Design a realistic clinical nursing case with 6 vital signs in metrics (Temp, HR, RR, BP, SpO2, Pain), 4 clinically consistent lab results in indicators, 3 prioritized NANDA-I nursing diagnoses, and 3-4 evidence-based nursing interventions with rationales.'
        : 'أنت أستاذ دكتور استشاري في المحاكاة التمريضية السريرية. صمّم حالة سريرية متكاملة تتضمن 6 علامات حيوية في metrics (الحرارة، النبض، التنفس، الضغط، تشبع الأكسجين، الألم)، و4 تحاليل مخبرية مترابطة في indicators، و3 تشخيصات تمريضية وفق NANDA-I مرتبة حسب الأولوية، و3 إلى 4 تدخلات تمريضية بالتعليل العلمي.';

    const userPrompt =
      language === 'en'
        ? `Create a complete nursing educational case for specialty "${specialtyName}" addressing: "${diagnosis}". Keep the enum keys ("normal","high","low","critical" and "urgent","moderate","routine") exact.`
        : `أنشئ حالة تعليمية تمريضية متكاملة لتخصص "${specialtyName}" حول: "${diagnosis}". حافظ على قيم enum الإنجليزية كما هي ("normal","high","low","critical" و "urgent","moderate","routine").`;

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction: `${roleDirective} ${langDirective}`,
      input: userPrompt,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema,
      },
      store: false,
    });

    const outputText = interaction.output_text?.trim();
    if (!outputText) {
      res.status(502).json({
        error: language === 'en' ? 'Model returned an empty case payload.' : 'لم يرجع النموذج بيانات للحالة.',
      });
      return;
    }

    const parsed = JSON.parse(outputText);
    res.json({
      id: `case-${Date.now()}`,
      language,
      specialtyId,
      isAdministrative,
      generatedBy: 'ai',
      ...parsed,
    });
  } catch (err) {
    const { status, message, code } = getFriendlyApiError(err, language);
    if (status >= 500) {
      console.error('Error generating clinical case:', err);
    } else {
      console.warn(`[generate-case] ${code} (${status})`);
    }
    res.status(status).json({ error: message, code });
  }
});

app.post('/api/generate-mcq', async (req, res) => {
  const language: 'ar' | 'en' = req.body?.language === 'en' ? 'en' : 'ar';
  try {
    const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
    const specialtyId = typeof req.body?.specialtyId === 'string' ? req.body.specialtyId.trim() : 'med_surg';
    const specialtyName = typeof req.body?.specialtyName === 'string' ? req.body.specialtyName.trim() : '';
    const difficultyId = typeof req.body?.difficultyId === 'string' ? req.body.difficultyId.trim() : 'critical_thinking';
    const difficultyLabel = typeof req.body?.difficultyLabel === 'string' ? req.body.difficultyLabel.trim() : difficultyId;
    const count = Math.min(Math.max(Number(req.body?.count) || 4, 2), 6);

    if (!topic) {
      res.status(400).json({
        error:
          language === 'en'
            ? 'Please enter a lecture topic or nursing competency.'
            : 'يرجى إدخال موضوع المحاضرة أو المهارة السريرية.',
      });
      return;
    }

    const ai = getAiClient();

    const schema = {
      type: 'object',
      properties: {
        questions: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              stem: { type: 'string' },
              options: { type: 'array', items: { type: 'string' } },
              correctIndex: { type: 'integer' },
              rationale: { type: 'string' },
              clinicalDomain: { type: 'string' },
            },
            required: ['stem', 'options', 'correctIndex', 'rationale', 'clinicalDomain'],
          },
        },
      },
      required: ['questions'],
    };

    const langDirective =
      language === 'en'
        ? 'Write all questions, options, clinical domains, and rationales in crisp academic Nursing English.'
        : 'اكتب جميع الأسئلة والخيارات والمجالات والتعليل العلمي باللغة العربية الأكاديمية الطبية السليمة.';

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction: `You are an NCLEX-RN nursing psychometrician and nursing faculty exam writer. Create scenario-based multiple choice questions with 4 plausible balanced options, one unambiguous correctIndex (0-3), and a comprehensive scientific rationale explaining why the answer is right and distractors are wrong. ${langDirective}`,
      input: `Generate ${count} NCLEX-style multiple-choice questions for specialty "${specialtyName || specialtyId}" on topic "${topic}" at cognitive difficulty level "${difficultyLabel}".`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema,
      },
      store: false,
    });

    const outputText = interaction.output_text?.trim();
    if (!outputText) {
      res.status(502).json({
        error: language === 'en' ? 'Model returned no exam questions.' : 'لم يرجع النموذج أسئلة صالحة.',
      });
      return;
    }

    const parsed = JSON.parse(outputText);
    const questions = Array.isArray(parsed.questions)
      ? parsed.questions.map((q: Record<string, unknown>, idx: number) => ({
          id: `q-${Date.now()}-${idx}`,
          stem: String(q.stem || ''),
          options: Array.isArray(q.options) ? q.options.slice(0, 4).map(String) : [],
          correctIndex: Math.min(Math.max(Number(q.correctIndex) || 0, 0), 3),
          rationale: String(q.rationale || ''),
          clinicalDomain: String(q.clinicalDomain || specialtyName || 'Nursing Care'),
          difficultyId,
        }))
      : [];

    res.json({
      id: `mcq-${Date.now()}`,
      language,
      topic,
      specialtyId,
      difficultyId,
      generatedBy: 'ai',
      questions,
    });
  } catch (err) {
    const { status, message, code } = getFriendlyApiError(err, language);
    if (status >= 500) {
      console.error('Error generating MCQs:', err);
    } else {
      console.warn(`[generate-mcq] ${code} (${status})`);
    }
    res.status(status).json({ error: message, code });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
