/* Station 2: Hospital medication-related problem (MRP). Find ONE key MRP and recommend. Fictional patients. */
window.PS = window.PS || {};
PS.cases = PS.cases || [];
(function () {
  const L = (en, ms, zh) => ({ en, ms, zh });
  const P = {
    stop: ['\\b(stop|discontinu\\w*|withh?old|hold|cease|suspend|omit|avoid)\\b', 2], stopMs: ['\\b(henti\\w*|berhenti|tahan|elak\\w*|jangan)\\b', 2], stopZh: ['(停|暂停|避免|不要用|停用)', 2],
    alt: ['\\b(alternative|switch|change to|replace|instead|substitut\\w*|other (agent|option|antibiotic|method))\\b', 2], altMs: ['\\b(alternatif|tukar|gantikan|ganti|pilihan lain)\\b', 2], altZh: ['(替代|改用|换成|换用|其他选择)', 2],
    monitor: ['\\b(monitor\\w*|recheck|repeat|check (again|daily|closely)|daily|serial|trend)\\b', 2], monitorMs: ['\\b(pantau\\w*|semak semula|ulang)\\b', 2], monitorZh: ['(监测|复查|每天查|追踪|密切观察)', 2]
  };
  const STD = (key, extra) => [P[key], P[key + 'Ms'], P[key + 'Zh']].concat(extra || []);

  /* ---------- 1 ---------- */
  PS.cases.push({
    id: 's2-01', station: 2, difficulty: 1, uncommon: false,
    title: L('Mr Lim: cellulitis and CKD', 'Encik Lim: selulitis dan CKD', '林先生：蜂窝组织炎与慢性肾病'),
    condition: 'T2DM, CKD stage 4, cellulitis', ageGroup: 'elderly',
    setting: L('Medical ward, Hospital Seri Mutiara (day 2 of admission)', 'Wad perubatan, Hospital Seri Mutiara (hari ke-2)', 'Seri Mutiara医院内科病房（入院第2天）'),
    role: 'patient',
    person: { name: 'Mr Lim Kok Wai', age: 76, sex: 'M', ethnicity: 'Chinese', lang: 'en',
      accent: L('Retired English teacher: precise, polite English.', 'Bekas guru Bahasa Inggeris: bahasa Inggeris yang teratur.', '退休英文老师：英语标准有礼。'),
      look: { sex: 'M', age: 76, skin: 'light', hair: 'bald', hairColor: 'white', glasses: true, shirt: '#7f9fb8' },
      persona: L('Retired teacher, knows his "kidneys are weak". Takes all his medicines faithfully.', 'Pesara guru, tahu "buah pinggang lemah". Ambil ubat dengan setia.', '退休老师，知道自己“肾不好”，按时吃药。') },
    brief: L('You are the ward pharmacist reviewing Mr Lim, 76, admitted with left leg cellulitis. Review the medication chart and results in Documents and talk to the patient if needed. Identify the ONE most important medication-related problem and write your recommendation to the medical team (SBAR) in the answer tab.',
      'Anda pegawai farmasi wad yang menyemak Encik Lim, 76 tahun, dimasukkan kerana selulitis kaki kiri. Semak carta ubat dan keputusan dalam Dokumen, dan bercakap dengan pesakit jika perlu. Kenal pasti SATU masalah berkaitan ubat yang paling penting dan tulis cadangan kepada pasukan perubatan (SBAR) dalam tab jawapan.',
      '你是病房药剂师，正在审阅因左腿蜂窝组织炎入院的76岁林先生。请查看“资料”中的用药单和检验结果，必要时与病人交谈。找出一个最重要的用药问题，并在答题页用SBAR格式写建议给医疗团队。'),
    opening: L('Good morning. The leg is less red today, I think.', 'Selamat pagi. Rasanya kaki kurang merah hari ini.', '早上好。我觉得今天腿没那么红了。'),
    mood: 'neutral',
    docs: [
      { title: L('Inpatient medication chart', 'Carta ubat pesakit dalam', '住院用药单'), kind: 'table', head: ['Medicine', 'Dose', 'Route', 'Frequency'],
        rows: [['Metformin', '1 g', 'PO', 'BD'], ['Amlodipine', '10 mg', 'PO', 'OD'], ['Atorvastatin', '20 mg', 'PO', 'ON'], ['Cloxacillin', '1 g', 'IV', '6-hourly']], note: L('Home medicines continued on admission.', 'Ubat rumah diteruskan semasa masuk wad.', '入院时继续使用家中药物。') },
      { title: L('Results (today)', 'Keputusan (hari ini)', '检验结果（今天）'), kind: 'labs', rows: [['Serum creatinine', '210 µmol/L', '60–110', 'H'], ['eGFR', '24 mL/min/1.73 m²', '> 90', 'L'], ['eGFR (clinic, 6 months ago)', '26 mL/min/1.73 m²', '', 'L'], ['Potassium', '4.6 mmol/L', '3.5–5.0', ''], ['Random blood glucose', '11.2 mmol/L', '', 'H']] }
    ],
    topics: [
      { id: 'greet', r: L('Good morning to you too.', 'Selamat pagi.', '早上好。') },
      { id: 'identity', r: L('Lim Kok Wai, seventy-six.', 'Lim Kok Wai, 76 tahun.', '林国威，76岁。') },
      { id: 'consent', r: L('Of course, go ahead.', 'Sudah tentu, silakan.', '当然，请说。') },
      { id: 'complaint', r: L('My left leg became red and swollen. They are giving me a drip antibiotic.', 'Kaki kiri jadi merah dan bengkak. Mereka beri antibiotik melalui drip.', '左腿红肿，他们在给我打点滴抗生素。') },
      { id: 'conditions', key: true, r: L('Diabetes for twenty years, high blood pressure, and my kidneys are weak. The clinic doctor said stage four.', 'Kencing manis 20 tahun, darah tinggi, dan buah pinggang lemah. Doktor klinik kata tahap empat.', '糖尿病二十年，高血压，肾也不好，诊所医生说是第四期。') },
      { id: 'renal', key: true, r: L('Yes, kidney function is low. They check every few months at the clinic. It has been about the same.', 'Ya, fungsi buah pinggang rendah. Klinik periksa setiap beberapa bulan. Lebih kurang sama.', '对，肾功能低。诊所每几个月查一次，差不多一样。') },
      { id: 'current_meds', key: true, r: L('Metformin two tablets a day, amlodipine, and the cholesterol one at night. Same as at home.', 'Metformin dua kali sehari, amlodipine, dan ubat kolesterol waktu malam. Sama macam di rumah.', '二甲双胍一天两次、氨氯地平，晚上一粒降胆固醇药。跟家里一样。') },
      { id: 'how_take', r: L('Metformin 1 gram morning and night with food, for many years.', 'Metformin 1 gram pagi dan malam selepas makan, bertahun-tahun.', '二甲双胍1克早晚饭后吃，吃了很多年。') },
      { id: 'adherence', r: L('I never miss. My wife and I are very disciplined.', 'Tak pernah tinggal. Saya dan isteri sangat berdisiplin.', '从来没漏，我和太太很自律。') },
      { id: 'gi', r: L('Stomach is fine. No vomiting, no diarrhoea.', 'Perut okey. Tiada muntah, tiada cirit-birit.', '肚子没事，没有呕吐也没有腹泻。') },
      { id: 'allergy', r: L('No drug allergy.', 'Tiada alahan ubat.', '没有药物过敏。') },
      { id: 'adr', r: L('No problems with my medicines that I know of.', 'Tiada masalah dengan ubat setahu saya.', '据我所知药没什么问题。') },
      { id: 'readings', r: L('At home my sugar is usually around eight to ten.', 'Di rumah gula biasanya lapan hingga sepuluh.', '在家血糖通常八到十。') },
      { id: 'closing', r: L('Thank you for checking.', 'Terima kasih kerana menyemak.', '谢谢你帮我检查。') }
    ],
    answer: {
      drugs: ['Metformin', 'Amlodipine', 'Atorvastatin', 'Cloxacillin'],
      target: 'Metformin', category: ['contra'], acceptCategory: ['dosehigh'],
      points: [
        { id: 'stop', pts: 3, label: L('Recommend stopping (withholding) metformin', 'Cadang hentikan metformin', '建议停用二甲双胍'), p: STD('stop') },
        { id: 'renal', pts: 2, label: L('States the reason: eGFR below 30 (24 mL/min/1.73 m²)', 'Nyatakan sebab: eGFR bawah 30', '说明原因：eGFR低于30'), p: [['\\b(egfr|gfr|renal|kidney|crcl|creatinine|ckd)\\b', 2], ['\\b(buah pinggang|kreatinin)\\b', 2], ['(肾|肌酐)', 2]] },
        { id: 'alt', pts: 2, label: L('Suggests an alternative glucose-lowering plan suitable for this kidney function', 'Cadang alternatif kawalan gula yang sesuai untuk fungsi buah pinggang', '建议适合此肾功能的替代降糖方案'), p: STD('alt', [['\\b(insulin)\\b', 2]]) },
        { id: 'monitor', pts: 1, label: L('Monitor blood glucose after the change', 'Pantau gula darah selepas perubahan', '调整后监测血糖'), p: STD('monitor', [['\\b(cbg|glucose|sugar|bsp)\\b', 1], ['(血糖)', 1], ['\\b(gula)\\b', 1]]) }
      ]
    },
    model: L('S: Mr Lim, 76, admitted with left leg cellulitis, is on metformin 1 g BD continued from home. B: T2DM, hypertension, CKD stage 4. A: eGFR 24 today (26 six months ago, so stable but below 30). Metformin is contraindicated when eGFR is below 30 mL/min/1.73 m². R: Please stop metformin and start an alternative glucose-lowering regimen suitable for this level of kidney function (for example insulin as the team sees fit, guided by the Malaysian T2DM CPG), then monitor capillary blood glucose.',
      'S: Encik Lim, 76, selulitis kaki kiri, menerima metformin 1 g BD dari rumah. B: T2DM, darah tinggi, CKD tahap 4. A: eGFR 24 hari ini (26 enam bulan lalu, stabil tetapi bawah 30). Metformin dikontraindikasikan apabila eGFR di bawah 30. R: Sila hentikan metformin dan mulakan regimen alternatif yang sesuai dengan fungsi buah pinggang (contohnya insulin mengikut pertimbangan pasukan), dan pantau gula darah kapilari.',
      'S：76岁林先生因左腿蜂窝组织炎入院，继续服用家中的二甲双胍1 g BD。B：2型糖尿病、高血压、CKD第4期。A：今天eGFR 24（六个月前26，稳定但低于30）。eGFR低于30时二甲双胍禁用。R：请停用二甲双胍，改用适合此肾功能的降糖方案（如由团队决定的胰岛素），并监测指尖血糖。'),
    explain: [
      { t: L('Metformin is contraindicated when eGFR is below 30 mL/min/1.73 m², because the risk of lactic acidosis rises as kidney function falls; it should be stopped if eGFR falls below 30.', 'Metformin dikontraindikasikan apabila eGFR bawah 30 mL/min/1.73 m², kerana risiko asidosis laktik meningkat apabila fungsi buah pinggang menurun; ia perlu dihentikan jika eGFR jatuh bawah 30.', 'eGFR低于30 mL/min/1.73 m²时禁用二甲双胍，因为肾功能下降会增加乳酸酸中毒风险；eGFR降至30以下应停药。'), r: ['fda-metformin', 'niddk-metformin'] },
      { t: L('The other charted drugs do not create a more urgent problem here, so prioritise the contraindicated drug.', 'Ubat lain dalam carta tidak menimbulkan masalah yang lebih mendesak di sini; utamakan ubat yang dikontraindikasikan.', '单上其他药物在此没有更紧急的问题，应优先处理禁忌药物。'), r: ['fda-metformin', 'pcne'] }
    ],
    refs: ['fda-metformin', 'niddk-metformin', 'pcne']
  });

  /* ---------- 2 ---------- */
  PS.cases.push({
    id: 's2-02', station: 2, difficulty: 1, uncommon: false,
    title: L('Aisyah: dengue, day 5', 'Aisyah: denggi, hari ke-5', 'Aisyah：骨痛热症第5天'),
    condition: 'Dengue', ageGroup: 'young',
    setting: L('Medical ward, Hospital Seri Mutiara', 'Wad perubatan, Hospital Seri Mutiara', 'Seri Mutiara医院内科病房'),
    role: 'patient',
    person: { name: 'Cik Nur Aisyah binti Kamal', age: 24, sex: 'F', ethnicity: 'Malay', lang: 'ms',
      accent: L('Young urban Malay, mixes English words ("okay", "actually").', 'Anak muda bandar, campur perkataan Inggeris.', '城市年轻马来人，夹杂英文词。'),
      look: { sex: 'F', age: 24, skin: 'fair', hijab: '#4c7db8', shirt: '#cfe0f2' },
      persona: L('University student, tired and achy, wants something stronger for the body pain.', 'Pelajar universiti, letih dan sakit badan, mahu ubat lebih kuat untuk sakit badan.', '大学生，疲倦全身酸痛，想要更强的止痛药。') },
    brief: L('You are the ward pharmacist. Cik Nur Aisyah, 24, is on day 5 of illness with dengue. Review the chart and results in Documents and talk to the patient if needed. Identify the ONE most important medication-related problem and write your SBAR recommendation in the answer tab.',
      'Anda pegawai farmasi wad. Cik Nur Aisyah, 24 tahun, hari ke-5 penyakit denggi. Semak carta dan keputusan dalam Dokumen dan bercakap dengan pesakit jika perlu. Kenal pasti SATU masalah berkaitan ubat paling penting dan tulis cadangan SBAR dalam tab jawapan.',
      '你是病房药剂师。24岁的Nur Aisyah小姐骨痛热症（登革热）发病第5天。请查看用药单和结果，必要时与病人交谈。找出一个最重要的用药问题，并在答题页写SBAR建议。'),
    opening: L('Hi… my whole body aches. Last night they gave me a pain killer, finally slept a bit.', 'Hai… satu badan sakit. Malam tadi diorang bagi ubat tahan sakit, baru boleh tidur sikit.', '嗨……全身酸痛。昨晚他们给了止痛药，才睡了一下。'),
    mood: 'pain',
    docs: [
      { title: L('Inpatient medication chart', 'Carta ubat pesakit dalam', '住院用药单'), kind: 'table', head: ['Medicine', 'Dose', 'Route', 'Frequency', 'Notes'],
        rows: [['Sodium chloride 0.9%', 'as per fluid chart', 'IV', 'continuous', ''], ['Paracetamol', '1 g', 'PO', 'QID PRN fever/pain', ''], ['Diclofenac', '50 mg', 'PO', 'TDS PRN myalgia', 'Added by night team; 1 dose given 02:00']] },
      { title: L('Results', 'Keputusan', '检验结果'), kind: 'labs', rows: [['Platelets (day 3)', '120 × 10⁹/L', '150–400', 'L'], ['Platelets (day 4)', '80 × 10⁹/L', '150–400', 'L'], ['Platelets (day 5, today)', '45 × 10⁹/L', '150–400', 'L'], ['Haematocrit (day 4 → day 5)', '42% → 46%', '36–46', 'H']] }
    ],
    topics: [
      { id: 'greet', r: L('Hi.', 'Hai.', '嗨。') },
      { id: 'identity', r: L('Nur Aisyah binti Kamal, twenty-four.', 'Nur Aisyah binti Kamal, 24 tahun.', 'Nur Aisyah binti Kamal，24岁。') },
      { id: 'consent', r: L('Okay, sure.', 'Okey, boleh.', '好的。') },
      { id: 'complaint', r: L('Fever five days, they said dengue. Body pain, back of my eyes pain.', 'Demam lima hari, doktor kata denggi. Sakit badan, belakang mata sakit.', '发烧五天，说是骨痛热症。全身痛，眼睛后面也痛。') },
      { id: 'pain', key: true, r: L('Body and joints very sore. Last night they gave me a tablet for the pain at about two a.m.', 'Badan dan sendi sakit sangat. Malam tadi pukul dua pagi diorang bagi satu biji ubat sakit.', '身体和关节很酸痛。昨晚两点左右给了一粒止痛药。'), mood: 'pain' },
      { id: 'tried', r: L('Panadol from the nurse, and last night another painkiller.', 'Panadol dari nurse, dan malam tadi ubat tahan sakit lain.', '护士给了Panadol，昨晚又给了另一种止痛药。') },
      { id: 'bleeding', key: true, r: L('Actually this morning when I brushed my teeth, my gums bled a little. Is that normal?', 'Sebenarnya pagi tadi masa gosok gigi, gusi berdarah sikit. Normal ke?', '其实今早刷牙时牙龈出了一点血，正常吗？'), mood: 'worried' },
      { id: 'gi', r: L('Nausea a bit, no vomiting. Some tummy discomfort.', 'Loya sikit, tak muntah. Perut rasa tak selesa sikit.', '有点恶心，没吐。肚子有点不舒服。') },
      { id: 'fever', r: L('Fever came down since yesterday.', 'Demam dah turun sejak semalam.', '昨天开始退烧了。') },
      { id: 'current_meds', r: L('Before this, no regular medicines.', 'Sebelum ni tak ada ubat tetap.', '之前没有长期吃药。') },
      { id: 'allergy', r: L('No allergy.', 'Tiada alahan.', '没有过敏。') },
      { id: 'pregnancy', r: L('No, not pregnant. Period finished last week.', 'Tak, tak mengandung. Haid habis minggu lepas.', '没有怀孕，上星期月经刚完。') },
      { id: 'labs', r: L('The doctor said my platelets are dropping.', 'Doktor kata platelet saya turun.', '医生说我的血小板在下降。'), mood: 'worried' },
      { id: 'closing', r: L('Thank you. Please, can I still have something for the pain?', 'Terima kasih. Boleh saya dapat ubat untuk sakit lagi?', '谢谢。我还能拿止痛药吗？') }
    ],
    answer: {
      drugs: ['Sodium chloride 0.9%', 'Paracetamol', 'Diclofenac'],
      target: 'Diclofenac', category: ['contra'], acceptCategory: ['adr'],
      points: [
        { id: 'stop', pts: 3, label: L('Recommend stopping diclofenac (avoid NSAIDs)', 'Cadang hentikan diclofenac (elak NSAID)', '建议停用双氯芬酸（避免NSAID）'), p: STD('stop', [['\\b(nsaids?)\\b', 1]]) },
        { id: 'why', pts: 2, label: L('Reason: bleeding risk in dengue (platelets falling, gum bleeding)', 'Sebab: risiko pendarahan dalam denggi', '原因：骨痛热症出血风险（血小板下降、牙龈出血）'), p: [['\\b(bleed\\w*|platelet\\w*|haemorrhag\\w*|hemorrhag\\w*)\\b', 2], ['\\b(pendarahan|berdarah|platelet)\\b', 2], ['(出血|血小板)', 2]] },
        { id: 'para', pts: 2, label: L('Use paracetamol for pain/fever instead', 'Guna paracetamol untuk sakit/demam', '改用扑热息痛止痛退烧'), p: [['\\b(paracetamol|acetaminophen|panadol)\\b', 2], ['(扑热息痛|对乙酰氨基酚|必理痛)', 2]] },
        { id: 'monitor', pts: 1, label: L('Monitor for bleeding and platelet/haematocrit trend; inform the doctor of the gum bleeding', 'Pantau pendarahan dan trend platelet/hematokrit', '监测出血及血小板／红细胞压积趋势'), p: STD('monitor') }
      ]
    },
    model: L('S: Cik Aisyah, dengue day 5, received one dose of diclofenac 50 mg overnight (charted TDS PRN). B: Platelets falling 120 → 80 → 45, haematocrit rising, and new gum bleeding this morning. A: NSAIDs should be avoided in dengue because they increase bleeding risk. R: Please stop diclofenac and use paracetamol for pain and fever. Monitor for bleeding and the platelet and haematocrit trend, and review the gum bleeding as a warning sign.',
      'S: Cik Aisyah, denggi hari ke-5, menerima satu dos diclofenac 50 mg semalam (TDS PRN). B: Platelet menurun 120 → 80 → 45, hematokrit meningkat, gusi berdarah pagi ini. A: NSAID patut dielakkan dalam denggi kerana meningkatkan risiko pendarahan. R: Sila hentikan diclofenac dan guna paracetamol untuk sakit dan demam; pantau pendarahan serta trend platelet dan hematokrit, dan nilai gusi berdarah sebagai tanda amaran.',
      'S：Aisyah小姐，骨痛热症第5天，昨夜用了一次双氯芬酸50 mg（TDS PRN）。B：血小板120 → 80 → 45下降，红细胞压积上升，今早牙龈出血。A：骨痛热症应避免NSAID，因会增加出血风险。R：请停用双氯芬酸，以扑热息痛止痛退烧；监测出血、血小板与红细胞压积趋势，并把牙龈出血作为警示征象评估。'),
    explain: [
      { t: L('In dengue, paracetamol is used for fever and pain. Aspirin and other NSAIDs (e.g. ibuprofen, diclofenac) should be avoided because they increase the risk of bleeding.', 'Dalam denggi, paracetamol digunakan untuk demam dan sakit. Aspirin dan NSAID lain (cth. ibuprofen, diclofenac) perlu dielakkan kerana meningkatkan risiko pendarahan.', '骨痛热症用扑热息痛退烧止痛；应避免阿司匹林及其他NSAID（如布洛芬、双氯芬酸），因为会增加出血风险。'), r: ['who-dengue', 'cdc-dengue', 'moh-dengue'] },
      { t: L('Bleeding from the gums is one of the warning signs that need prompt medical review in dengue.', 'Gusi berdarah adalah salah satu tanda amaran yang memerlukan penilaian perubatan segera dalam denggi.', '牙龈出血是骨痛热症需要及时医疗评估的警示征象之一。'), r: ['who-dengue', 'cdc-dengue'] }
    ],
    refs: ['who-dengue', 'cdc-dengue', 'moh-dengue', 'pcne']
  });

  /* ---------- 3 ---------- */
  PS.cases.push({
    id: 's2-03', station: 2, difficulty: 2, uncommon: false,
    title: L('Mrs Kamala: warfarin and pneumonia', 'Puan Kamala: warfarin dan pneumonia', 'Kamala女士：华法林与肺炎'),
    condition: 'Atrial fibrillation, community-acquired pneumonia', ageGroup: 'elderly',
    setting: L('Medical ward, Hospital Seri Mutiara (day 3)', 'Wad perubatan, Hospital Seri Mutiara (hari ke-3)', 'Seri Mutiara医院内科病房（第3天）'),
    role: 'patient',
    person: { name: 'Mrs Kamala a/p Nadarajan', age: 68, sex: 'F', ethnicity: 'Indian', lang: 'en',
      accent: L('Malaysian Indian English, warm, calls you "dear".', 'Bahasa Inggeris loghat India Malaysia, mesra.', '马来西亚印裔英语，亲切，叫你“dear”。'),
      look: { sex: 'F', age: 68, skin: 'deep', hair: 'bun', hairColor: 'grey', shirt: '#c0392b' },
      persona: L('Retired nurse. Knows her warfarin well and carries her INR book. Noticed a new bruise.', 'Pesara jururawat. Kenal warfarin dengan baik dan bawa buku INR. Perasan lebam baharu.', '退休护士，很了解华法林，随身带INR本，发现新瘀青。') },
    brief: L('You are the ward pharmacist. Mrs Kamala, 68, with atrial fibrillation on warfarin, was admitted with community-acquired pneumonia 3 days ago. Review Documents and talk to the patient if needed. Identify the ONE most important MRP and write your SBAR recommendation.',
      'Anda pegawai farmasi wad. Puan Kamala, 68 tahun, AF dengan warfarin, dimasukkan 3 hari lalu kerana pneumonia. Semak Dokumen dan bercakap dengan pesakit jika perlu. Kenal pasti SATU MRP paling penting dan tulis cadangan SBAR.',
      '你是病房药剂师。68岁的Kamala女士有房颤，服用华法林，三天前因社区获得性肺炎入院。请查看资料，必要时与病人交谈。找出一个最重要的用药问题并写SBAR建议。'),
    opening: L('Hello dear. You see this bruise on my arm? Wasn\'t there before.', 'Hello dik. Nampak lebam di lengan saya? Dulu tak ada.', '你好亲爱的。你看我手臂这块瘀青？以前没有的。'),
    mood: 'worried',
    docs: [
      { title: L('Inpatient medication chart', 'Carta ubat pesakit dalam', '住院用药单'), kind: 'table', head: ['Medicine', 'Dose', 'Route', 'Frequency', 'Start'],
        rows: [['Warfarin (target INR 2–3, AF)', '4 mg', 'PO', 'ON', 'home'], ['Ceftriaxone', '2 g', 'IV', 'OD', 'day 1'], ['Clarithromycin', '500 mg', 'PO', 'BD', 'day 1'], ['Bisoprolol', '2.5 mg', 'PO', 'OD', 'home']] },
      { title: L('Results', 'Keputusan', '检验结果'), kind: 'labs', rows: [['INR (day 1)', '2.4', '2.0–3.0 target', ''], ['INR (day 3, today)', '4.6', '2.0–3.0 target', 'H'], ['Haemoglobin', '12.1 g/dL', '12–15', ''], ['Platelets', '230 × 10⁹/L', '150–400', '']] }
    ],
    topics: [
      { id: 'greet', r: L('Hello, hello.', 'Hello.', '你好。') },
      { id: 'identity', r: L('Kamala Nadarajan, sixty-eight.', 'Kamala Nadarajan, 68 tahun.', 'Kamala Nadarajan，68岁。') },
      { id: 'consent', r: L('Yes dear, ask.', 'Ya, tanyalah.', '好的，问吧。') },
      { id: 'complaint', r: L('Chest infection. Cough and fever, better now with the antibiotics.', 'Jangkitan dada. Batuk dan demam, dah baik sikit dengan antibiotik.', '胸部感染，咳嗽发烧，用了抗生素好些了。') },
      { id: 'bleeding', key: true, r: L('Only this bruise on my arm, came yesterday. No gum bleeding, no black stool, urine normal colour.', 'Hanya lebam di lengan ni, semalam. Gusi tak berdarah, najis tak hitam, air kencing warna biasa.', '只有手臂这块瘀青，昨天出现的。牙龈没出血，大便不黑，小便颜色正常。'), mood: 'worried' },
      { id: 'current_meds', key: true, r: L('Warfarin 4 mg at night and bisoprolol in the morning. Here they added antibiotics, a drip and some tablets.', 'Warfarin 4 mg waktu malam dan bisoprolol waktu pagi. Di sini mereka tambah antibiotik, drip dan tablet.', '晚上华法林4 mg，早上比索洛尔。这里加了抗生素，点滴和药片。') },
      { id: 'how_take', r: L('Warfarin 4 mg every night at nine, for three years. INR always stable, between two and three.', 'Warfarin 4 mg setiap malam pukul sembilan, tiga tahun. INR sentiasa stabil antara dua dan tiga.', '华法林4 mg每晚九点吃，三年了。INR一直稳定在2到3之间。') },
      { id: 'labs', key: true, r: L('The doctor said my INR is high today. On admission it was fine.', 'Doktor kata INR saya tinggi hari ini. Masa masuk okey.', '医生说今天INR高了，入院时还正常。'), mood: 'worried' },
      { id: 'adherence', r: L('I never miss my warfarin. I was a nurse, you know.', 'Saya tak pernah tinggal warfarin. Saya bekas nurse.', '我从不漏华法林，我以前是护士。') },
      { id: 'otc', r: L('No other medicines, no painkillers. I know about warfarin.', 'Tiada ubat lain, tiada ubat tahan sakit. Saya tahu tentang warfarin.', '没有其他药，也没吃止痛药，我懂华法林的。') },
      { id: 'herbal', r: L('No supplements, no herbs. My diet is the same as usual.', 'Tiada suplemen, tiada herba. Pemakanan sama seperti biasa.', '没有保健品和草药，饮食跟平常一样。') },
      { id: 'lifestyle', r: L('Hospital food, same as always, not much change.', 'Makanan hospital, tak banyak berubah.', '吃医院的饭，没什么变化。') },
      { id: 'allergy', r: L('No allergy.', 'Tiada alahan.', '没有过敏。') },
      { id: 'closing', r: L('Thank you dear. Please tell the doctor about my bruise.', 'Terima kasih. Tolong bagitau doktor pasal lebam saya.', '谢谢。请跟医生说我瘀青的事。') }
    ],
    answer: {
      drugs: ['Warfarin', 'Ceftriaxone', 'Clarithromycin', 'Bisoprolol'],
      target: ['Clarithromycin', 'Warfarin'], targetEqual: true, category: ['interaction'], acceptCategory: ['adr', 'monitoring'],
      points: [
        { id: 'interaction', pts: 2, label: L('Identifies the clarithromycin and warfarin interaction as the likely cause of the INR rise', 'Kenal pasti interaksi clarithromycin dan warfarin', '指出克拉霉素与华法林相互作用是INR升高的可能原因'), p: [['\\b(interact\\w*|potentiat\\w*|cyp|inhibit\\w*|macrolide)\\b', 2], ['\\b(interaksi|berinteraksi|perencat\\w*)\\b', 2], ['(相互作用|抑制)', 2]] },
        { id: 'warf', pts: 2, label: L('Withhold or reduce warfarin per the local anticoagulation protocol', 'Tahan atau kurangkan warfarin mengikut protokol', '按抗凝方案暂停或减少华法林'), p: STD('stop', [['\\b(reduce|lower|decrease)\\b', 2], ['\\b(kurangkan)\\b', 2], ['(减量|减少)', 2]]) },
        { id: 'inr', pts: 2, label: L('Monitor INR closely until stable', 'Pantau INR dengan rapi', '密切监测INR'), p: [['\\b(inr)\\b', 1]].concat(STD('monitor')) },
        { id: 'bleed', pts: 1, label: L('Check and monitor for bleeding (new bruise reported)', 'Pantau tanda pendarahan', '观察出血迹象'), p: [['\\b(bleed\\w*|bruis\\w*)\\b', 2], ['\\b(pendarahan|lebam)\\b', 2], ['(出血|瘀青)', 2]] },
        { id: 'abx', pts: 1, label: L('Review the need for clarithromycin or a non-interacting alternative per the CAP guideline', 'Semak keperluan clarithromycin atau alternatif', '评估是否需要克拉霉素或改用无相互作用的替代药'), p: STD('alt', [['\\b(review)\\b', 1]]) }
      ]
    },
    model: L('S: Mrs Kamala, AF on warfarin 4 mg ON (target INR 2–3), now INR 4.6 on day 3 (2.4 on admission) with a new bruise. B: Started clarithromycin 500 mg BD + ceftriaxone for CAP on day 1. A: Clarithromycin can raise the INR in patients on warfarin, so close INR monitoring and dose adjustment are needed. R: Please withhold or reduce warfarin according to the anticoagulation protocol and monitor INR closely (daily) until stable. Check for bleeding, and review whether clarithromycin is still needed or whether a non-interacting alternative fits the CAP guideline.',
      'S: Puan Kamala, AF dengan warfarin 4 mg ON (sasaran INR 2–3), INR 4.6 hari ke-3 (2.4 semasa masuk) dengan lebam baharu. B: Clarithromycin 500 mg BD + ceftriaxone dimulakan hari 1. A: Interaksi ubat: clarithromycin boleh meningkatkan INR pada pesakit warfarin; pemantauan INR rapi dan pelarasan dos diperlukan. R: Tahan atau kurangkan warfarin mengikut protokol, pantau INR setiap hari sehingga stabil, periksa pendarahan, dan semak keperluan clarithromycin atau alternatif.',
      'S：Kamala女士，房颤服华法林4 mg ON（目标INR 2–3），第3天INR 4.6（入院2.4），出现新瘀青。B：第1天开始克拉霉素500 mg BD＋头孢曲松。A：克拉霉素可使服用华法林者INR升高，需要密切监测INR并调整剂量。R：按抗凝方案暂停或减少华法林，每天监测INR直到稳定，检查出血，评估是否仍需克拉霉素或改用无相互作用的替代药。'),
    explain: [
      { t: L('Clarithromycin has been associated with marked INR rises in patients on warfarin; the combination needs increased INR monitoring and warfarin dose adjustment if necessary.', 'Clarithromycin dikaitkan dengan peningkatan INR yang ketara pada pesakit warfarin; gabungan ini memerlukan pemantauan INR yang lebih kerap dan pelarasan dos warfarin jika perlu.', '克拉霉素与服用华法林者INR显著升高有关；联用时需加强INR监测，必要时调整华法林剂量。'), r: ['pmc-clari-warf', 'medsafe-macrolide'] },
      { t: L('Recent antibiotic therapy is a recognised risk factor for INR rises in patients on warfarin, so check the INR soon after starting a macrolide.', 'Terapi antibiotik baru-baru ini ialah faktor risiko peningkatan INR; periksa INR tidak lama selepas memulakan makrolida.', '近期使用抗生素是华法林患者INR升高的已知风险因素，开始大环内酯类后应尽早复查INR。'), r: ['medsafe-macrolide', 'pmc-clari-warf'] }
    ],
    refs: ['pmc-clari-warf', 'medsafe-macrolide', 'pcne']
  });

  /* ---------- 4 ---------- */
  PS.cases.push({
    id: 's2-04', station: 2, difficulty: 3, uncommon: false,
    title: L('Ms Tan: new TB treatment', 'Cik Tan: rawatan TB baharu', '陈小姐：开始结核病治疗'),
    condition: 'Pulmonary tuberculosis, contraception', ageGroup: 'young',
    setting: L('Chest ward, Hospital Seri Mutiara', 'Wad dada, Hospital Seri Mutiara', 'Seri Mutiara医院胸腔科病房'),
    role: 'patient',
    person: { name: 'Ms Tan Mei Ling', age: 26, sex: 'F', ethnicity: 'Chinese', lang: 'zh',
      accent: L('Mandarin with a Penang touch; shy when talking about contraception.', 'Mandarin loghat Pulau Pinang; malu bila sebut kontraseptif.', '带槟城口音的华语；谈到避孕会害羞。'),
      look: { sex: 'F', age: 26, skin: 'light', hair: 'long', hairColor: 'black', shirt: '#7ac0b5', mask: true },
      persona: L('Accountant, recently diagnosed with pulmonary TB. On the combined pill for 3 years and does not want to get pregnant.', 'Akauntan, baru didiagnos TB paru-paru. Makan pil kombinasi 3 tahun, tidak mahu hamil.', '会计，刚确诊肺结核。吃复方避孕药三年，不想怀孕。') },
    brief: L('You are the ward pharmacist. Ms Tan, 26, was diagnosed with pulmonary tuberculosis and started on first-line TB treatment yesterday. Review Documents and talk to the patient if needed. Identify the ONE most important MRP and write your SBAR recommendation.',
      'Anda pegawai farmasi wad. Cik Tan, 26 tahun, didiagnos TB paru-paru dan dimulakan rawatan TB barisan pertama semalam. Semak Dokumen dan bercakap dengan pesakit jika perlu. Kenal pasti SATU MRP paling penting dan tulis cadangan SBAR.',
      '你是病房药剂师。26岁的陈小姐确诊肺结核，昨天开始一线抗结核治疗。请查看资料，必要时与病人交谈。找出一个最重要的用药问题并写SBAR建议。'),
    opening: L('Hello… the doctor said I must take TB medicine for many months?', 'Hello… doktor kata saya kena makan ubat TB berbulan-bulan?', '你好……医生说结核药要吃好几个月？'),
    mood: 'worried',
    docs: [
      { title: L('Inpatient medication chart', 'Carta ubat pesakit dalam', '住院用药单'), kind: 'table', head: ['Medicine', 'Dose', 'Route', 'Frequency'],
        rows: [['Rifampicin / isoniazid / pyrazinamide / ethambutol fixed-dose combination', 'as per weight band (charted)', 'PO', 'OD'], ['Ethinylestradiol 30 mcg / levonorgestrel 150 mcg (combined oral contraceptive)', '1 tablet', 'PO', 'OD (home medicine)']] },
      { title: L('Results', 'Keputusan', '检验结果'), kind: 'labs', rows: [['Sputum AFB', 'positive', '', 'H'], ['ALT', '24 U/L', '< 35', ''], ['Creatinine', '62 µmol/L', '45–90', ''], ['Urine pregnancy test', 'negative', '', '']] }
    ],
    topics: [
      { id: 'greet', r: L('Hello.', 'Hello.', '你好。') },
      { id: 'identity', r: L('Tan Mei Ling, twenty-six.', 'Tan Mei Ling, 26 tahun.', '陈美玲，26岁。') },
      { id: 'consent', r: L('Okay.', 'Okey.', '好。') },
      { id: 'complaint', r: L('Cough for two months, lost weight. They found TB.', 'Batuk dua bulan, berat turun. Mereka jumpa TB.', '咳了两个月，瘦了。他们查出是结核。') },
      { id: 'current_meds', key: true, r: L('Only the birth control pill, every day for three years. And now the TB tablets.', 'Hanya pil perancang setiap hari tiga tahun. Dan sekarang ubat TB.', '只有避孕药，每天吃，三年了。现在加上结核药。') },
      { id: 'contraception', key: true, r: L('Yes… I take the pill because I have a boyfriend. I really don\'t want to get pregnant now, especially with TB.', 'Ya… saya makan pil sebab ada teman lelaki. Saya betul-betul tak mahu hamil sekarang, lagi-lagi dengan TB.', '是……我吃避孕药是因为有男朋友。现在真的不想怀孕，尤其得了结核。'), mood: 'worried' },
      { id: 'pregnancy', key: true, r: L('Not pregnant, they tested already.', 'Tak hamil, dah buat ujian.', '没有怀孕，已经验过了。') },
      { id: 'how_take', r: L('The pill every night before sleep. TB tablets in the morning on an empty stomach, the nurse said.', 'Pil setiap malam sebelum tidur. Ubat TB pagi waktu perut kosong, kata nurse.', '避孕药每晚睡前吃。护士说结核药早上空腹吃。') },
      { id: 'adherence', r: L('I never miss the pill.', 'Tak pernah tinggal pil.', '避孕药从来没漏过。') },
      { id: 'allergy', r: L('No allergy.', 'Tiada alahan.', '没有过敏。') },
      { id: 'otc', r: L('Sometimes vitamin C, that\'s all.', 'Kadang-kadang vitamin C saja.', '有时吃维他命C，就这样。') },
      { id: 'herbal', r: L('No herbs.', 'Tiada herba.', '没有草药。') },
      { id: 'ice', r: L('I\'m worried the TB medicine will affect my liver… and I\'m scared of side effects.', 'Saya risau ubat TB ganggu hati… dan takut kesan sampingan.', '我担心结核药伤肝……也怕副作用。'), mood: 'worried' },
      { id: 'closing', r: L('Thank you for explaining.', 'Terima kasih kerana menerangkan.', '谢谢你解释。') }
    ],
    answer: {
      drugs: ['Rifampicin / isoniazid / pyrazinamide / ethambutol', 'Combined oral contraceptive'],
      target: ['Combined oral contraceptive', 'Rifampicin / isoniazid / pyrazinamide / ethambutol'], targetEqual: true, category: ['interaction'], acceptCategory: ['effect'],
      points: [
        { id: 'interaction', pts: 2, label: L('Rifampicin (enzyme inducer) reduces the effectiveness of the combined pill', 'Rifampicin (pengaruh enzim) mengurangkan keberkesanan pil kombinasi', '利福平（酶诱导剂）降低复方避孕药效果'), p: [['\\b(rifampicin|rifampin|enzyme|induc\\w*|interact\\w*)\\b', 2], ['\\b(interaksi|aruhan)\\b', 2], ['(利福平|诱导|相互作用)', 2]] },
        { id: 'alt', pts: 3, label: L('Switch to a method not affected, e.g. copper or levonorgestrel IUD, or progestogen-only injection (DMPA)', 'Tukar kepada kaedah yang tidak terjejas, cth. IUD atau suntikan progestogen (DMPA)', '改用不受影响的方法，如宫内节育器或单孕激素注射（DMPA）'), p: [['\\b(iud|iucd|ius|intrauterine|coil|copper|dmpa|depo|medroxyprogesterone|inject\\w*)\\b', 3], ['\\b(suntikan|alat dalam rahim)\\b', 3], ['(宫内节育器|节育环|注射|长效)', 3]] },
        { id: 'barrier', pts: 1, label: L('Advise condoms (barrier method) in the meantime', 'Nasihat guna kondom sementara', '在此期间建议使用避孕套'), p: [['\\b(condoms?|barrier)\\b', 2], ['\\b(kondom)\\b', 2], ['(避孕套|安全套)', 2]] },
        { id: 'after', pts: 2, label: L('Effect persists up to 28 days after stopping rifampicin', 'Kesan berterusan hingga 28 hari selepas henti rifampicin', '停用利福平后影响可持续28天'), p: [['\\b(28|four weeks|4 weeks)\\b', 2], ['(28天|四周)', 2]] }
      ]
    },
    model: L('S: Ms Tan, 26, started a rifampicin-containing TB regimen yesterday and is on a combined oral contraceptive for contraception. B: Does not wish to become pregnant, and the pregnancy test is negative. A: Rifampicin is an enzyme inducer that reduces combined hormonal contraceptive effectiveness, so the pill is no longer reliable. R: Please arrange a method unaffected by enzyme inducers (copper or levonorgestrel intrauterine method, or progestogen-only injection DMPA) and advise condoms in the meantime. Contraceptive cover must continue for 28 days after rifampicin is stopped.',
      'S: Cik Tan, 26, dimulakan regimen TB mengandungi rifampicin semalam dan sedang mengambil pil kombinasi. B: Tidak mahu hamil, ujian kehamilan negatif. A: Rifampicin ialah pengaruh enzim yang mengurangkan keberkesanan kontraseptif hormon kombinasi, jadi pil tidak lagi boleh diharap. R: Sila atur kaedah yang tidak terjejas (IUD tembaga atau levonorgestrel, atau suntikan DMPA) dan nasihat kondom sementara. Perlindungan perlu diteruskan 28 hari selepas rifampicin dihentikan.',
      'S：26岁的陈小姐昨天开始含利福平的抗结核方案，同时服用复方口服避孕药。B：不希望怀孕，妊娠试验阴性。A：利福平为酶诱导剂，会降低复方激素避孕药的效果，避孕药已不可靠。R：请安排不受酶诱导剂影响的方法（铜或左炔诺孕酮宫内节育器，或单孕激素注射DMPA），期间建议使用避孕套；停用利福平后仍需持续避孕保护28天。'),
    explain: [
      { t: L('Enzyme-inducing medicines such as rifampicin increase the clearance of combined hormonal contraceptives and can cause contraceptive failure. A method unaffected by enzyme inducers is advised, such as an intrauterine method or the progestogen-only injection.', 'Ubat pengaruh enzim seperti rifampicin meningkatkan pembersihan kontraseptif hormon kombinasi dan boleh menyebabkan kegagalan. Kaedah yang tidak terjejas disyorkan, seperti kaedah intrauterus atau suntikan progestogen.', '利福平等酶诱导药物会加快复方激素避孕药的清除，可能导致避孕失败；建议使用不受影响的方法，如宫内节育或单孕激素注射。'), r: ['sps-contra', 'kent-tb'] },
      { t: L('The enzyme-inducing effect can last up to 28 days after rifampicin is stopped, so continue extra precautions for that period.', 'Kesan pengaruh enzim boleh berterusan hingga 28 hari selepas rifampicin dihentikan.', '停用利福平后，酶诱导作用可持续至28天，期间需继续额外防护。'), r: ['kent-tb', 'sps-contra'] }
    ],
    refs: ['sps-contra', 'kent-tb', 'pcne']
  });

  /* ---------- 5 ---------- */
  PS.cases.push({
    id: 's2-05', station: 2, difficulty: 3, uncommon: false,
    title: L('Pak Cik Zainal: heart failure and potassium', 'Pak Cik Zainal: kegagalan jantung dan kalium', 'Zainal伯伯：心衰与血钾'),
    condition: 'Heart failure with reduced ejection fraction, hyperkalaemia', ageGroup: 'elderly',
    setting: L('Cardiology ward, Hospital Seri Mutiara', 'Wad kardiologi, Hospital Seri Mutiara', 'Seri Mutiara医院心脏科病房'),
    role: 'patient',
    person: { name: 'Encik Zainal bin Hassan', age: 70, sex: 'M', ethnicity: 'Malay', lang: 'ms',
      accent: L('Kelantanese-flavoured Malay, gentle, a little breathless.', 'Loghat Kelantan, lembut, sedikit semput.', '吉兰丹口音马来语，温和，有点喘。'),
      look: { sex: 'M', age: 70, skin: 'tan', hair: 'short', hairColor: 'white', songkok: true, beard: true, shirt: '#e9e2d0' },
      persona: L('Retired fisherman from Kota Bharu, now living with his son. Feels weak today.', 'Pesara nelayan dari Kota Bharu, tinggal dengan anak. Rasa lemah hari ini.', '来自哥打巴鲁的退休渔夫，现与儿子同住，今天觉得无力。') },
    brief: L('You are the ward pharmacist. Encik Zainal, 70, with heart failure (reduced ejection fraction), was admitted for fluid overload. Review Documents and talk to the patient if needed. Identify the ONE most important MRP and write your SBAR recommendation.',
      'Anda pegawai farmasi wad. Encik Zainal, 70 tahun, kegagalan jantung (fraksi ejeksi rendah), dimasukkan kerana lebihan cecair. Semak Dokumen dan bercakap dengan pesakit jika perlu. Kenal pasti SATU MRP paling penting dan tulis cadangan SBAR.',
      '你是病房药剂师。70岁的Zainal先生有射血分数降低型心衰，因液体过多入院。请查看资料，必要时与病人交谈。找出一个最重要的用药问题并写SBAR建议。'),
    opening: L('Assalamualaikum… today I feel weak, no energy.', 'Assalamualaikum… hari ni rasa lemah, tak bermaya.', 'Assalamualaikum……今天觉得很无力。'),
    mood: 'worried',
    docs: [
      { title: L('Inpatient medication chart', 'Carta ubat pesakit dalam', '住院用药单'), kind: 'table', head: ['Medicine', 'Dose', 'Route', 'Frequency'],
        rows: [['Perindopril', '8 mg', 'PO', 'OD'], ['Spironolactone', '25 mg', 'PO', 'OD'], ['Furosemide', '40 mg', 'IV', 'BD'], ['Bisoprolol', '5 mg', 'PO', 'OD']] },
      { title: L('Results', 'Keputusan', '检验结果'), kind: 'labs', rows: [['Potassium (admission)', '5.3 mmol/L', '3.5–5.0', 'H'], ['Potassium (today)', '6.1 mmol/L', '3.5–5.0', 'H'], ['Creatinine', '160 µmol/L (baseline 120)', '60–110', 'H'], ['eGFR', '38 mL/min/1.73 m²', '> 90', 'L'], ['Sodium', '136 mmol/L', '135–145', '']] }
    ],
    topics: [
      { id: 'greet', r: L('Waalaikumsalam.', 'Waalaikumsalam.', 'Waalaikumsalam。') },
      { id: 'identity', r: L('Zainal bin Hassan, seventy.', 'Zainal bin Hassan, 70 tahun.', 'Zainal bin Hassan，70岁。') },
      { id: 'consent', r: L('Boleh, nak.', 'Boleh, nak.', '可以，孩子。') },
      { id: 'complaint', r: L('Legs swollen and breathless at night, so my son brought me here.', 'Kaki bengkak dan semput waktu malam, anak bawa ke sini.', '脚肿，晚上喘，儿子带我来的。') },
      { id: 'symptoms', key: true, r: L('Today weak, and sometimes my heart feels like it skips.', 'Hari ni lemah, kadang-kadang jantung rasa macam berdebar tak tentu.', '今天无力，有时心跳像漏了一拍。'), mood: 'worried' },
      { id: 'current_meds', key: true, r: L('Heart medicines, water pill, all from the heart clinic. Same as at home.', 'Ubat jantung, ubat air, semua dari klinik jantung. Sama macam di rumah.', '心脏药、利尿药，都是心脏门诊开的，跟家里一样。') },
      { id: 'otc', key: true, r: L('No other medicines. No supplements.', 'Tiada ubat lain. Tiada suplemen.', '没有其他药，没有保健品。') },
      { id: 'herbal', r: L('No herbs.', 'Tiada herba.', '没有草药。') },
      { id: 'adherence', r: L('My son prepares them, I take every day.', 'Anak saya susun, saya makan setiap hari.', '儿子帮我准备，我每天都吃。') },
      { id: 'labs', key: true, r: L('The doctor said something about my potassium being high.', 'Doktor ada sebut kalium saya tinggi.', '医生说我的钾高了。') },
      { id: 'renal', r: L('They said the kidney is a bit weaker than before.', 'Mereka kata buah pinggang lemah sikit dari dulu.', '他们说肾比以前差一点。') },
      { id: 'urine', r: L('Urine a lot since the injection.', 'Banyak kencing sejak suntikan.', '打针以后尿很多。') },
      { id: 'allergy', r: L('No allergy.', 'Tiada alahan.', '没有过敏。') },
      { id: 'closing', r: L('Terima kasih, nak.', 'Terima kasih, nak.', '谢谢你，孩子。') }
    ],
    answer: {
      drugs: ['Perindopril', 'Spironolactone', 'Furosemide', 'Bisoprolol'],
      target: ['Spironolactone', 'Perindopril'], category: ['adr'], acceptCategory: ['interaction', 'monitoring', 'dosehigh'],
      points: [
        { id: 'stop', pts: 3, label: L('Withhold spironolactone (potassium above 6.0 mmol/L)', 'Tahan spironolactone (kalium melebihi 6.0)', '暂停螺内酯（血钾高于6.0）'), p: STD('stop', [['\\b(spironolactone|mra|aldactone)\\b', 1]]) },
        { id: 'k', pts: 2, label: L('States hyperkalaemia, K 6.1 (with worsening renal function)', 'Nyatakan hiperkalemia, K 6.1', '指出高钾血症K 6.1（及肾功能恶化）'), p: [['\\b(hyperkal\\w*|potassium|k\\+?|6\\.1)\\b', 2], ['\\b(kalium|hiperkalemia)\\b', 2], ['(高钾|血钾)', 2]] },
        { id: 'acei', pts: 1, label: L('Review the ACE inhibitor (perindopril), which also raises potassium', 'Semak perencat ACE (perindopril)', '评估ACEI（培哚普利）'), p: [['\\b(perindopril|ace ?i|ace inhibitor)\\b', 2], ['(培哚普利|ACEI)', 2]] },
        { id: 'monitor', pts: 2, label: L('Repeat potassium and renal function; manage hyperkalaemia per protocol', 'Ulang ujian kalium dan fungsi buah pinggang', '复查血钾及肾功能，按方案处理高钾'), p: STD('monitor') }
      ]
    },
    model: L('S: Encik Zainal, HFrEF, potassium 6.1 mmol/L today (5.3 on admission), creatinine up from 120 to 160, and he reports weakness and palpitations. B: On spironolactone 25 mg OD with perindopril 8 mg OD. A: Hyperkalaemia related to the MRA plus ACE inhibitor with worsening renal function. When K is above 6.0 mmol/L the MRA should be stopped. R: Please withhold spironolactone, review perindopril, manage the hyperkalaemia per the hospital protocol, and repeat potassium and renal function closely. Consider restarting at a lower dose only once potassium is safe.',
      'S: Encik Zainal, HFrEF, kalium 6.1 hari ini (5.3 semasa masuk), kreatinin naik 120 → 160, rasa lemah dan berdebar. B: Spironolactone 25 mg OD bersama perindopril 8 mg OD. A: Hiperkalemia berkaitan MRA + perencat ACE dengan fungsi buah pinggang merosot; apabila K melebihi 6.0 MRA patut dihentikan. R: Sila tahan spironolactone, semak perindopril, urus hiperkalemia mengikut protokol, ulang kalium dan fungsi buah pinggang.',
      'S：Zainal先生，HFrEF，今日血钾6.1（入院5.3），肌酐由120升至160，自诉无力、心悸。B：螺内酯25 mg OD合用培哚普利8 mg OD。A：MRA合并ACEI及肾功能恶化导致高钾血症；血钾高于6.0时应停用MRA。R：请暂停螺内酯，评估培哚普利，按医院方案处理高钾，密切复查血钾和肾功能；血钾安全后再考虑低剂量重启。'),
    explain: [
      { t: L('For mineralocorticoid receptor antagonists such as spironolactone in heart failure, guidance advises reducing the dose (e.g. halving it) if potassium rises above 5.5 mmol/L and stopping it if potassium reaches about 6.0 mmol/L or more, with close monitoring of potassium and renal function. Exact cut-offs differ slightly between guidelines.', 'Bagi antagonis reseptor mineralokortikoid seperti spironolactone dalam kegagalan jantung, panduan menasihatkan dos dikurangkan (cth. separuh) jika kalium melebihi 5.5 mmol/L dan dihentikan jika kalium sekitar 6.0 mmol/L atau lebih, dengan pemantauan rapi. Ambang tepat berbeza sedikit antara garis panduan.', '心衰中使用螺内酯等MRA时，指南建议血钾高于5.5 mmol/L时减量（如减半），约6.0 mmol/L或以上时停用，并密切监测血钾和肾功能。各指南的具体界值略有不同。'), r: ['sps-spiro', 'sign-147', 'psa-hfref'] }
    ],
    refs: ['sps-spiro', 'sign-147', 'psa-hfref', 'pcne']
  });
})();
