import type {
  ClinicalCase,
  DifficultyId,
  Language,
  McqSet,
  RubricCriterion,
  SavedEvaluation,
} from '../types/nursing';

export const SAMPLE_CASES_BY_LANG: Record<Language, ClinicalCase[]> = {
  ar: [
    {
      id: 'sample-ar-medsurg',
      language: 'ar',
      title: 'تفاقم حاد لقصور القلب الاحتقاني مع وذمة رئوية',
      specialtyId: 'med_surg',
      isAdministrative: false,
      generatedBy: 'sample',
      subjectProfile: {
        name: 'عبد الرحمن السالم',
        roleOrAge: '64 سنة · ذكر',
        contextLabel: 'قسم الباطنية والقلب',
        unit: 'وحدة الباطنية والقلب',
        chiefIssue: 'ضيق شديد في التنفس عند الاستلقاء وتورم متزايد في الساقين منذ 3 أيام',
      },
      scenarioSummary:
        'حضر المريض إلى قسم الطوارئ وهو يعاني من ضيق نفس ليلي انتيابي (PND) مع اضطرار للنوم بوضعية الجلوس وزيادة في الوزن بمقدار 3.5 كجم خلال أسبوع نتيجة عدم الانتظام في مدرات البول.',
      backgroundHistory: [
        'ارتفاع ضغط الدم المزمن منذ 14 عاماً',
        'قصور القلب المزمن (كسر قذفي EF 35%)',
        'داء السكري من النوع الثاني',
      ],
      metrics: [
        { label: 'درجة الحرارة', value: '36.9 °م' },
        { label: 'معدل النبض', value: '112 نبضة/د' },
        { label: 'معدل التنفس', value: '28 نفس/د' },
        { label: 'ضغط الدم', value: '164/96 ملم زئبق' },
        { label: 'تشبع الأكسجين', value: '88% (هواء الغرفة)' },
        { label: 'مقياس الألم', value: '3 / 10' },
      ],
      indicators: [
        { testName: 'الببتيد الدماغي (BNP)', value: '1,420 بيكوغرام/مل', normalRange: '< 100', flag: 'critical' },
        { testName: 'البوتاسيوم (K+)', value: '3.4 ملي مكافئ/لتر', normalRange: '3.5 - 5.0', flag: 'low' },
        { testName: 'الكرياتينين', value: '1.6 ملغ/ديسيلتر', normalRange: '0.7 - 1.3', flag: 'high' },
        { testName: 'الصوديوم (Na+)', value: '134 ملي مكافئ/لتر', normalRange: '135 - 145', flag: 'low' },
      ],
      diagnoses: [
        {
          code: '00030',
          diagnosis: 'ضعف تبادل الغازات',
          relatedTo: 'تراكم السوائل في الحويصلات الهوائية (الوذمة الرئوية)',
          evidencedBy: 'انخفاض تشبع الأكسجين (88%)، تسرع التنفس (28/د)، وسماع كراكل رئوية ثنائية',
          priority: 'urgent',
        },
        {
          code: '00026',
          diagnosis: 'زيادة حجم السوائل',
          relatedTo: 'انخفاض النتاج القلبي وضعف التروية الكلوية',
          evidencedBy: 'وذمة انطباعية (+3) في الأطراف السفلية وارتفاع BNP إلى 1,420',
          priority: 'urgent',
        },
        {
          code: '00092',
          diagnosis: 'عدم تحمل النشاط البدني',
          relatedTo: 'عدم التوازن بين إمداد الأكسجين ومتطلبات الجسم',
          evidencedBy: 'ضيق التنفس وتسرع النبض عند أقل مجهود',
          priority: 'moderate',
        },
      ],
      interventions: [
        {
          title: 'تحسين التهوية والأكسجة الفورية',
          action: 'وضع المريض بوضعية الجلوس شبه المرتفع (High-Fowler) وإعطاء الأكسجين الموصوف مع مراقبة SpO2.',
          rationale: 'تقلل وضعية الجلوس من العود الوريدي وتسمح بتمدد الحجاب الحاجز لتحسين التبادل الغازي.',
          expectedOutcome: 'ارتفاع تشبع الأكسجين إلى ≥ 94% وانخفاض معدل التنفس.',
        },
        {
          title: 'إدارة توازن السوائل وإعطاء المدرات',
          action: 'إعطاء مدرات البول الوريدية بدقة، قياس الداخل والخارج كل ساعة، والوزن اليومي.',
          rationale: 'يقلل إدرار البول من الحمل القبلي ويخفف الاحتقان الرئوي.',
          expectedOutcome: 'إدرار بول ≥ 30 مل/ساعة وتراجع الكراكل الرئوية.',
        },
      ],
    },
    {
      id: 'sample-ar-admin',
      language: 'ar',
      title: 'ارتفاع معدل دوران الممرضين والإجهاد المهني في وحدة العناية المركزة',
      specialtyId: 'nursing_admin',
      isAdministrative: true,
      generatedBy: 'sample',
      subjectProfile: {
        name: 'وحدة العناية المركزة الباطنية (24 سريراً)',
        roleOrAge: '38 ممرضاً مسجلاً · إشغال 96%',
        contextLabel: 'إدارة التمريض والجودة',
        unit: 'إدارة خدمات التمريض',
        chiefIssue: 'ارتفاع معدل الاستقالات إلى 24% خلال 6 أشهر وزيادة ساعات العمل الإضافي الإلزامي',
      },
      scenarioSummary:
        'سجّلت مديرة وحدة العناية المركزة تزايداً في طلبات النقل والاستقالة بين ممرضي الخبرة، بالتزامن مع ارتفاع نسبة الممرض للمريض إلى 1:3 في المناوبات الليلية وظهور مؤشرات احتراق وظيفي وأخطاء توثيق متكررة.',
      backgroundHistory: [
        'الاعتماد على الممرضين الجدد بنسبة 45% دون برنامج إرشاد سريري مكتمل',
        'غياب نظام التدوير المرن للمناوبات الليلية خلال الربعين الماضيين',
        'انخفاض مؤشر الرضا الوظيفي في الاستبيان السنوي إلى 54%',
      ],
      metrics: [
        { label: 'معدل الدوران السنوي', value: '24%' },
        { label: 'نسبة التمريض للمريض', value: '1 : 3 (ليلاً)' },
        { label: 'ساعات العمل الإضافي', value: '+18% / شهر' },
        { label: 'مؤشر الرضا الوظيفي', value: '54%' },
        { label: 'الأخطاء الدوائية القريبة', value: '7 / شهر' },
        { label: 'الالتزام بالتوثيق', value: '78%' },
      ],
      indicators: [
        { testName: 'معدل دوران الكادر التمريضي', value: '24%', normalRange: '< 10%', flag: 'critical' },
        { testName: 'نسبة تغطية المناوبات الآمنة', value: '76%', normalRange: '≥ 95%', flag: 'low' },
        { testName: 'قرح الفراش المكتسبة (HAPI)', value: '4.2 / 1000 يوم', normalRange: '< 1.5', flag: 'high' },
        { testName: 'تغطية الموجهين السريريين', value: '55%', normalRange: '100%', flag: 'low' },
      ],
      diagnoses: [
        {
          code: 'ADM-01',
          diagnosis: 'عجز استبقاء الكوادر التمريضية وارتفاع الإجهاد الوظيفي',
          relatedTo: 'خلل نسب التوظيف الليلية وتكرار العمل الإضافي الإلزامي وضعف الإرشاد المهني',
          evidencedBy: 'معدل دوران 24% وانخفاض الرضا الوظيفي إلى 54%',
          priority: 'urgent',
        },
        {
          code: 'ADM-02',
          diagnosis: 'تهديد مؤشرات سلامة المرضى وجودة الرعاية',
          relatedTo: 'زيادة العبء التشغيلي وتشتت التركيز أثناء المناوبات المرهقة',
          evidencedBy: 'ارتفاع حوادث الأخطاء القريبة (7 شهرياً) وتراجع التوثيق إلى 78%',
          priority: 'urgent',
        },
      ],
      interventions: [
        {
          title: 'إعادة هيكلة الجدولة وتطبيق التوظيف المرن (Float Pool)',
          action: 'تفعيل وحدة دعم تمريضي مشتركة لتغطية ذروة الإشغال وإلغاء العمل الإضافي الإلزامي وضبط نسبة 1:2 في الحالات الحرجة.',
          rationale: 'استقرار الجدول وتناسب عبء العمل يخفضان الاحتراق الوظيفي ويحفظان سلامة المرضى.',
          expectedOutcome: 'تحقيق تغطية آمنة ≥ 95% خلال 60 يوماً وتقليص الإضافي بنسبة 50%.',
        },
        {
          title: 'إطلاق برنامج الإرشاد السريري والحوكمة التشاركية',
          action: 'ربط كل ممرض حديث التخرج بموجه خبير لمدة 12 أسبوعاً وتشكيل مجلس وحدة تشاركي لرفع المقترحات مباشرة للإدارة.',
          rationale: 'التمكين القيادي والدعم المهني يعززان الانتماء المؤسسي ويخفضان نية الاستقالة.',
          expectedOutcome: 'ارتفاع الرضا الوظيفي إلى ≥ 80% وخفض معدل الدوران دون 12% خلال 6 أشهر.',
        },
      ],
    },
    {
      id: 'sample-ar-icu',
      language: 'ar',
      title: 'صدمة إنتانية حادة ناتجة عن التهاب المسالك البولية',
      specialtyId: 'critical_care',
      isAdministrative: false,
      generatedBy: 'sample',
      subjectProfile: {
        name: 'فاطمة المنصور',
        roleOrAge: '71 سنة · أنثى',
        contextLabel: 'وحدة العناية المركزة',
        unit: 'العناية المركزة الجراحية والباطنية',
        chiefIssue: 'ارتفاع شديد في الحرارة مع هبوط حاد في ضغط الدم وتغير الوعي',
      },
      scenarioSummary:
        'نُقلت المريضة إلى العناية المركزة بعد هبوط ضغط الدم وظهور تخليط ذهني حاد وبرودة في الأطراف وشح في إدرار البول خلال الساعات الأربع الماضية.',
      backgroundHistory: [
        'التهابات مسالك بولية متكررة',
        'ضعف مناعي مرتبط بالعمر',
        'ارتفاع دهون الدم',
      ],
      metrics: [
        { label: 'درجة الحرارة', value: '39.2 °م' },
        { label: 'معدل النبض', value: '126 نبضة/د' },
        { label: 'معدل التنفس', value: '30 نفس/د' },
        { label: 'الضغط الشرياني', value: '82/48 (MAP 59)' },
        { label: 'تشبع الأكسجين', value: '91% (4L O2)' },
        { label: 'إدرار البول', value: '15 مل/ساعة' },
      ],
      indicators: [
        { testName: 'اللاكتات (Lactate)', value: '4.6 مليمول/لتر', normalRange: '0.5 - 2.0', flag: 'critical' },
        { testName: 'كريات الدم البيضاء', value: '19.8 × 10³/ميكرولتر', normalRange: '4.5 - 11.0', flag: 'high' },
        { testName: 'البروكالسيتونين', value: '8.4 نانوغرام/مل', normalRange: '< 0.5', flag: 'critical' },
        { testName: 'الصفائح الدموية', value: '115 × 10³', normalRange: '150 - 450', flag: 'low' },
      ],
      diagnoses: [
        {
          code: '00205',
          diagnosis: 'خطر الصدمة الإنتانية وتدهور التروية النسيجية',
          relatedTo: 'توسع الأوعية الجهازي الناتج عن الاستجابة الالتهابية للعدوى البكتيرية',
          evidencedBy: 'انخفاض الضغط الشرياني الوسطي (59) وارتفاع اللاكتات (4.6)',
          priority: 'urgent',
        },
        {
          code: '00007',
          diagnosis: 'فرط الحرارة',
          relatedTo: 'العدوى البكتيرية الجهازية',
          evidencedBy: 'حرارة 39.2 °م وتسرع النبض والتنفس',
          priority: 'urgent',
        },
      ],
      interventions: [
        {
          title: 'تطبيق حزمة الإنعاش الإنتاني خلال الساعة الأولى',
          action: 'سحب مزارع الدم والبول، ثم إعطاء المضادات الحيوية واسعة الطيف والسوائل البلورية (30 مل/كجم) فوراً.',
          rationale: 'التدخل السريع بالمضادات الحيوية والسوائل يحسن التروية ويخفض الوفيات.',
          expectedOutcome: 'وصول MAP إلى ≥ 65 ملم زئبق وتراجع اللاكتات.',
        },
        {
          title: 'بدء ومعايرة النورإبينفرين ومراقبة الإدرار',
          action: 'معايرة رافعات الضغط عبر القسطرة المركزية وقياس إدرار البول كل ساعة.',
          rationale: 'يحافظ على تروية الكلى والدماغ عند استمرار هبوط الضغط.',
          expectedOutcome: 'إدرار بول ≥ 0.5 مل/كجم/ساعة وتحسن الوعي.',
        },
      ],
    },
  ],
  en: [
    {
      id: 'sample-en-medsurg',
      language: 'en',
      title: 'Acute Decompensated Heart Failure with Pulmonary Edema',
      specialtyId: 'med_surg',
      isAdministrative: false,
      generatedBy: 'sample',
      subjectProfile: {
        name: 'Abdulrahman Al-Salem',
        roleOrAge: '64 yrs · Male',
        contextLabel: 'Medical-Surgical Telemetry Unit',
        unit: 'Cardiology Ward 4B',
        chiefIssue: 'Severe orthopnea, paroxysmal nocturnal dyspnea, and bilateral leg swelling for 3 days',
      },
      scenarioSummary:
        'Patient presented to the emergency department requiring three pillows to sleep, reporting a 3.5 kg weight gain over one week after missing prescribed loop diuretic doses.',
      backgroundHistory: [
        'Chronic hypertension for 14 years',
        'Chronic systolic heart failure (LVEF 35%)',
        'Type 2 diabetes mellitus',
      ],
      metrics: [
        { label: 'Temperature', value: '36.9 °C' },
        { label: 'Heart Rate', value: '112 bpm' },
        { label: 'Respiratory Rate', value: '28 /min' },
        { label: 'Blood Pressure', value: '164/96 mmHg' },
        { label: 'SpO2 (Room Air)', value: '88%' },
        { label: 'Pain Score', value: '3 / 10' },
      ],
      indicators: [
        { testName: 'BNP', value: '1,420 pg/mL', normalRange: '< 100 pg/mL', flag: 'critical' },
        { testName: 'Serum Potassium (K+)', value: '3.4 mEq/L', normalRange: '3.5 - 5.0', flag: 'low' },
        { testName: 'Serum Creatinine', value: '1.6 mg/dL', normalRange: '0.7 - 1.3', flag: 'high' },
        { testName: 'Serum Sodium (Na+)', value: '134 mEq/L', normalRange: '135 - 145', flag: 'low' },
      ],
      diagnoses: [
        {
          code: '00030',
          diagnosis: 'Impaired Gas Exchange',
          relatedTo: 'Alveolar-capillary fluid accumulation secondary to pulmonary congestion',
          evidencedBy: 'SpO2 of 88% on room air, tachypnea (28/min), and bilateral basilar crackles',
          priority: 'urgent',
        },
        {
          code: '00026',
          diagnosis: 'Excess Fluid Volume',
          relatedTo: 'Decreased cardiac output and compensatory sodium/water retention',
          evidencedBy: '+3 pitting edema in lower extremities, 3.5 kg weight gain, and BNP 1,420 pg/mL',
          priority: 'urgent',
        },
      ],
      interventions: [
        {
          title: 'Optimize Oxygenation & Positioning',
          action: 'Place patient in High-Fowler position and administer supplemental O2 while continuously monitoring SpO2.',
          rationale: 'Upright positioning decreases venous return (preload) and maximizes diaphragmatic excursion.',
          expectedOutcome: 'SpO2 rises to ≥ 94% and respiratory rate decreases below 22/min.',
        },
        {
          title: 'Diuretic Therapy & Electrolyte Surveillance',
          action: 'Administer IV furosemide as ordered, track strict hourly I&O, daily weights, and monitor serum K+.',
          rationale: 'Loop diuretics relieve pulmonary congestion while risking hypokalemia and arrhythmias.',
          expectedOutcome: 'Urine output ≥ 30 mL/hr and clearing of lung crackles without ectopy.',
        },
      ],
    },
    {
      id: 'sample-en-admin',
      language: 'en',
      title: 'High ICU Nurse Turnover & Mandatory Overtime Crisis',
      specialtyId: 'nursing_admin',
      isAdministrative: true,
      generatedBy: 'sample',
      subjectProfile: {
        name: 'Medical Intensive Care Unit (24 Beds)',
        roleOrAge: '38 RNs · 96% Occupancy',
        contextLabel: 'Nursing Administration & Quality',
        unit: 'Department of Nursing Services',
        chiefIssue: '24% annualized RN turnover over 6 months with escalating mandatory overtime hours',
      },
      scenarioSummary:
        'The Nurse Manager reports an alarming surge in resignation and transfer requests among experienced ICU nurses, coinciding with 1:3 night-shift nurse-to-patient ratios, rising burnout scores, and documentation gaps.',
      backgroundHistory: [
        '45% of unit staff are new graduates without a completed 12-week preceptorship',
        'No dedicated critical care float pool over the past two quarters',
        'Annual staff engagement and satisfaction index dropped to 54%',
      ],
      metrics: [
        { label: 'Annual Turnover', value: '24%' },
        { label: 'Night Staffing Ratio', value: '1 : 3' },
        { label: 'Overtime Hours', value: '+18% / mo' },
        { label: 'Staff Satisfaction', value: '54%' },
        { label: 'Near-Miss Med Events', value: '7 / mo' },
        { label: 'Charting Compliance', value: '78%' },
      ],
      indicators: [
        { testName: 'RN Annualized Turnover Rate', value: '24%', normalRange: '< 10%', flag: 'critical' },
        { testName: 'Safe Shift Staffing Coverage', value: '76%', normalRange: '≥ 95%', flag: 'low' },
        { testName: 'Hospital-Acquired Pressure Injury', value: '4.2 / 1,000 days', normalRange: '< 1.5', flag: 'high' },
        { testName: 'Preceptor Pairing Coverage', value: '55%', normalRange: '100%', flag: 'low' },
      ],
      diagnoses: [
        {
          code: 'ADM-01',
          diagnosis: 'Workforce Retention Deficit & Nurse Burnout',
          relatedTo: 'Unsafe acuity-to-staffing ratios, mandatory overtime, and incomplete new-grad preceptorship',
          evidencedBy: '24% turnover rate and 54% staff satisfaction score',
          priority: 'urgent',
        },
        {
          code: 'ADM-02',
          diagnosis: 'Compromised Unit Quality & Patient Safety Metrics',
          relatedTo: 'Cognitive fatigue and high workload density during understaffed shifts',
          evidencedBy: '7 monthly near-miss medication incidents and 78% charting compliance',
          priority: 'urgent',
        },
      ],
      interventions: [
        {
          title: 'Establish Acuity-Based Staffing & Cross-Trained Float Pool',
          action: 'Deploy a cross-trained critical care float pool, eliminate mandatory overtime, and enforce 1:2 acuity caps.',
          rationale: 'Predictable scheduling and safe acuity ratios directly reduce burnout and adverse events.',
          expectedOutcome: 'Achieve ≥ 95% safe shift coverage within 60 days and cut overtime by 50%.',
        },
        {
          title: 'Launch Structured Preceptorship & Shared Governance Council',
          action: 'Pair every new RN with a certified preceptor for 12 weeks and institute a unit-based shared governance council.',
          rationale: 'Empowering frontline nurses in scheduling and clinical policy drives retention and accountability.',
          expectedOutcome: 'Increase staff satisfaction to ≥ 80% and reduce turnover below 12% in 6 months.',
        },
      ],
    },
    {
      id: 'sample-en-icu',
      language: 'en',
      title: 'Septic Shock Secondary to Acute Urosepsis',
      specialtyId: 'critical_care',
      isAdministrative: false,
      generatedBy: 'sample',
      subjectProfile: {
        name: 'Fatima Al-Mansour',
        roleOrAge: '71 yrs · Female',
        contextLabel: 'Critical Care Unit',
        unit: 'Medical-Surgical ICU',
        chiefIssue: 'High fever, refractory hypotension, and acute altered mental status',
      },
      scenarioSummary:
        'Transferred to the ICU after sudden hemodynamic instability, confusion, cool mottled extremities, and oliguria over the past 4 hours.',
      backgroundHistory: [
        'Recurrent urinary tract infections',
        'Age-related immunosenescence',
        'Hyperlipidemia',
      ],
      metrics: [
        { label: 'Temperature', value: '39.2 °C' },
        { label: 'Heart Rate', value: '126 bpm' },
        { label: 'Respiratory Rate', value: '30 /min' },
        { label: 'Blood Pressure', value: '82/48 (MAP 59)' },
        { label: 'SpO2 (4L NC)', value: '91%' },
        { label: 'Urine Output', value: '15 mL/hr' },
      ],
      indicators: [
        { testName: 'Serum Lactate', value: '4.6 mmol/L', normalRange: '0.5 - 2.0', flag: 'critical' },
        { testName: 'WBC Count', value: '19.8 × 10³/µL', normalRange: '4.5 - 11.0', flag: 'high' },
        { testName: 'Procalcitonin', value: '8.4 ng/mL', normalRange: '< 0.5', flag: 'critical' },
        { testName: 'Platelets', value: '115 × 10³/µL', normalRange: '150 - 450', flag: 'low' },
      ],
      diagnoses: [
        {
          code: '00205',
          diagnosis: 'Risk for Shock & Ineffective Tissue Perfusion',
          relatedTo: 'Systemic vasodilation and capillary leak triggered by bacterial endotoxins',
          evidencedBy: 'MAP 59 mmHg, serum lactate 4.6 mmol/L, and oliguria (15 mL/hr)',
          priority: 'urgent',
        },
        {
          code: '00007',
          diagnosis: 'Hyperthermia',
          relatedTo: 'Systemic infectious inflammatory response',
          evidencedBy: 'Core temperature 39.2 °C and tachycardia (126 bpm)',
          priority: 'urgent',
        },
      ],
      interventions: [
        {
          title: 'Execute Hour-1 Sepsis Resuscitation Bundle',
          action: 'Obtain blood and urine cultures before administering broad-spectrum IV antibiotics and 30 mL/kg crystalloids.',
          rationale: 'Each hour delay in effective antimicrobials significantly increases septic shock mortality.',
          expectedOutcome: 'MAP ≥ 65 mmHg and downward trend in serum lactate.',
        },
        {
          title: 'Titrate Vasopressors & Monitor End-Organ Perfusion',
          action: 'Infuse norepinephrine via central line and measure hourly urine output and GCS.',
          rationale: 'Restores systemic vascular resistance to protect cerebral and renal perfusion.',
          expectedOutcome: 'Urine output ≥ 0.5 mL/kg/hr and improved mental clarity.',
        },
      ],
    },
  ],
};

export const SAMPLE_MCQ_BY_LANG: Record<Language, Record<DifficultyId, McqSet>> = {
  ar: {
    critical_thinking: {
      id: 'mcq-ar-critical',
      language: 'ar',
      topic: 'إدارة القصور القلبي الحاد وسلامة العلاج الدوائي',
      specialtyId: 'med_surg',
      difficultyId: 'critical_thinking',
      generatedBy: 'sample',
      questions: [
        {
          id: 'q-ar-c1',
          stem: 'يتلقى مريض مشخص بقصور القلب الاحتقاني دواء الديجوكسين (Digoxin) ومدر البول فيوروسيميد (Furosemide). عند مراجعة التحاليل الصباحية، وجدت الممرضة أن مستوى البوتاسيوم 3.1 ملي مكافئ/لتر ومعدل النبض القمي 54 نبضة/دقيقة. ما هو الإجراء التمريضي ذو الأولوية القصوى؟',
          options: [
            'إعطاء جرعة الديجوكسين وإعادة فحص البوتاسيوم بعد أربع ساعات',
            'إيقاف جرعة الديجوكسين مؤقتاً وإبلاغ الطبيب فوراً مع مراقبة تخطيط القلب',
            'إعطاء مدر البول أولاً ثم إعطاء الديجوكسين مع وجبة غنية بالبوتاسيوم',
            'توثيق القراءات في الملف الطبي والطلب من المريض شرب كوب عصير برتقال',
          ],
          correctIndex: 1,
          rationale:
            'نقص بوتاسيوم الدم (< 3.5) يزيد بشكل خطير من احتمالية التسمم بالديجوكسين، كما أن تباطؤ النبض القمي (< 60 نبضة/دقيقة) يُعد علامة تحذيرية مبكرة للتسمم القلبي؛ لذا يجب إيقاف الدواء وإبلاغ الطبيب فوراً.',
          clinicalDomain: 'العلاج الدوائي وسلامة المريض',
          difficultyId: 'critical_thinking',
        },
        {
          id: 'q-ar-c2',
          stem: 'بصفتك رئيسة وحدة تمريضية لاحظتِ أن ممرضاً حديث التخرج يواجه صعوبة متكررة في إدارة وقته وتأخر توثيق العلامات الحيوية لأربعة مرضى. ما هو القرار القيادي الأنسب؟',
          options: [
            'نقل الممرض فوراً إلى قسم إداري وتقليل عدد ساعات عمله',
            'تخصيص موجه سريري لمرافقته خلال المناوبة ومناقشة خطة تنظيم الأولويات معه بشكل بنّاء',
            'تكليف بقية الممرضين بإنجاز توثيقه دون إبلاغه لتجنب إحراجه',
            'توجيه إنذار رسمي فوري في ملفه الوظيفي دون جلسة تقييم',
          ],
          correctIndex: 1,
          rationale:
            'القيادة التمريضية التحويلية تركز على الدعم والتوجيه المهني وبناء الكفاءة من خلال الإرشاد المباشر وتحليل الفجوات في إدارة الوقت بما يضمن سلامة المرضى.',
          clinicalDomain: 'إدارة التمريض والقيادة',
          difficultyId: 'critical_thinking',
        },
      ],
    },
    application: {
      id: 'mcq-ar-apply',
      language: 'ar',
      topic: 'التفويض الآمن ومكافحة العدوى في الوحدات السريرية',
      specialtyId: 'nursing_admin',
      difficultyId: 'application',
      generatedBy: 'sample',
      questions: [
        {
          id: 'q-ar-a1',
          stem: 'أي من المهام الآتية يمكن للممرضة المسجلة (RN) تفويضها بأمان إلى فني الرعاية التمريضية المساعد (UAP) في جناح الباطنية؟',
          options: [
            'تقييم العلامات الحيوية الأولي لمريض عائد للتو من غرفة العمليات',
            'قياس العلامات الحيوية الروتينية ومساعدة مريض مستقر في المشي بعد التدريب',
            'شرح تعليمات الخروج والأدوية الجديدة لمريض مشخص بالسكري',
            'ضبط سرعة مضخة الأنسولين الوريدي بناءً على قراءة السكر',
          ],
          correctIndex: 1,
          rationale:
            'لا يجوز تفويض التقييم الأولي أو التثقيف العلاجي أو تعديل الأدوية عالية الخطورة، بينما تُعد القياسات الروتينية للمرضى المستقرين ضمن نطاق مهام المساعد التمريضي.',
          clinicalDomain: 'إدارة التمريض والتفويض الآمن',
          difficultyId: 'application',
        },
        {
          id: 'q-ar-a2',
          stem: 'عند سحب مزرعة دم لمريض يُشتبه بإصابته بتجرثم الدم، ما الخطوة الصحيحة لمنع تلوث العينة؟',
          options: [
            'السحب من القسطرة الوريدية الطرفية المركبة مسبقاً لتجنب وخز المريض',
            'تطهير الجلد والزجاجة بالكلورهيكسيدين وتركه يجف تماماً قبل البزل الوريدي المعقم',
            'إعطاء الجرعة الأولى من المضاد الحيوي قبل سحب المزرعة بنصف ساعة',
            'استخدام نفس الإبرة لسحب الدم وإفراغه في زجاجات المزرعة',
          ],
          correctIndex: 1,
          rationale:
            'ترك المطهر يجف تماماً يقضي على الفلورا الجلدية، والسحب من موقع بزل معقم جديد يمنع النتائج الإيجابية الكاذبة.',
          clinicalDomain: 'مكافحة العدوى وجودة المختبر',
          difficultyId: 'application',
        },
      ],
    },
    recall: {
      id: 'mcq-ar-recall',
      language: 'ar',
      topic: 'القيم المرجعية ومفاهيم القيادة التمريضية الأساسية',
      specialtyId: 'med_surg',
      difficultyId: 'recall',
      generatedBy: 'sample',
      questions: [
        {
          id: 'q-ar-r1',
          stem: 'ما هو المعدل الطبيعي لمستوى البوتاسيوم في مصل الدم لدى البالغين؟',
          options: [
            '2.5 - 3.4 ملي مكافئ/لتر',
            '3.5 - 5.0 ملي مكافئ/لتر',
            '5.2 - 6.5 ملي مكافئ/لتر',
            '135 - 145 ملي مكافئ/لتر',
          ],
          correctIndex: 1,
          rationale:
            'المعدل الطبيعي للبوتاسيوم لدى البالغين يتراوح بين 3.5 إلى 5.0 ملي مكافئ/لتر، وأي اختلال فيه يؤثر مباشرة على نظم القلب.',
          clinicalDomain: 'العلوم التمريضية الأساسية',
          difficultyId: 'recall',
        },
        {
          id: 'q-ar-r2',
          stem: 'في أداة التواصل المنظم (SBAR) لتسليم الحالة بين الكوادر التمريضية، ماذا يمثل الحرف (R)؟',
          options: [
            'المراجعة الدوائية (Review)',
            'التوصية أو الإجراء المقترح (Recommendation)',
            'معدل التنفس (Respiration)',
            'تسجيل البيانات (Registration)',
          ],
          correctIndex: 1,
          rationale:
            'يرمز نموذج SBAR إلى: Situation (الوضع)، Background (الخلفية)، Assessment (التقييم)، وRecommendation (التوصية المطلوبة).',
          clinicalDomain: 'إدارة التمريض والتواصل',
          difficultyId: 'recall',
        },
      ],
    },
  },
  en: {
    critical_thinking: {
      id: 'mcq-en-critical',
      language: 'en',
      topic: 'Acute Heart Failure Management & Medication Safety',
      specialtyId: 'med_surg',
      difficultyId: 'critical_thinking',
      generatedBy: 'sample',
      questions: [
        {
          id: 'q-en-c1',
          stem: 'A client with heart failure is prescribed digoxin and furosemide. Before administering the morning digoxin dose, the nurse notes a serum potassium level of 3.1 mEq/L and an apical pulse of 54 bpm. Which action is the nurse’s highest priority?',
          options: [
            'Administer digoxin and recheck potassium in four hours',
            'Hold the digoxin dose, notify the healthcare provider immediately, and monitor cardiac rhythm',
            'Administer furosemide first and give digoxin with orange juice',
            'Document the findings and encourage dietary potassium intake at lunch',
          ],
          correctIndex: 1,
          rationale:
            'Hypokalemia (< 3.5 mEq/L) potentiates digoxin toxicity, and an apical heart rate < 60 bpm is an early warning sign of cardiac toxicity. Holding the medication and alerting the provider protects the patient from fatal arrhythmias.',
          clinicalDomain: 'Pharmacological Therapies & Safety',
          difficultyId: 'critical_thinking',
        },
        {
          id: 'q-en-c2',
          stem: 'A Charge Nurse observes that a newly licensed RN consistently falls behind on vital sign charting and medication timing for four assigned patients. Which leadership intervention is most appropriate?',
          options: [
            'Reassign the nurse immediately to administrative duties only',
            'Pair the nurse with an experienced clinical preceptor to coach prioritization and time management',
            'Ask colleagues to finish the nurse’s documentation silently to prevent embarrassment',
            'File a formal disciplinary warning without a coaching conversation',
          ],
          correctIndex: 1,
          rationale:
            'Transformational nursing leadership emphasizes structured mentorship, root-cause coaching, and safe workload scaffolding to build competence while safeguarding patient care.',
          clinicalDomain: 'Nursing Leadership & Management',
          difficultyId: 'critical_thinking',
        },
      ],
    },
    application: {
      id: 'mcq-en-apply',
      language: 'en',
      topic: 'Safe Delegation & Infection Prevention in Clinical Units',
      specialtyId: 'nursing_admin',
      difficultyId: 'application',
      generatedBy: 'sample',
      questions: [
        {
          id: 'q-en-a1',
          stem: 'Which nursing task can the Registered Nurse (RN) safely delegate to an Unlicensed Assistive Personnel (UAP) on a medical unit?',
          options: [
            'Performing the initial post-operative assessment on a newly returned surgical patient',
            'Obtaining routine vital signs and ambulating a stable patient post-teaching',
            'Providing discharge medication education to a patient with newly diagnosed diabetes',
            'Titrating an intravenous insulin infusion based on hourly glucose readings',
          ],
          correctIndex: 1,
          rationale:
            'Initial assessments, patient education, and high-alert medication titration require RN clinical judgment and cannot be delegated. Routine vitals and ambulation for stable patients are appropriate for UAP.',
          clinicalDomain: 'Delegation & Scope of Practice',
          difficultyId: 'application',
        },
        {
          id: 'q-en-a2',
          stem: 'When collecting blood cultures for a patient with suspected bacteremia, which step prevents specimen contamination?',
          options: [
            'Drawing blood directly from an existing peripheral IV catheter',
            'Cleansing the skin and bottle tops with chlorhexidine and allowing them to air-dry completely',
            'Administering the first antibiotic dose 30 minutes prior to venipuncture',
            'Using the same needle to transfer blood into both culture bottles',
          ],
          correctIndex: 1,
          rationale:
            'Allowing chlorhexidine to dry completely ensures antisepsis of skin flora, and drawing from a fresh sterile venipuncture site prevents false-positive contamination.',
          clinicalDomain: 'Infection Control & Lab Integrity',
          difficultyId: 'application',
        },
      ],
    },
    recall: {
      id: 'mcq-en-recall',
      language: 'en',
      topic: 'Reference Lab Values & Core Nursing Leadership Principles',
      specialtyId: 'med_surg',
      difficultyId: 'recall',
      generatedBy: 'sample',
      questions: [
        {
          id: 'q-en-r1',
          stem: 'What is the normal reference range for serum potassium (K+) in adult patients?',
          options: [
            '2.5 - 3.4 mEq/L',
            '3.5 - 5.0 mEq/L',
            '5.2 - 6.5 mEq/L',
            '135 - 145 mEq/L',
          ],
          correctIndex: 1,
          rationale:
            'Normal adult serum potassium ranges from 3.5 to 5.0 mEq/L; imbalances directly alter myocardial membrane excitability.',
          clinicalDomain: 'Foundational Nursing Science',
          difficultyId: 'recall',
        },
        {
          id: 'q-en-r2',
          stem: 'In the standardized SBAR handoff communication framework, what does the letter "R" stand for?',
          options: [
            'Review',
            'Recommendation',
            'Respiration',
            'Registration',
          ],
          correctIndex: 1,
          rationale:
            'SBAR stands for Situation, Background, Assessment, and Recommendation—standardizing clear clinical escalation.',
          clinicalDomain: 'Nursing Management & Communication',
          difficultyId: 'recall',
        },
      ],
    },
  },
};

export const INITIAL_RUBRIC_CRITERIA: RubricCriterion[] = [
  { id: 'patient-safety', weight: 25, rating: 'excellent' },
  { id: 'medication-admin', weight: 25, rating: 'satisfactory' },
  { id: 'leadership', weight: 20, rating: 'excellent' },
  { id: 'communication', weight: 15, rating: 'excellent' },
  { id: 'documentation', weight: 15, rating: 'satisfactory' },
];

export const STUDENT_PRESETS_BY_LANG: Record<
  Language,
  Array<{
    label: string;
    studentName: string;
    studentId: string;
    clinicalUnit: string;
    ratings: Record<string, RubricCriterion['rating']>;
  }>
> = {
  ar: [
    {
      label: 'نموذج طالب متميز (سارة العتيبي)',
      studentName: 'سارة محمد العتيبي',
      studentId: 'NUR-442018',
      clinicalUnit: 'وحدة العناية القلبية',
      ratings: {
        'patient-safety': 'excellent',
        'medication-admin': 'excellent',
        leadership: 'excellent',
        communication: 'excellent',
        documentation: 'satisfactory',
      },
    },
    {
      label: 'نموذج تدريب إداري ودوائي (أحمد الشهري)',
      studentName: 'أحمد خالد الشهري',
      studentId: 'NUR-442105',
      clinicalUnit: 'إدارة الجناح الجراحي',
      ratings: {
        'patient-safety': 'satisfactory',
        'medication-admin': 'needs_improvement',
        leadership: 'needs_improvement',
        communication: 'excellent',
        documentation: 'satisfactory',
      },
    },
  ],
  en: [
    {
      label: 'High-Performing Student (Sara Al-Otaibi)',
      studentName: 'Sara Mohammed Al-Otaibi',
      studentId: 'NUR-442018',
      clinicalUnit: 'Cardiac Care Unit (CCU)',
      ratings: {
        'patient-safety': 'excellent',
        'medication-admin': 'excellent',
        leadership: 'excellent',
        communication: 'excellent',
        documentation: 'satisfactory',
      },
    },
    {
      label: 'Needs Medication & Leadership Coaching (Ahmed Al-Shehri)',
      studentName: 'Ahmed Khalid Al-Shehri',
      studentId: 'NUR-442105',
      clinicalUnit: 'Surgical Unit Management',
      ratings: {
        'patient-safety': 'satisfactory',
        'medication-admin': 'needs_improvement',
        leadership: 'needs_improvement',
        communication: 'excellent',
        documentation: 'satisfactory',
      },
    },
  ],
};

export const INITIAL_SAVED_EVALUATIONS: SavedEvaluation[] = [
  {
    id: 'eval-init-1',
    studentName: 'سارة محمد العتيبي · Sara Al-Otaibi',
    studentId: 'NUR-442018',
    clinicalUnit: 'CCU · العناية القلبية',
    date: '2026-12-16',
    totalScore: 96,
    gradeLabel: 'ممتاز / Excellent',
    criteria: INITIAL_RUBRIC_CRITERIA.map((c) => ({
      ...c,
      rating: c.id === 'documentation' ? 'satisfactory' : 'excellent',
    })),
    feedback:
      'أداء إكلينيكي وقيادي متميز في سلامة المريض وإعطاء الأدوية والتواصل، مع التوصية بمراجعة دقة التوقيت في التوثيق التمريضي.',
  },
];
