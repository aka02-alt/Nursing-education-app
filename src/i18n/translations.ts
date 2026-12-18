import type { DifficultyId, Language, RubricRating, SpecialtyId } from '../types/nursing';

export const SPECIALTY_OPTIONS: Array<{
  id: SpecialtyId;
  ar: string;
  en: string;
  isAdministrative?: boolean;
}> = [
  { id: 'med_surg', ar: 'تمريض باطني وجراحي', en: 'Medical-Surgical Nursing' },
  { id: 'pediatrics', ar: 'تمريض أطفال', en: 'Pediatric Nursing' },
  { id: 'critical_care', ar: 'تمريض رعاية حرجة', en: 'Critical Care Nursing' },
  { id: 'ob_gyn', ar: 'تمريض نساء وتوليد', en: 'Obstetric & Gynecologic Nursing' },
  { id: 'psychiatric', ar: 'تمريض نفسي', en: 'Psychiatric & Mental Health Nursing' },
  { id: 'nursing_admin', ar: 'إدارة التمريض', en: 'Nursing Administration', isAdministrative: true },
];

export const DIFFICULTY_OPTIONS: Array<{
  id: DifficultyId;
  ar: string;
  en: string;
}> = [
  { id: 'recall', ar: 'تذكر', en: 'Recall' },
  { id: 'application', ar: 'تطبيق', en: 'Application' },
  { id: 'critical_thinking', ar: 'تفكير نقدي', en: 'Critical Thinking' },
];

export const RUBRIC_CRITERIA_META: Record<
  string,
  {
    arName: string;
    enName: string;
    arDesc: string;
    enDesc: string;
  }
> = {
  'patient-safety': {
    arName: 'سلامة المريض ومكافحة العدوى',
    enName: 'Patient Safety & Infection Control',
    arDesc: 'التحقق من هوية المريض، نظافة اليدين، إجراءات الوقاية من السقوط، والالتزام بالمعقمات.',
    enDesc: 'Two-identifier verification, hand hygiene compliance, fall precautions, and aseptic technique.',
  },
  'medication-admin': {
    arName: 'إعطاء الأدوية الآمن',
    enName: 'Safe Medication Administration',
    arDesc: 'تطبيق الحقوق الستة لإعطاء الدواء، تدقيق الجرعات والحساسية، ومراقبة التفاعلات الدوائية.',
    enDesc: 'Applying the Six Rights, dosage/allergy verification, and monitoring therapeutic/adverse effects.',
  },
  leadership: {
    arName: 'القيادة واتخاذ القرار',
    enName: 'Leadership & Decision-Making',
    arDesc: 'ترتيب الأولويات السريرية والإدارية، التفويض الآمن، وإدارة المواقف الحرجة بفعالية.',
    enDesc: 'Clinical/managerial prioritization, safe delegation, and decisive problem-solving under pressure.',
  },
  communication: {
    arName: 'التواصل العلاجي والفريق الصحي',
    enName: 'Therapeutic & Team Communication',
    arDesc: 'التفاعل المهني والإنساني مع المريض والأسرة، وتطبيق نموذج SBAR أثناء تسليم المناوبة.',
    enDesc: 'Empathetic patient/family engagement and structured SBAR handoff with the healthcare team.',
  },
  documentation: {
    arName: 'التوثيق التمريضي',
    enName: 'Nursing Documentation',
    arDesc: 'تسجيل التقييمات والتدخلات والاستجابة بدقة وموضوعية وتوقيت فوري في السجل الصحي.',
    enDesc: 'Timely, objective, and accurate charting of assessments, interventions, and patient outcomes.',
  },
};

export const UI_COPY: Record<
  Language,
  {
    brandTitle: string;
    navHome: string;
    navCases: string;
    navMcq: string;
    navRubric: string;
    launchWorkspace: string;
    workspaceLabel: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    langSwitchLabel: string;
    heroKicker: string;
    heroTitle: string;
    heroDescription: string;
    heroCta: string;
    heroSubNote: string;
    stat1Val: string;
    stat1Label: string;
    stat2Val: string;
    stat2Label: string;
    stat3Val: string;
    stat3Label: string;
    heroImageCaptionTop: string;
    heroImageCaptionBottom: string;
    heroFallbackTitle: string;
    heroFallbackDesc: string;
    featuresHeading: string;
    featuresSubheading: string;
    openTool: string;
    footerText: string;
    backToHome: string;
    tabCases: string;
    tabMcq: string;
    tabRubric: string;
    // Case Generator
    caseConfigTitle: string;
    specialtyLabel: string;
    casePromptLabel: string;
    casePromptPlaceholderClinical: string;
    casePromptPlaceholderAdmin: string;
    generateCaseBtn: string;
    generatingCaseBtn: string;
    readySamplesTitle: string;
    copyCaseBtn: string;
    copiedCaseBtn: string;
    aiTag: string;
    sampleTag: string;
    adminTypeTag: string;
    clinicalTypeTag: string;
    profileTitleClinical: string;
    profileTitleAdmin: string;
    chiefIssueClinical: string;
    chiefIssueAdmin: string;
    historyTitleClinical: string;
    historyTitleAdmin: string;
    metricsTitleClinical: string;
    metricsTitleAdmin: string;
    indicatorsTitleClinical: string;
    indicatorsTitleAdmin: string;
    colTestClinical: string;
    colTestAdmin: string;
    colValue: string;
    colNormalClinical: string;
    colNormalAdmin: string;
    colStatus: string;
    diagnosesTitleClinical: string;
    diagnosesTitleAdmin: string;
    codeLabelClinical: string;
    codeLabelAdmin: string;
    priorityLabel: string;
    relatedToLabel: string;
    evidencedByLabel: string;
    interventionsTitleClinical: string;
    interventionsTitleAdmin: string;
    rationaleLabel: string;
    outcomeLabel: string;
    flagLabels: { normal: string; high: string; low: string; critical: string };
    priorityLabels: { urgent: string; moderate: string; routine: string };
    // MCQ Builder
    mcqConfigTitle: string;
    mcqTopicLabel: string;
    mcqTopicPlaceholder: string;
    mcqDifficultyLabel: string;
    mcqCountLabel: string;
    questionsUnit: string;
    generateMcqBtn: string;
    generatingMcqBtn: string;
    mcqReadySamplesTitle: string;
    nclexBadge: string;
    difficultyPrefix: string;
    hideAnswersBtn: string;
    showAnswersBtn: string;
    copyExamBtn: string;
    copiedExamBtn: string;
    copySingleBtn: string;
    copiedSingleBtn: string;
    questionPrefix: string;
    rationaleHeader: string;
    optionLetters: string[];
    // Rubric Evaluator
    rubricTitle: string;
    rubricSubtitle: string;
    studentNameLabel: string;
    studentNamePlaceholder: string;
    studentIdLabel: string;
    studentIdPlaceholder: string;
    clinicalUnitLabel: string;
    clinicalUnitPlaceholder: string;
    feedbackLabel: string;
    restoreAutoFeedback: string;
    resetFormBtn: string;
    copyReportBtn: string;
    copiedReportBtn: string;
    saveEvalBtn: string;
    savedEvalBtn: string;
    scoreCardTitle: string;
    studentSummaryPrefix: string;
    noNameFallback: string;
    historyTitle: string;
    historyEmpty: string;
    ratingLabels: Record<RubricRating, string>;
    gradeLabels: {
      excellent: string;
      veryGood: string;
      satisfactory: string;
      needsImprovement: string;
    };
    errors: {
      missingDiagnosis: string;
      missingTopic: string;
      missingStudentName: string;
      clipboardFailed: string;
      loadSampleInstead: string;
    };
    sidebarTitle: string;
    sidebarSubtitle: string;
    sidebarCollapse: string;
    sidebarExpand: string;
    tabCasesDesc: string;
    tabMcqDesc: string;
    tabRubricDesc: string;
    printPdfBtn: string;
    printReportHeader: string;
    printDateLabel: string;
    printSignatureInstructor: string;
    printSignatureStudent: string;
    printCompetencyCol: string;
    printWeightCol: string;
    printRatingCol: string;
  }
> = {
  ar: {
    brandTitle: 'مساعد أستاذ التمريض الذكي',
    navHome: 'الرئيسية',
    navCases: 'الحالات السريرية والإدارية',
    navMcq: 'أسئلة الاختبارات',
    navRubric: 'التقييم الإكلينيكي',
    launchWorkspace: 'ابدأ العمل الآن',
    workspaceLabel: 'مساحة العمل',
    toggleThemeLight: 'التبديل إلى الوضع النهاري',
    toggleThemeDark: 'التبديل إلى الوضع الليلي',
    langSwitchLabel: 'EN',
    heroKicker: 'منصة أكاديمية ثنائية اللغة لأعضاء هيئة التدريس بكلية التمريض',
    heroTitle: 'مساعد أستاذ التمريض الذكي للتدريس، الإدارة التمريضية، والتقييم الإكلينيكي',
    heroDescription:
      'بيئة عمل احترافية تدعم العربية والإنجليزية لمساعدة أعضاء هيئة التدريس والمدربين في تصميم حالات المحاكاة السريرية والإدارية، وبناء اختبارات التفكير النقدي وفق معايير NCLEX، وتقييم كفاءات الطلاب الميدانية بدقة وموضوعية.',
    heroCta: 'ابدأ العمل الآن',
    heroSubNote: 'جاهز للاختبار الفوري بأمثلة سريرية وإدارية باللغتين',
    stat1Val: '6',
    stat1Label: 'تخصصات تمريضية وإدارية',
    stat2Val: 'NCLEX',
    stat2Label: 'أسئلة تفكير نقدي معلّلة',
    stat3Val: 'AR / EN',
    stat3Label: 'دعم فوري للغتين والاتجاهين',
    heroImageCaptionTop: 'معمل المحاكاة السريرية · التعليم التمريضي الحديث',
    heroImageCaptionBottom: 'تكامل المعرفة السريرية والقيادة الإدارية لتعزيز سلامة المريض',
    heroFallbackTitle: 'بيئة المحاكاة والتقييم التمريضي',
    heroFallbackDesc: 'أدوات تعليمية لدعم تدريس التمريض السريري والإداري وتقييم المهارات الميدانية',
    featuresHeading: 'أدوات التدريس والتقييم في مساحة واحدة',
    featuresSubheading: 'اختر الأداة المناسبة للمحاضرة أو التدريب الإكلينيكي والإداري وابدأ التنفيذ مباشرة.',
    openTool: 'فتح الأداة',
    footerText: 'مساعد أستاذ التمريض الذكي · منصة لدعم التعليم التمريضي والتقييم الإكلينيكي والإداري',
    backToHome: 'العودة للصفحة الرئيسية',
    tabCases: 'مولد الحالات السريرية والإدارية',
    tabMcq: 'منشئ أسئلة الاختبارات',
    tabRubric: 'التقييم الإكلينيكي والإداري',
    caseConfigTitle: 'إعداد الحالة السريرية أو الإدارية',
    specialtyLabel: 'التخصص التمريضي',
    casePromptLabel: 'التشخيص السريري أو المشكلة الإدارية',
    casePromptPlaceholderClinical: 'مثال: مريض يعاني من تفاقم قصور القلب الاحتقاني، أو الحماض الكيتوني السكري...',
    casePromptPlaceholderAdmin: 'مثال: ارتفاع معدل دوران الممرضين ونقص الكادر في العناية المركزة، أو نزاع في جدول المناوبات...',
    generateCaseBtn: 'توليد الحالة',
    generatingCaseBtn: 'جاري بناء السيناريو...',
    readySamplesTitle: 'نماذج جاهزة للاختبار الفوري',
    copyCaseBtn: 'نسخ الخطة كاملة',
    copiedCaseBtn: 'تم النسخ',
    aiTag: 'مولّد بالذكاء الاصطناعي',
    sampleTag: 'نموذج أكاديمي جاهز',
    adminTypeTag: 'حالة إدارة تمريض',
    clinicalTypeTag: 'حالة سريرية',
    profileTitleClinical: 'بيانات المريض والوضع السريري',
    profileTitleAdmin: 'سياق المنشأة والمشكلة الإدارية',
    chiefIssueClinical: 'الشكوى الرئيسية:',
    chiefIssueAdmin: 'المشكلة الإدارية المحورية:',
    historyTitleClinical: 'التاريخ المرضي السابق',
    historyTitleAdmin: 'التاريخ الوظيفي والتنظيمي',
    metricsTitleClinical: 'العلامات الحيوية عند التقييم',
    metricsTitleAdmin: 'مؤشرات الأداء الإداري والجودة (KPIs)',
    indicatorsTitleClinical: 'نتائج التحاليل المخبرية',
    indicatorsTitleAdmin: 'تحليل المؤشرات التشغيلية والسلامة',
    colTestClinical: 'الفحص المخبري',
    colTestAdmin: 'المؤشر الإداري',
    colValue: 'القيمة المسجلة',
    colNormalClinical: 'المعدل المرجعي',
    colNormalAdmin: 'المستهدف القياسي',
    colStatus: 'التقييم',
    diagnosesTitleClinical: 'التشخيصات التمريضية المقترحة (NANDA-I)',
    diagnosesTitleAdmin: 'التشخيص الإداري وتحليل الأسباب الجذرية',
    codeLabelClinical: 'رمز NANDA:',
    codeLabelAdmin: 'المحور الإداري:',
    priorityLabel: 'الأولوية:',
    relatedToLabel: 'مرتبط بـ:',
    evidencedByLabel: 'يستدل عليه بـ:',
    interventionsTitleClinical: 'خطة التدخلات التمريضية والتعليل العلمي',
    interventionsTitleAdmin: 'الحلول الإدارية والقيادية وخطة التنفيذ',
    rationaleLabel: 'التعليل العلمي:',
    outcomeLabel: 'النتيجة المتوقعة:',
    flagLabels: { normal: 'طبيعي / مستهدف', high: 'مرتفع', low: 'منخفض', critical: 'حرج' },
    priorityLabels: { urgent: 'عاجلة', moderate: 'متوسطة', routine: 'روتينية' },
    mcqConfigTitle: 'إعداد اختبار التمريض (NCLEX)',
    mcqTopicLabel: 'موضوع المحاضرة',
    mcqTopicPlaceholder: 'مثال: رعاية الجلطة الدماغية، أو التفويض والقيادة في التمريض...',
    mcqDifficultyLabel: 'مستوى الصعوبة المعرفي',
    mcqCountLabel: 'عدد الأسئلة',
    questionsUnit: 'أسئلة',
    generateMcqBtn: 'توليد الأسئلة',
    generatingMcqBtn: 'جاري صياغة الأسئلة...',
    mcqReadySamplesTitle: 'نماذج اختبارات جاهزة حسب المستوى',
    nclexBadge: 'نمط NCLEX-RN',
    difficultyPrefix: 'المستوى:',
    hideAnswersBtn: 'إخفاء الإجابات (للاختبار)',
    showAnswersBtn: 'إظهار الإجابات والتعليل',
    copyExamBtn: 'نسخ الأسئلة',
    copiedExamBtn: 'تم نسخ الأسئلة',
    copySingleBtn: 'نسخ السؤال',
    copiedSingleBtn: 'تم النسخ',
    questionPrefix: 'السؤال',
    rationaleHeader: 'التعليل العلمي للإجابة الصحيحة',
    optionLetters: ['أ', 'ب', 'ج', 'د'],
    rubricTitle: 'قائمة التقييم الإكلينيكي والإداري',
    rubricSubtitle: 'تقييم مهارات الطالب في المستشفى أو التدريب الإداري مع حساب الدرجة تلقائياً',
    studentNameLabel: 'اسم الطالب / الطالبة',
    studentNamePlaceholder: 'أدخل الاسم الثلاثي للطالب',
    studentIdLabel: 'الرقم الجامعي',
    studentIdPlaceholder: 'مثال: NUR-442089',
    clinicalUnitLabel: 'القسم السريري أو الإداري',
    clinicalUnitPlaceholder: 'مثال: وحدة العناية المركزة',
    feedbackLabel: 'الملاحظات التوجيهية المولدة للطالب',
    restoreAutoFeedback: 'استعادة النص المولد تلقائياً',
    resetFormBtn: 'إعادة تعيين النموذج',
    copyReportBtn: 'نسخ التقرير',
    copiedReportBtn: 'تم نسخ التقرير',
    saveEvalBtn: 'حفظ تقييم الطالب',
    savedEvalBtn: 'تم الحفظ في السجل',
    scoreCardTitle: 'النتيجة النهائية المحسوبة تلقائياً',
    studentSummaryPrefix: 'الطالب:',
    noNameFallback: 'لم يُدخل الاسم بعد',
    historyTitle: 'سجل تقييمات الطلاب',
    historyEmpty: 'لا توجد تقييمات محفوظة بعد. احفظ تقييم الطالب ليظهر هنا.',
    ratingLabels: {
      excellent: 'ممتاز',
      satisfactory: 'مرضي',
      needs_improvement: 'يحتاج إلى تحسين',
    },
    gradeLabels: {
      excellent: 'ممتاز',
      veryGood: 'جيد جداً',
      satisfactory: 'مرضي',
      needsImprovement: 'يحتاج إلى خطة تحسين',
    },
    errors: {
      missingDiagnosis: 'يرجى كتابة التشخيص السريري أو المشكلة الإدارية أولاً.',
      missingTopic: 'يرجى إدخال موضوع المحاضرة أو المهارة السريرية.',
      missingStudentName: 'يرجى إدخال اسم الطالب قبل حفظ التقييم في السجل.',
      clipboardFailed: 'تعذر الوصول إلى الحافظة للنسخ.',
      loadSampleInstead: 'تحميل نموذج جاهز للاختبار الآن',
    },
    sidebarTitle: 'أدوات الأستاذ الذكية',
    sidebarSubtitle: 'التنقل السريع بين وحدات العمل',
    sidebarCollapse: 'طي القائمة الجانبية',
    sidebarExpand: 'توسيع القائمة الجانبية',
    tabCasesDesc: 'خطط الرعاية NANDA وإدارة التمريض',
    tabMcqDesc: 'بنك أسئلة NCLEX والتعليل العلمي',
    tabRubricDesc: 'تقييم المهارات الميدانية وملف PDF',
    printPdfBtn: 'طباعة / حفظ PDF',
    printReportHeader: 'التقرير الأكاديمي لتقييم الطالب الإكلينيكي والإداري',
    printDateLabel: 'تاريخ التقييم:',
    printSignatureInstructor: 'توقيع عضو هيئة التدريس / المشرف الإكلينيكي',
    printSignatureStudent: 'توقيع الطالب بالعلم والاستلام',
    printCompetencyCol: 'الكفاءة التمريضية',
    printWeightCol: 'الوزن النسبي',
    printRatingCol: 'مستوى الأداء',
  },
  en: {
    brandTitle: 'Smart Nursing Faculty Assistant',
    navHome: 'Home',
    navCases: 'Case Generator',
    navMcq: 'Exam Builder',
    navRubric: 'Clinical Rubric',
    launchWorkspace: 'Launch Workspace',
    workspaceLabel: 'Workspace',
    toggleThemeLight: 'Switch to Light Mode',
    toggleThemeDark: 'Switch to Dark Mode',
    langSwitchLabel: 'عربي',
    heroKicker: 'Bilingual Academic Platform for Nursing College Faculty',
    heroTitle: 'Smart Nursing Faculty Assistant for Clinical Teaching, Administration & Evaluation',
    heroDescription:
      'A professional bilingual workspace empowering nursing faculty and clinical preceptors to generate NANDA-aligned clinical and nursing administration cases, craft NCLEX-style critical thinking exams with rationales, and evaluate student competencies objectively.',
    heroCta: 'Launch Workspace',
    heroSubNote: 'Ready for immediate testing with curated bilingual clinical and management samples',
    stat1Val: '6',
    stat1Label: 'Clinical & Admin Specialties',
    stat2Val: 'NCLEX',
    stat2Label: 'Rationale-Backed Questions',
    stat3Val: 'AR / EN',
    stat3Label: 'Instant Bilingual RTL/LTR',
    heroImageCaptionTop: 'Clinical Simulation Lab · Academic Nursing Education',
    heroImageCaptionBottom: 'Bridging clinical reasoning and nursing leadership for safer patient care',
    heroFallbackTitle: 'Clinical Simulation & Nursing Assessment',
    heroFallbackDesc: 'Academic tools supporting clinical instruction, nursing administration, and student evaluation',
    featuresHeading: 'Teaching & Assessment Tools in One Workspace',
    featuresSubheading: 'Select a tool below to prepare clinical simulations, build exams, or evaluate student rotations.',
    openTool: 'Open Tool',
    footerText: 'Smart Nursing Faculty Assistant · Designed for Academic Nursing Education & Clinical Evaluation',
    backToHome: 'Back to Home',
    tabCases: 'Clinical & Admin Case Generator',
    tabMcq: 'NCLEX MCQ Builder',
    tabRubric: 'Clinical & Management Rubric',
    caseConfigTitle: 'Case Study & Care Plan Setup',
    specialtyLabel: 'Nursing Specialty',
    casePromptLabel: 'Clinical Diagnosis or Administrative Challenge',
    casePromptPlaceholderClinical: 'e.g., Acute decompensated heart failure with pulmonary edema, or Pediatric DKA...',
    casePromptPlaceholderAdmin: 'e.g., High ICU nurse turnover and staffing shortages, or shift scheduling conflict...',
    generateCaseBtn: 'Generate Case',
    generatingCaseBtn: 'Generating Scenario...',
    readySamplesTitle: 'Preloaded Samples for Instant Testing',
    copyCaseBtn: 'Copy Full Plan',
    copiedCaseBtn: 'Copied',
    aiTag: 'AI Generated',
    sampleTag: 'Curated Sample',
    adminTypeTag: 'Nursing Administration Case',
    clinicalTypeTag: 'Clinical Case',
    profileTitleClinical: 'Patient Profile & Clinical Presentation',
    profileTitleAdmin: 'Organizational Context & Management Issue',
    chiefIssueClinical: 'Chief Complaint:',
    chiefIssueAdmin: 'Core Administrative Issue:',
    historyTitleClinical: 'Past Medical History',
    historyTitleAdmin: 'Operational & Staffing Background',
    metricsTitleClinical: 'Vital Signs at Assessment',
    metricsTitleAdmin: 'Administrative & Quality KPIs',
    indicatorsTitleClinical: 'Laboratory Results',
    indicatorsTitleAdmin: 'Operational & Safety Metrics',
    colTestClinical: 'Laboratory Test',
    colTestAdmin: 'Performance Indicator',
    colValue: 'Measured Value',
    colNormalClinical: 'Reference Range',
    colNormalAdmin: 'Target Benchmark',
    colStatus: 'Status',
    diagnosesTitleClinical: 'Suggested Nursing Diagnoses (NANDA-I)',
    diagnosesTitleAdmin: 'Management Diagnosis & Root-Cause Analysis',
    codeLabelClinical: 'NANDA Code:',
    codeLabelAdmin: 'Domain:',
    priorityLabel: 'Priority:',
    relatedToLabel: 'Related to:',
    evidencedByLabel: 'Evidenced by:',
    interventionsTitleClinical: 'Nursing Interventions & Scientific Rationale',
    interventionsTitleAdmin: 'Leadership Solutions & Action Plan',
    rationaleLabel: 'Evidence-Based Rationale:',
    outcomeLabel: 'Expected Outcome:',
    flagLabels: { normal: 'Normal / Target', high: 'Elevated', low: 'Low', critical: 'Critical' },
    priorityLabels: { urgent: 'Urgent', moderate: 'Moderate', routine: 'Routine' },
    mcqConfigTitle: 'NCLEX Exam Builder Setup',
    mcqTopicLabel: 'Lecture Topic',
    mcqTopicPlaceholder: 'e.g., Acute Stroke Management, or Delegation & Leadership in Nursing...',
    mcqDifficultyLabel: 'Cognitive Difficulty Level',
    mcqCountLabel: 'Number of Questions',
    questionsUnit: 'Questions',
    generateMcqBtn: 'Generate Questions',
    generatingMcqBtn: 'Crafting Questions...',
    mcqReadySamplesTitle: 'Ready Exam Samples by Difficulty',
    nclexBadge: 'NCLEX-RN Style',
    difficultyPrefix: 'Level:',
    hideAnswersBtn: 'Hide Answers (Quiz Mode)',
    showAnswersBtn: 'Show Answers & Rationales',
    copyExamBtn: 'Copy Exam',
    copiedExamBtn: 'Exam Copied',
    copySingleBtn: 'Copy Question',
    copiedSingleBtn: 'Copied',
    questionPrefix: 'Question',
    rationaleHeader: 'Scientific Rationale for Correct Option',
    optionLetters: ['A', 'B', 'C', 'D'],
    rubricTitle: 'Clinical & Management Rubric Evaluator',
    rubricSubtitle: 'Evaluate hospital or leadership rotation competencies with automated grading & feedback',
    studentNameLabel: 'Student Full Name',
    studentNamePlaceholder: 'Enter student full name',
    studentIdLabel: 'University ID',
    studentIdPlaceholder: 'e.g., NUR-442089',
    clinicalUnitLabel: 'Clinical / Admin Unit',
    clinicalUnitPlaceholder: 'e.g., Medical-Surgical ICU',
    feedbackLabel: 'Generated Formative Feedback',
    restoreAutoFeedback: 'Restore Auto-Generated Feedback',
    resetFormBtn: 'Reset Form',
    copyReportBtn: 'Copy Report',
    copiedReportBtn: 'Report Copied',
    saveEvalBtn: 'Save Evaluation',
    savedEvalBtn: 'Saved to Log',
    scoreCardTitle: 'Automated Weighted Clinical Score',
    studentSummaryPrefix: 'Student:',
    noNameFallback: 'Name not entered yet',
    historyTitle: 'Saved Evaluations Log',
    historyEmpty: 'No saved evaluations yet. Save a student evaluation to record it here.',
    ratingLabels: {
      excellent: 'Excellent',
      satisfactory: 'Satisfactory',
      needs_improvement: 'Needs Improvement',
    },
    gradeLabels: {
      excellent: 'Excellent',
      veryGood: 'Very Good',
      satisfactory: 'Satisfactory',
      needsImprovement: 'Needs Improvement Plan',
    },
    errors: {
      missingDiagnosis: 'Please enter a clinical diagnosis or administrative issue first.',
      missingTopic: 'Please enter a lecture topic or nursing competency.',
      missingStudentName: 'Please enter the student name before saving the evaluation.',
      clipboardFailed: 'Unable to access clipboard for copying.',
      loadSampleInstead: 'Load Matching Ready Sample Now',
    },
    sidebarTitle: 'Faculty Toolkit',
    sidebarSubtitle: 'Quick workspace navigation',
    sidebarCollapse: 'Collapse sidebar',
    sidebarExpand: 'Expand sidebar',
    tabCasesDesc: 'NANDA care plans & nursing leadership',
    tabMcqDesc: 'NCLEX exams & scientific rationales',
    tabRubricDesc: 'Clinical grading & PDF report export',
    printPdfBtn: 'Print / Save PDF',
    printReportHeader: 'Academic Clinical & Management Rotation Evaluation Report',
    printDateLabel: 'Evaluation Date:',
    printSignatureInstructor: 'Faculty / Clinical Preceptor Signature',
    printSignatureStudent: 'Student Acknowledgment Signature',
    printCompetencyCol: 'Nursing Competency',
    printWeightCol: 'Weight',
    printRatingCol: 'Rating Achieved',
  },
};
