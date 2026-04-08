import type { HealthProfile } from '../types';

export const HEALTH_PROFILES: HealthProfile[] = [
  // ──────────────────────────── MALE ────────────────────────────
  {
    sex: 'male',
    ageRange: '0-12',
    risks: [
      { id: 'm-child-1', name: 'Growing pains', region: 'lower-legs', severity: 0.5, description: 'Common leg aches during growth spurts, especially at night.', commonQuestion: 'Why do my legs hurt at night?' },
      { id: 'm-child-2', name: 'Ear infections', region: 'head', severity: 0.6, description: 'Frequent middle-ear infections due to developing Eustachian tubes.', commonQuestion: 'Why do I keep getting ear infections?' },
      { id: 'm-child-3', name: 'Tooth decay', region: 'teeth', severity: 0.5, description: 'Cavities from sugary diets and developing oral hygiene habits.', commonQuestion: 'Why do I get cavities?' },
      { id: 'm-child-4', name: 'Asthma', region: 'chest', severity: 0.5, description: 'Childhood asthma is more common in boys. Wheezing, coughing, shortness of breath.', commonQuestion: 'Why is it hard to breathe when I run?' },
      { id: 'm-child-5', name: 'Skin rashes / Eczema', region: 'skin', severity: 0.4, description: 'Atopic dermatitis is common in childhood, causing itchy, dry patches.', commonQuestion: 'Why is my skin so itchy?' },
      { id: 'm-child-6', name: 'Flat feet', region: 'feet', severity: 0.3, description: 'Arches are still developing. Most children outgrow flat feet.', commonQuestion: 'Why are my feet flat?' },
    ],
  },
  {
    sex: 'male',
    ageRange: '13-19',
    risks: [
      { id: 'm-teen-1', name: 'Acne', region: 'face', severity: 0.8, description: 'Hormonal surges during puberty cause increased oil production and breakouts.', commonQuestion: 'Why am I breaking out so badly?' },
      { id: 'm-teen-2', name: 'Sports injuries (knees)', region: 'knees', severity: 0.6, description: 'ACL tears, meniscus injuries, and Osgood-Schlatter disease from rapid growth and athletics.', commonQuestion: 'Why do my knees hurt after practice?' },
      { id: 'm-teen-3', name: 'Back pain (posture)', region: 'upper-back', severity: 0.5, description: 'Poor posture from screens and heavy backpacks causes upper back strain.', commonQuestion: 'Why does my back hurt all the time?' },
      { id: 'm-teen-4', name: 'Mental health', region: 'brain', severity: 0.6, description: 'Anxiety and depression often first appear in teenage years.', commonQuestion: 'Is it normal to feel anxious all the time?' },
      { id: 'm-teen-5', name: 'Gynecomastia', region: 'chest', severity: 0.4, description: 'Temporary breast tissue growth during puberty — affects up to 70% of teen boys.', commonQuestion: 'Why is my chest swelling?' },
      { id: 'm-teen-6', name: 'Testicular concerns', region: 'reproductive', severity: 0.4, description: 'Varicoceles and awareness of testicular self-exams become relevant.', commonQuestion: 'Is this lump normal?' },
    ],
  },
  {
    sex: 'male',
    ageRange: '20-35',
    risks: [
      { id: 'm-ya-1', name: 'Lower back pain', region: 'lower-back', severity: 0.7, description: 'Sedentary desk work and improper lifting lead to chronic lower back issues.', commonQuestion: 'Why does my back always hurt at my desk?' },
      { id: 'm-ya-2', name: 'Mental health / Stress', region: 'brain', severity: 0.7, description: 'Career pressure, financial stress, and life transitions drive anxiety and burnout.', commonQuestion: 'Am I burned out or is this depression?' },
      { id: 'm-ya-3', name: 'Testicular cancer awareness', region: 'reproductive', severity: 0.5, description: 'Peak age for testicular cancer is 20-34. Most curable if caught early.', commonQuestion: 'Should I be checking for lumps?' },
      { id: 'm-ya-4', name: 'Weight gain (abdomen)', region: 'abdomen', severity: 0.5, description: 'Metabolism starts slowing; sedentary lifestyle leads to visceral fat accumulation.', commonQuestion: 'Why am I gaining a gut?' },
      { id: 'm-ya-5', name: 'Eye strain', region: 'eyes', severity: 0.5, description: 'Digital eye strain from prolonged screen time causes headaches and blurred vision.', commonQuestion: 'Why are my eyes always tired?' },
      { id: 'm-ya-6', name: 'Early hair thinning', region: 'head', severity: 0.5, description: 'Male pattern baldness can begin in the 20s — affects ~25% of men by 25.', commonQuestion: 'Is my hair starting to thin?' },
      { id: 'm-ya-7', name: 'Shoulder impingement', region: 'shoulders', severity: 0.4, description: 'Gym injuries and repetitive overhead movements cause rotator cuff strain.', commonQuestion: 'Why does my shoulder click and hurt?' },
    ],
  },
  {
    sex: 'male',
    ageRange: '36-50',
    risks: [
      { id: 'm-adult-1', name: 'Hair loss (balding)', region: 'head', severity: 0.8, description: 'Male pattern baldness accelerates. ~50% of men show significant thinning by 50.', commonQuestion: 'Can I stop my hair loss?' },
      { id: 'm-adult-2', name: 'Heart disease risk', region: 'chest', severity: 0.7, description: 'Cholesterol, blood pressure, and cardiovascular risk rise significantly.', commonQuestion: 'Should I worry about my heart?' },
      { id: 'm-adult-3', name: 'Chronic back pain', region: 'lower-back', severity: 0.7, description: 'Disc degeneration and muscle weakness make back pain increasingly chronic.', commonQuestion: 'Will my back pain ever go away?' },
      { id: 'm-adult-4', name: 'Metabolic syndrome', region: 'abdomen', severity: 0.7, description: 'Belly fat, high blood sugar, and insulin resistance cluster together.', commonQuestion: 'Am I pre-diabetic?' },
      { id: 'm-adult-5', name: 'Declining vision', region: 'eyes', severity: 0.6, description: 'Presbyopia (difficulty focusing close-up) typically starts in the early 40s.', commonQuestion: 'Why can\'t I read small text anymore?' },
      { id: 'm-adult-6', name: 'Joint stiffness', region: 'knees', severity: 0.5, description: 'Early osteoarthritis signs, especially in weight-bearing joints.', commonQuestion: 'Why are my knees stiff in the morning?' },
      { id: 'm-adult-7', name: 'Skin cancer screening', region: 'skin', severity: 0.5, description: 'Cumulative sun damage increases melanoma risk. Time to watch moles closely.', commonQuestion: 'Should I be worried about this mole?' },
      { id: 'm-adult-8', name: 'Erectile dysfunction', region: 'reproductive', severity: 0.4, description: 'Can be an early warning sign of cardiovascular disease.', commonQuestion: 'Is this normal at my age?' },
    ],
  },
  {
    sex: 'male',
    ageRange: '51-65',
    risks: [
      { id: 'm-mid-1', name: 'Prostate concerns', region: 'reproductive', severity: 0.8, description: 'BPH (enlarged prostate) affects most men. Prostate cancer screening becomes important.', commonQuestion: 'Why do I need to pee so often?' },
      { id: 'm-mid-2', name: 'Cardiovascular disease', region: 'chest', severity: 0.8, description: 'Heart attack risk peaks. Arterial plaque buildup, hypertension become critical.', commonQuestion: 'How do I know if I\'m having a heart attack?' },
      { id: 'm-mid-3', name: 'Type 2 diabetes', region: 'abdomen', severity: 0.7, description: 'Insulin resistance and metabolic decline make diabetes increasingly likely.', commonQuestion: 'Should I be testing my blood sugar?' },
      { id: 'm-mid-4', name: 'Colon cancer screening', region: 'abdomen', severity: 0.6, description: 'Colonoscopy recommended starting at 50. 3rd most common cancer in men.', commonQuestion: 'When should I get a colonoscopy?' },
      { id: 'm-mid-5', name: 'Hearing loss', region: 'head', severity: 0.5, description: 'Age-related hearing loss (presbycusis) becomes noticeable.', commonQuestion: 'Why do I keep asking people to repeat themselves?' },
      { id: 'm-mid-6', name: 'Rotator cuff degeneration', region: 'shoulders', severity: 0.5, description: 'Years of wear cause tendon breakdown. Tears become common.', commonQuestion: 'Why can\'t I lift my arm overhead anymore?' },
      { id: 'm-mid-7', name: 'Sleep apnea', region: 'neck', severity: 0.5, description: 'Weight gain and muscle tone loss increase obstructive sleep apnea risk.', commonQuestion: 'Why am I always tired despite sleeping?' },
      { id: 'm-mid-8', name: 'Osteoarthritis', region: 'knees', severity: 0.6, description: 'Cartilage wear accelerates. Knee and hip replacements become conversations.', commonQuestion: 'Do I need a knee replacement?' },
    ],
  },
  {
    sex: 'male',
    ageRange: '65+',
    risks: [
      { id: 'm-sr-1', name: 'Cognitive decline / Dementia', region: 'brain', severity: 0.8, description: 'Alzheimer\'s and vascular dementia risk increases sharply after 65.', commonQuestion: 'Is my forgetfulness normal or something worse?' },
      { id: 'm-sr-2', name: 'Heart failure', region: 'chest', severity: 0.8, description: 'Decades of cardiovascular strain culminate. Heart failure is the #1 cause of hospitalization.', commonQuestion: 'Why am I so short of breath?' },
      { id: 'm-sr-3', name: 'Osteoporosis / Fractures', region: 'hips', severity: 0.7, description: 'Bone density loss makes hip fractures a major mortality risk.', commonQuestion: 'Could I break a hip from a simple fall?' },
      { id: 'm-sr-4', name: 'Prostate cancer', region: 'reproductive', severity: 0.7, description: '60% of prostate cancers are diagnosed in men over 65.', commonQuestion: 'What does my PSA level mean?' },
      { id: 'm-sr-5', name: 'Vision loss', region: 'eyes', severity: 0.7, description: 'Cataracts, glaucoma, and macular degeneration threaten independence.', commonQuestion: 'Why is my vision getting cloudy?' },
      { id: 'm-sr-6', name: 'Balance / Fall risk', region: 'feet', severity: 0.6, description: 'Neuropathy, muscle weakness, and inner ear decline increase fall risk.', commonQuestion: 'Why do I feel unsteady on my feet?' },
      { id: 'm-sr-7', name: 'Arthritis', region: 'hands', severity: 0.6, description: 'Finger joints stiffen and ache. Grip strength declines.', commonQuestion: 'Why can\'t I open jars anymore?' },
      { id: 'm-sr-8', name: 'Lung disease', region: 'chest', severity: 0.5, description: 'COPD and reduced lung capacity affect breathing and endurance.', commonQuestion: 'Why do I get winded so easily?' },
    ],
  },

  // ──────────────────────────── FEMALE ────────────────────────────
  {
    sex: 'female',
    ageRange: '0-12',
    risks: [
      { id: 'f-child-1', name: 'Growing pains', region: 'lower-legs', severity: 0.5, description: 'Common leg aches during growth spurts, especially at night.', commonQuestion: 'Why do my legs hurt at night?' },
      { id: 'f-child-2', name: 'Ear infections', region: 'head', severity: 0.5, description: 'Frequent middle-ear infections in early childhood.', commonQuestion: 'Why do my ears keep hurting?' },
      { id: 'f-child-3', name: 'Tooth decay', region: 'teeth', severity: 0.5, description: 'Cavities from sugary diets and developing oral hygiene habits.', commonQuestion: 'Why do I get cavities?' },
      { id: 'f-child-4', name: 'UTI susceptibility', region: 'abdomen', severity: 0.4, description: 'Girls are more prone to urinary tract infections due to anatomy.', commonQuestion: 'Why does it burn when I pee?' },
      { id: 'f-child-5', name: 'Eczema / Skin rashes', region: 'skin', severity: 0.4, description: 'Atopic dermatitis is common in childhood, causing itchy dry patches.', commonQuestion: 'Why is my skin so itchy?' },
      { id: 'f-child-6', name: 'Early puberty concerns', region: 'chest', severity: 0.3, description: 'Precocious puberty is more common in girls. Breast development can start as early as 8.', commonQuestion: 'Is it normal to develop this early?' },
    ],
  },
  {
    sex: 'female',
    ageRange: '13-19',
    risks: [
      { id: 'f-teen-1', name: 'Menstrual pain / Irregularity', region: 'abdomen', severity: 0.8, description: 'Dysmenorrhea affects up to 90% of teens. Cycles take years to regulate.', commonQuestion: 'Are my painful periods normal?' },
      { id: 'f-teen-2', name: 'Acne', region: 'face', severity: 0.7, description: 'Hormonal fluctuations during puberty trigger breakouts.', commonQuestion: 'How do I get rid of my acne?' },
      { id: 'f-teen-3', name: 'Mental health / Body image', region: 'brain', severity: 0.7, description: 'Eating disorders, anxiety, and depression peak during teen years for girls.', commonQuestion: 'Is it normal to feel this way about my body?' },
      { id: 'f-teen-4', name: 'Scoliosis screening', region: 'upper-back', severity: 0.4, description: 'Adolescent idiopathic scoliosis is 8x more likely to need treatment in girls.', commonQuestion: 'Why is my back not straight?' },
      { id: 'f-teen-5', name: 'Knee injuries (ACL)', region: 'knees', severity: 0.5, description: 'Female athletes are 2-8x more likely to tear their ACL than males.', commonQuestion: 'Why did my knee give out?' },
      { id: 'f-teen-6', name: 'Iron deficiency', region: 'chest', severity: 0.5, description: 'Menstruation-related iron loss causes fatigue, pallor, and weakness.', commonQuestion: 'Why am I always so tired?' },
    ],
  },
  {
    sex: 'female',
    ageRange: '20-35',
    risks: [
      { id: 'f-ya-1', name: 'Reproductive health', region: 'reproductive', severity: 0.7, description: 'PCOS, endometriosis, fertility concerns, and contraception management.', commonQuestion: 'Could I have endometriosis?' },
      { id: 'f-ya-2', name: 'Mental health / Anxiety', region: 'brain', severity: 0.7, description: 'Women are 2x more likely than men to have anxiety disorders.', commonQuestion: 'Why do I feel so overwhelmed all the time?' },
      { id: 'f-ya-3', name: 'Migraines', region: 'head', severity: 0.6, description: 'Hormonal migraines affect 1 in 5 women. Often linked to menstrual cycle.', commonQuestion: 'Why do I get headaches before my period?' },
      { id: 'f-ya-4', name: 'Thyroid disorders', region: 'neck', severity: 0.5, description: 'Hypothyroidism and Hashimoto\'s are 5-8x more common in women.', commonQuestion: 'Could my thyroid be causing my symptoms?' },
      { id: 'f-ya-5', name: 'Lower back pain', region: 'lower-back', severity: 0.5, description: 'Desk work, pregnancy, and hormonal factors contribute to back pain.', commonQuestion: 'Why does my back hurt so much?' },
      { id: 'f-ya-6', name: 'Skin health / Sun damage', region: 'skin', severity: 0.4, description: 'Early sun damage accumulation. Melanoma is the most common cancer in women 25-29.', commonQuestion: 'Should I be worried about this mole?' },
      { id: 'f-ya-7', name: 'Breast awareness', region: 'chest', severity: 0.4, description: 'Self-exam awareness and understanding fibrocystic changes.', commonQuestion: 'Is this lump normal?' },
    ],
  },
  {
    sex: 'female',
    ageRange: '36-50',
    risks: [
      { id: 'f-adult-1', name: 'Perimenopause symptoms', region: 'reproductive', severity: 0.8, description: 'Hot flashes, irregular periods, mood changes, and sleep disruption begin.', commonQuestion: 'Am I starting menopause already?' },
      { id: 'f-adult-2', name: 'Breast cancer screening', region: 'chest', severity: 0.7, description: 'Mammogram screening becomes essential. Risk increases with age.', commonQuestion: 'When should I start getting mammograms?' },
      { id: 'f-adult-3', name: 'Metabolic changes', region: 'abdomen', severity: 0.6, description: 'Hormonal shifts redistribute fat to the midsection. Metabolism slows.', commonQuestion: 'Why am I gaining weight around my middle?' },
      { id: 'f-adult-4', name: 'Declining vision', region: 'eyes', severity: 0.6, description: 'Presbyopia typically begins in early 40s, affecting close-up focus.', commonQuestion: 'Why do I need reading glasses now?' },
      { id: 'f-adult-5', name: 'Joint pain', region: 'knees', severity: 0.5, description: 'Estrogen decline accelerates cartilage breakdown. Autoimmune arthritis risk peaks.', commonQuestion: 'Why do my joints ache more now?' },
      { id: 'f-adult-6', name: 'Hair thinning', region: 'head', severity: 0.5, description: 'Hormonal changes cause diffuse hair thinning, especially around the part line.', commonQuestion: 'Why is my hair falling out?' },
      { id: 'f-adult-7', name: 'Pelvic floor weakness', region: 'hips', severity: 0.5, description: 'Pregnancy, aging, and hormonal changes weaken pelvic floor muscles.', commonQuestion: 'Why do I leak when I sneeze?' },
      { id: 'f-adult-8', name: 'Cervical screening', region: 'reproductive', severity: 0.5, description: 'Regular Pap smears and HPV testing remain crucial.', commonQuestion: 'How often do I need a Pap smear?' },
    ],
  },
  {
    sex: 'female',
    ageRange: '51-65',
    risks: [
      { id: 'f-mid-1', name: 'Menopause / Post-menopause', region: 'reproductive', severity: 0.8, description: 'Hot flashes, vaginal atrophy, and hormone-related changes in full effect.', commonQuestion: 'Will these hot flashes ever stop?' },
      { id: 'f-mid-2', name: 'Osteoporosis', region: 'hips', severity: 0.8, description: 'Estrogen loss accelerates bone density decline. Women lose up to 20% in 5-7 years post-menopause.', commonQuestion: 'Am I at risk for osteoporosis?' },
      { id: 'f-mid-3', name: 'Cardiovascular disease', region: 'chest', severity: 0.7, description: 'Post-menopause, heart disease risk equals men. Often presents differently in women.', commonQuestion: 'Can women have heart attacks too?' },
      { id: 'f-mid-4', name: 'Breast cancer', region: 'chest', severity: 0.7, description: 'Peak incidence in 50s-60s. Regular mammograms and awareness critical.', commonQuestion: 'What are my breast cancer risk factors?' },
      { id: 'f-mid-5', name: 'Colon cancer screening', region: 'abdomen', severity: 0.6, description: 'Colonoscopy screening recommended. 3rd most common cancer in women.', commonQuestion: 'When should I get screened?' },
      { id: 'f-mid-6', name: 'Autoimmune flares', region: 'hands', severity: 0.5, description: 'Rheumatoid arthritis and other autoimmune conditions worsen.', commonQuestion: 'Why are my hands always swollen and stiff?' },
      { id: 'f-mid-7', name: 'Thyroid issues', region: 'neck', severity: 0.5, description: 'Thyroid nodules and dysfunction become more common with age.', commonQuestion: 'Should I have my thyroid checked?' },
      { id: 'f-mid-8', name: 'Weight management', region: 'abdomen', severity: 0.5, description: 'Hormonal and metabolic shifts make weight management increasingly difficult.', commonQuestion: 'Why can\'t I lose weight like I used to?' },
    ],
  },
  {
    sex: 'female',
    ageRange: '65+',
    risks: [
      { id: 'f-sr-1', name: 'Osteoporosis / Hip fractures', region: 'hips', severity: 0.9, description: 'Women account for 75% of hip fractures. A hip fracture can be life-threatening.', commonQuestion: 'How do I prevent breaking a hip?' },
      { id: 'f-sr-2', name: 'Cognitive decline / Dementia', region: 'brain', severity: 0.8, description: 'Women are disproportionately affected by Alzheimer\'s — 2/3 of cases.', commonQuestion: 'Is my memory loss just aging?' },
      { id: 'f-sr-3', name: 'Heart disease', region: 'chest', severity: 0.8, description: '#1 killer of women. Symptoms often atypical (jaw pain, nausea, fatigue).', commonQuestion: 'What does a heart attack feel like for women?' },
      { id: 'f-sr-4', name: 'Vision loss', region: 'eyes', severity: 0.7, description: 'Cataracts, glaucoma, and macular degeneration — women are at higher risk.', commonQuestion: 'Why is my vision getting worse?' },
      { id: 'f-sr-5', name: 'Arthritis', region: 'hands', severity: 0.7, description: 'Osteoarthritis in hands is extremely common. Heberden\'s nodes form at finger joints.', commonQuestion: 'Why are my fingers getting knobby?' },
      { id: 'f-sr-6', name: 'Balance / Fall risk', region: 'feet', severity: 0.7, description: 'Osteoporosis + balance issues = high fracture risk from falls.', commonQuestion: 'How can I prevent falls?' },
      { id: 'f-sr-7', name: 'Urinary incontinence', region: 'hips', severity: 0.6, description: 'Pelvic floor deterioration makes incontinence increasingly common.', commonQuestion: 'Is there anything I can do about leaking?' },
      { id: 'f-sr-8', name: 'Hearing loss', region: 'head', severity: 0.5, description: 'Age-related hearing loss affects quality of life and social connection.', commonQuestion: 'Do I need hearing aids?' },
    ],
  },
];

export function getProfile(sex: 'male' | 'female', ageRange: string): HealthProfile | undefined {
  return HEALTH_PROFILES.find((p) => p.sex === sex && p.ageRange === ageRange);
}
