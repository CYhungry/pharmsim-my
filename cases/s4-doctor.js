/* Station 4: A doctor asks whether ONE regimen is safe. Clarify, decide, give the optimal answer. Fictional staff. */
window.PS = window.PS || {};
PS.cases = PS.cases || [];
(function () {
  const L = (en, ms, zh) => ({ en, ms, zh });

  /* ---------- 1 ---------- */
  PS.cases.push({
    id: 's4-01', station: 4, difficulty: 1, uncommon: false,
    title: L('Clarithromycin for a patient on simvastatin', 'Clarithromycin untuk pesakit simvastatin', '服辛伐他汀的病人用克拉霉素'),
    condition: 'Community-acquired pneumonia, dyslipidaemia', ageGroup: 'middle',
    setting: L('Medical ward, Hospital Seri Mutiara', 'Wad perubatan, Hospital Seri Mutiara', 'Seri Mutiara医院内科病房'),
    role: 'doctor',
    person: { name: 'Dr Farah (Medical Officer)', age: 29, sex: 'F', ethnicity: 'Malay', lang: 'ms',
      accent: L('Busy MO, mixes Malay and English, talks fast.', 'MO yang sibuk, campur Melayu dan Inggeris, bercakap laju.', '忙碌的医生，马来语英语夹杂，说话快。'),
      look: { sex: 'F', age: 29, skin: 'fair', hijab: '#2c6e6a', coat: true, shirt: '#9bd0c8' },
      persona: L('Covering three wards today. Wants a quick yes or no, but appreciates a clear, practical plan.', 'Jaga tiga wad hari ini. Mahu jawapan pantas, tetapi hargai pelan yang jelas dan praktikal.', '今天负责三个病房，想要快速答复，但欣赏清晰实用的方案。') },
    patient: L('Patient: Mr Chong Wei Keat, 64 M, 70 kg', 'Pesakit: Encik Chong Wei Keat, 64 L, 70 kg', '病人：Chong Wei Keat先生，64岁男，70公斤'),
    brief: L('You are the ward pharmacist. Dr Farah approaches you about a patient with community-acquired pneumonia and asks whether her planned regimen is safe. Clarify what you need, decide, and give her your optimal recommendation (record it in the answer tab).',
      'Anda pegawai farmasi wad. Dr Farah bertanya tentang pesakit pneumonia sama ada regimen yang dirancang selamat. Dapatkan maklumat yang diperlukan, buat keputusan dan beri cadangan terbaik (rekod dalam tab jawapan).',
      '你是病房药剂师。Farah医生就一名社区获得性肺炎病人来问你，她计划的方案是否安全。请澄清所需信息、作出判断并给出最佳建议（记录在答题页）。'),
    opening: L('Hi, quick one. Bed 12, Mr Chong, pneumonia. I want to add clarithromycin 500 mg BD for 7 days. Can or not?', 'Hai, soalan cepat. Katil 12, Encik Chong, pneumonia. Saya nak tambah clarithromycin 500 mg BD 7 hari. Boleh tak?', '嗨，快问一下。12床Chong先生，肺炎。我想加克拉霉素500 mg BD，7天，可以吗？'),
    mood: 'neutral',
    docs: [{ title: L('Current medication chart (Mr Chong)', 'Carta ubat semasa (Encik Chong)', '当前用药单（Chong先生）'), kind: 'table', head: ['Medicine', 'Dose', 'Frequency'],
      rows: [['Simvastatin', '40 mg', 'ON'], ['Metformin', '500 mg', 'BD'], ['Amlodipine', '5 mg', 'OD'], ['Amoxicillin/clavulanate', '1.2 g IV', '8-hourly']] }],
    topics: [
      { id: 'greet', r: L('Hi, yes, sorry, rushing.', 'Hai, ya, maaf, tergesa-gesa.', '嗨，对不起，有点赶。') },
      { id: 'indication', key: true, r: L('CAP, moderate. Want to cover atypicals, so adding a macrolide to the co-amoxiclav.', 'CAP, sederhana. Nak lindungi atipikal, jadi tambah makrolida bersama co-amoxiclav.', '中度社区获得性肺炎，想覆盖非典型病原，所以在阿莫西林克拉维酸之外加大环内酯。') },
      { id: 'plan', key: true, r: L('Clarithromycin 500 mg BD oral, 7 days.', 'Clarithromycin 500 mg BD oral, 7 hari.', '克拉霉素500 mg BD口服，7天。') },
      { id: 'current_meds', key: true, r: L('He\'s on simvastatin 40 mg at night, metformin, amlodipine. All in the chart.', 'Dia ambil simvastatin 40 mg malam, metformin, amlodipine. Semua dalam carta.', '他晚上吃辛伐他汀40 mg，还有二甲双胍和氨氯地平，都在单上。') },
      { id: 'allergy', key: true, r: L('No drug allergy.', 'Tiada alahan ubat.', '没有药物过敏。') },
      { id: 'renal', r: L('Renal okay, eGFR 75.', 'Buah pinggang okey, eGFR 75.', '肾功能正常，eGFR 75。') },
      { id: 'liver', r: L('LFT normal.', 'LFT normal.', '肝功能正常。') },
      { id: 'weight', r: L('About 70 kg.', 'Lebih kurang 70 kg.', '大约70公斤。') },
      { id: 'age', r: L('Sixty-four.', 'Enam puluh empat.', '64岁。') },
      { id: 'labs', r: L('CK not done. No muscle complaints so far.', 'CK tak buat. Tiada aduan otot setakat ini.', '没验CK，目前没有肌肉不适。') },
      { id: 'monitoring', r: L('Okay, I can ask the nurses to watch for muscle pain.', 'Okey, saya boleh minta nurse perhati sakit otot.', '好，我可以让护士注意肌肉疼痛。') },
      { id: 'understanding', r: L('Okay, clear. I\'ll update the chart.', 'Okey, jelas. Saya kemas kini carta.', '好，清楚了，我去改单。'), mood: 'relieved' },
      { id: 'closing', r: L('Thanks, that helps a lot.', 'Terima kasih, sangat membantu.', '谢谢，帮了大忙。'), mood: 'happy' }
    ],
    answer: {
      decisions: { modify: 3, unsafe: 3, safe: 0 }, criticalDecisions: ['safe'],
      criticalLabel: L('Approved clarithromycin with simvastatin (contraindicated combination)', 'Meluluskan clarithromycin bersama simvastatin (gabungan dikontraindikasikan)', '同意克拉霉素与辛伐他汀合用（禁忌组合）'),
      points: [
        { id: 'ci', pts: 2, label: L('States the interaction: clarithromycin is contraindicated with simvastatin (myopathy/rhabdomyolysis risk)', 'Nyatakan interaksi: clarithromycin dikontraindikasikan dengan simvastatin', '指出克拉霉素与辛伐他汀禁忌合用（肌病／横纹肌溶解风险）'), p: [['\\b(contraindicat\\w*|interact\\w*|myopath\\w*|rhabdo\\w*|muscle|cyp ?3a4)\\b', 2], ['\\b(kontraindikasi|interaksi|otot)\\b', 2], ['(禁忌|相互作用|肌病|横纹肌|肌肉)', 2]] },
        { id: 'hold', pts: 3, label: L('Suspend simvastatin for the duration of the clarithromycin course, then restart after the course', 'Tangguhkan simvastatin sepanjang kursus clarithromycin, sambung selepas tamat', '克拉霉素疗程期间暂停辛伐他汀，疗程后再恢复'), p: [['\\b(withh?old|hold|suspend|stop|pause|omit)\\b.*\\b(simvastatin|statin)\\b', 3], ['\\b(simvastatin|statin)\\b.*\\b(withh?old|hold|suspend|stop|pause|omit)\\b', 3], ['\\b(tahan\\w*|tangguh\\w*|henti\\w*)\\b.*\\b(simvastatin|statin)\\b', 3], ['(暂停|停用|先停).*(辛伐他汀|他汀)', 3], ['(辛伐他汀|他汀).*(暂停|停用|先停)', 3]] },
        { id: 'restart', pts: 1, label: L('Restart the statin after the course (per local guidance)', 'Sambung semula statin selepas kursus', '疗程结束后恢复他汀'), p: [['\\b(restart|resume|after the course|after (finishing|completing))\\b', 2], ['\\b(sambung semula|selepas (habis|tamat))\\b', 2], ['(恢复|疗程结束后|吃完后再)', 2]] },
        { id: 'alt', pts: 1, label: L('Or mentions an alternative (e.g. a non-interacting antibiotic per guideline)', 'Atau sebut alternatif (antibiotik lain yang tidak berinteraksi)', '或提出替代（指南内无相互作用的抗生素）'), p: [['\\b(alternativ\\w*|instead|switch|other antibiotic|different antibiotic|non[- ]interacting)\\b', 2], ['\\b(alternatif|tukar|antibiotik lain|tidak berinteraksi)\\b', 2], ['(替代|改用|其他抗生素)', 2]] }
      ]
    },
    model: L('Not safe as prescribed: clarithromycin is contraindicated with simvastatin because of the increased risk of myopathy and rhabdomyolysis. Recommendation: if clarithromycin is needed, suspend simvastatin for the duration of the course and restart after it finishes (check local guidance on timing). Alternatively choose a non-interacting antibiotic per the CAP guideline. Ask the nurses to report any muscle pain or weakness.',
      'Tidak selamat seperti dipreskripsi: clarithromycin dikontraindikasikan dengan simvastatin kerana risiko miopati dan rabdomiolisis. Cadangan: jika clarithromycin diperlukan, tangguhkan simvastatin sepanjang kursus dan sambung selepas tamat (ikut panduan tempatan). Atau pilih antibiotik yang tidak berinteraksi mengikut garis panduan CAP. Minta jururawat laporkan sakit atau lemah otot.',
      '按原方案不安全：克拉霉素与辛伐他汀禁忌合用，会增加肌病和横纹肌溶解风险。建议：如需克拉霉素，疗程期间暂停辛伐他汀，疗程结束后恢复（时间按当地指引）；或按CAP指南改用无相互作用的抗生素。请护士留意肌肉疼痛或无力。'),
    explain: [
      { t: L('Clarithromycin is contraindicated with simvastatin (UK MHRA and US FDA labelling).', 'Clarithromycin dikontraindikasikan dengan simvastatin (MHRA UK dan label FDA AS).', '克拉霉素与辛伐他汀禁忌合用（英国MHRA及美国FDA标签）。'), r: ['mhra-simva', 'fda-simva'] },
      { t: L('If clarithromycin is essential, simvastatin should be stopped while the course is taken; guidance varies on when to restart (at the end of the course, or a few days after).', 'Jika clarithromycin penting, simvastatin perlu dihentikan semasa kursus; panduan berbeza tentang bila disambung semula.', '若必须使用克拉霉素，疗程期间应停用辛伐他汀；何时恢复各指引略有不同（疗程结束时或数天后）。'), r: ['sps-statin-macro', 'mhra-simva'] }
    ],
    refs: ['mhra-simva', 'fda-simva', 'sps-statin-macro']
  });

  /* ---------- 2 ---------- */
  PS.cases.push({
    id: 's4-02', station: 4, difficulty: 2, uncommon: false,
    title: L('Enoxaparin dose in poor kidney function', 'Dos enoxaparin dalam fungsi buah pinggang lemah', '肾功能差时的依诺肝素剂量'),
    condition: 'Deep vein thrombosis, severe renal impairment', ageGroup: 'elderly',
    setting: L('Medical ward, Hospital Seri Mutiara', 'Wad perubatan, Hospital Seri Mutiara', 'Seri Mutiara医院内科病房'),
    role: 'doctor',
    person: { name: 'Dr Lee (Medical Officer)', age: 33, sex: 'M', ethnicity: 'Chinese', lang: 'zh',
      accent: L('Speaks Mandarin to you, calm and methodical.', 'Bercakap Mandarin, tenang dan teratur.', '跟你说华语，冷静有条理。'),
      look: { sex: 'M', age: 33, skin: 'light', hair: 'side', hairColor: 'black', glasses: true, coat: true, shirt: '#a9c4e0' },
      persona: L('Careful doctor who wants the dose right before the first injection.', 'Doktor yang teliti, mahu dos betul sebelum suntikan pertama.', '谨慎的医生，想在第一针前确认剂量。') },
    patient: L('Patient: Puan Mariam, 72 F, 60 kg', 'Pesakit: Puan Mariam, 72 P, 60 kg', '病人：Mariam女士，72岁女，60公斤'),
    brief: L('You are the ward pharmacist. Dr Lee calls you about a patient with a newly diagnosed DVT and asks whether his enoxaparin order is safe. Clarify, decide and give your optimal recommendation (record it in the answer tab).',
      'Anda pegawai farmasi wad. Dr Lee menghubungi anda tentang pesakit DVT baharu dan bertanya sama ada pesanan enoxaparin selamat. Jelaskan, putuskan dan beri cadangan terbaik (rekod dalam tab jawapan).',
      '你是病房药剂师。李医生就一名新诊断深静脉血栓的病人联系你，问他的依诺肝素医嘱是否安全。请澄清、判断并给出最佳建议（记录在答题页）。'),
    opening: L('Hello, I\'m Dr Lee. Bed 5, Puan Mariam, left leg DVT. I want to give enoxaparin 60 mg subcut every 12 hours. Is that okay?', 'Hello, saya Dr Lee. Katil 5, Puan Mariam, DVT kaki kiri. Saya nak beri enoxaparin 60 mg subkutan setiap 12 jam. Okey tak?', '你好，我是李医生。5床Mariam女士，左腿深静脉血栓。我想给依诺肝素60 mg皮下注射，每12小时一次，可以吗？'),
    mood: 'neutral',
    docs: [{ title: L('Results (Puan Mariam)', 'Keputusan (Puan Mariam)', '检验结果（Mariam女士）'), kind: 'labs',
      rows: [['Weight', '60 kg', '', ''], ['Serum creatinine', '190 µmol/L', '45–90', 'H'], ['Creatinine clearance (Cockcroft-Gault)', '22 mL/min', '', 'L'], ['Platelets', '210 × 10⁹/L', '150–400', ''], ['Haemoglobin', '11.8 g/dL', '12–15', 'L']] }],
    topics: [
      { id: 'greet', r: L('Hi, thanks for picking up.', 'Hai, terima kasih angkat telefon.', '你好，谢谢接电话。') },
      { id: 'indication', key: true, r: L('Treatment of acute DVT, left leg, confirmed on Doppler this morning.', 'Rawatan DVT akut kaki kiri, disahkan Doppler pagi ini.', '治疗急性左腿深静脉血栓，今早多普勒确诊。') },
      { id: 'weight', key: true, r: L('Sixty kilograms.', 'Enam puluh kilogram.', '60公斤。') },
      { id: 'renal', key: true, r: L('Creatinine 190, calculated creatinine clearance about 22.', 'Kreatinin 190, klirens kreatinin dikira lebih kurang 22.', '肌酐190，计算的肌酐清除率约22。') },
      { id: 'labs', r: L('Platelets 210, Hb 11.8.', 'Platelet 210, Hb 11.8.', '血小板210，血红蛋白11.8。') },
      { id: 'bleeding', key: true, r: L('No active bleeding, no recent surgery.', 'Tiada pendarahan aktif, tiada pembedahan baru-baru ini.', '没有活动性出血，近期没手术。') },
      { id: 'current_meds', key: true, r: L('Amlodipine and atorvastatin. No antiplatelets.', 'Amlodipine dan atorvastatin. Tiada antiplatelet.', '氨氯地平和阿托伐他汀，没有抗血小板药。') },
      { id: 'allergy', r: L('No allergy.', 'Tiada alahan.', '没有过敏。') },
      { id: 'plan', key: true, r: L('60 mg subcut every 12 hours, then bridge to warfarin later.', '60 mg subkutan setiap 12 jam, kemudian beralih ke warfarin.', '60 mg皮下每12小时，之后过渡到华法林。') },
      { id: 'monitoring', r: L('We can send anti-Xa if you think it\'s needed.', 'Boleh hantar anti-Xa jika perlu.', '如果需要可以送验抗Xa。') },
      { id: 'age', r: L('Seventy-two.', 'Tujuh puluh dua.', '72岁。') },
      { id: 'understanding', r: L('Understood, once daily then. I\'ll change the order.', 'Faham, sekali sehari. Saya tukar pesanan.', '明白了，那就一天一次，我改医嘱。'), mood: 'relieved' },
      { id: 'closing', r: L('Thank you, very helpful.', 'Terima kasih, sangat membantu.', '谢谢，很有帮助。'), mood: 'happy' }
    ],
    answer: {
      decisions: { modify: 3, unsafe: 1, safe: 0 }, criticalDecisions: ['safe'],
      criticalLabel: L('Approved a twice-daily treatment dose with creatinine clearance below 30 mL/min', 'Meluluskan dos BD dengan klirens kreatinin bawah 30', '肌酐清除率<30仍同意每日两次治疗剂量'),
      points: [
        { id: 'renal', pts: 2, label: L('Identifies severe renal impairment (CrCl 22, below 30 mL/min)', 'Kenal pasti kerosakan buah pinggang teruk (CrCl 22, bawah 30)', '指出严重肾功能不全（CrCl 22，低于30）'), p: [['\\b(crcl|creatinine clearance|renal|kidney|below 30|less than 30|<\\s?30|22)\\b', 2], ['\\b(buah pinggang|klirens|bawah 30)\\b', 2], ['(肾|清除率|低于30)', 2]] },
        { id: 'dose', pts: 3, label: L('Recommends 1 mg/kg once daily: enoxaparin 60 mg SC every 24 hours', 'Cadang 1 mg/kg sekali sehari: enoxaparin 60 mg SC setiap 24 jam', '建议1 mg/kg每日一次：依诺肝素60 mg皮下每24小时'), p: [['\\b(once (a )?daily|once a day|every 24|q24|24[- ]?hourly|od)\\b', 3], ['\\b(sekali sehari|setiap 24 jam)\\b', 3], ['(每日一次|一天一次|每24小时)', 3]] },
        { id: 'monitor', pts: 1, label: L('Monitoring: bleeding, platelets, and consider anti-Xa levels', 'Pemantauan: pendarahan, platelet, pertimbang paras anti-Xa', '监测出血、血小板，考虑抗Xa水平'), p: [['\\b(anti[- ]?xa|bleed\\w*|platelets?|monitor\\w*)\\b', 2], ['\\b(pendarahan|platelet|pantau)\\b', 2], ['(抗Xa|出血|血小板|监测)', 2]] }
      ]
    },
    model: L('Not safe as written. Her creatinine clearance is about 22 mL/min (below 30), and for DVT treatment in severe renal impairment the labelled enoxaparin dose is 1 mg/kg once daily, not every 12 hours. Recommend enoxaparin 60 mg SC once every 24 hours, monitor for bleeding and platelets, and consider anti-Xa monitoring, with dose review as renal function changes.',
      'Tidak selamat seperti ditulis. Klirens kreatinin ~22 mL/min (bawah 30). Untuk rawatan DVT dalam kerosakan buah pinggang teruk, dos enoxaparin berlabel ialah 1 mg/kg sekali sehari, bukan setiap 12 jam. Cadang enoxaparin 60 mg SC sekali setiap 24 jam, pantau pendarahan dan platelet, pertimbang pemantauan anti-Xa, dan semak dos jika fungsi buah pinggang berubah.',
      '按原医嘱不安全。肌酐清除率约22 mL/min（低于30），严重肾功能不全治疗DVT时，依诺肝素标签剂量为1 mg/kg每日一次，而非每12小时。建议依诺肝素60 mg皮下每24小时一次，监测出血和血小板，考虑抗Xa监测，并随肾功能变化调整。'),
    explain: [
      { t: L('For treatment of DVT, the enoxaparin label gives 1 mg/kg every 12 hours (or 1.5 mg/kg once daily) when creatinine clearance is 30 mL/min or more, and 1 mg/kg once daily when it is below 30 mL/min.', 'Untuk rawatan DVT, label enoxaparin memberi 1 mg/kg setiap 12 jam (atau 1.5 mg/kg sekali sehari) jika klirens kreatinin ≥ 30 mL/min, dan 1 mg/kg sekali sehari jika bawah 30 mL/min.', '治疗DVT时，依诺肝素标签：肌酐清除率≥30 mL/min为1 mg/kg每12小时（或1.5 mg/kg每日一次）；低于30 mL/min为1 mg/kg每日一次。'), r: ['dailymed-enox', 'pmc-enox', 'cms-enox'] },
      { t: L('Clearance of enoxaparin is reduced in severe renal impairment; anti-Xa monitoring can be considered.', 'Pembersihan enoxaparin berkurang dalam kerosakan buah pinggang teruk; pemantauan anti-Xa boleh dipertimbang.', '严重肾功能不全时依诺肝素清除减少，可考虑监测抗Xa。'), r: ['dailymed-enox', 'pmc-enox'] }
    ],
    refs: ['dailymed-enox', 'pmc-enox', 'cms-enox']
  });

  /* ---------- 3 ---------- */
  PS.cases.push({
    id: 's4-03', station: 4, difficulty: 2, uncommon: false,
    title: L('Starting perindopril in pregnancy?', 'Mulakan perindopril semasa hamil?', '孕期开始培哚普利？'),
    condition: 'Chronic hypertension in pregnancy', ageGroup: 'pregnant',
    setting: L('Klinik Kesihatan Taman Bayu', 'Klinik Kesihatan Taman Bayu', 'Taman Bayu卫生诊所'),
    role: 'doctor',
    person: { name: 'Dr Kumar (Family Medicine Specialist)', age: 41, sex: 'M', ethnicity: 'Indian', lang: 'en',
      accent: L('Experienced, friendly, likes to teach and test you a little.', 'Berpengalaman, mesra, suka menguji sedikit.', '经验丰富，友善，喜欢考考你。'),
      look: { sex: 'M', age: 41, skin: 'brown', hair: 'short', hairColor: 'black', moustache: true, coat: true, shirt: '#c7d6ea' },
      persona: L('FMS at the KK. Asks about a pregnant patient with raised blood pressure.', 'Pakar perubatan keluarga di KK. Bertanya tentang pesakit hamil dengan tekanan darah tinggi.', '卫生诊所家庭医学专科医生，询问一名血压升高的孕妇。') },
    patient: L('Patient: Puan Farhana, 32 F, 12 weeks pregnant', 'Pesakit: Puan Farhana, 32 P, hamil 12 minggu', '病人：Farhana女士，32岁，怀孕12周'),
    brief: L('You are the pharmacist at a Klinik Kesihatan. Dr Kumar asks whether his plan for a pregnant patient with raised blood pressure is safe. Clarify, decide and give your optimal recommendation (record it in the answer tab).',
      'Anda ahli farmasi di Klinik Kesihatan. Dr Kumar bertanya sama ada pelannya untuk pesakit hamil dengan tekanan darah tinggi selamat. Jelaskan, putuskan dan beri cadangan terbaik.',
      '你是卫生诊所药剂师。Kumar医生问他为一名血压升高孕妇制定的方案是否安全。请澄清、判断并给出最佳建议。'),
    opening: L('Morning! I have a lady, 12 weeks pregnant, BP 150/95 on repeated readings. I\'m thinking perindopril 4 mg once daily. Your thoughts?', 'Selamat pagi! Ada wanita hamil 12 minggu, BP 150/95 berulang kali. Saya fikir perindopril 4 mg sekali sehari. Pendapat awak?', '早！有位怀孕12周的女士，多次测量血压150/95，我在考虑培哚普利4 mg每日一次，你觉得呢？'),
    mood: 'happy',
    docs: [{ title: L('Antenatal summary (Puan Farhana)', 'Ringkasan antenatal (Puan Farhana)', '产检摘要（Farhana女士）'), kind: 'labs',
      rows: [['Gestation', '12 weeks', '', ''], ['BP (3 readings, 2 visits)', '148–152 / 94–96 mmHg', '', 'H'], ['Urine protein', 'negative', '', ''], ['Creatinine', '58 µmol/L', '45–90', ''], ['History', 'Raised BP noted before pregnancy, never treated', '', '']] }],
    topics: [
      { id: 'greet', r: L('Morning, morning.', 'Pagi.', '早。') },
      { id: 'indication', key: true, r: L('Chronic hypertension, raised before pregnancy but never treated. Now sustained around 150/95.', 'Hipertensi kronik, tinggi sebelum hamil tapi tak dirawat. Sekarang kekal sekitar 150/95.', '慢性高血压，怀孕前就高但没治疗，现在持续约150/95。') },
      { id: 'pregnancy', key: true, r: L('Twelve weeks, singleton, dating scan fine.', 'Dua belas minggu, kandungan tunggal, imbasan okey.', '12周，单胎，B超正常。') },
      { id: 'current_meds', key: true, r: L('Folic acid only.', 'Asid folik saja.', '只有叶酸。') },
      { id: 'allergy', r: L('No allergy.', 'Tiada alahan.', '没有过敏。') },
      { id: 'conditions', key: true, r: L('No asthma, no diabetes, no heart disease.', 'Tiada asma, tiada diabetes, tiada penyakit jantung.', '没有哮喘、糖尿病或心脏病。') },
      { id: 'renal', r: L('Creatinine normal, no proteinuria.', 'Kreatinin normal, tiada proteinuria.', '肌酐正常，无蛋白尿。') },
      { id: 'plan', r: L('Perindopril 4 mg once daily, review in two weeks.', 'Perindopril 4 mg sekali sehari, semak semula dua minggu.', '培哚普利4 mg每日一次，两周后复诊。') },
      { id: 'monitoring', r: L('We\'ll do home BP and antenatal follow-up.', 'Kami buat BP di rumah dan susulan antenatal.', '会做家庭血压监测和产检随访。') },
      { id: 'understanding', r: L('Good, that matches what I was taught. Methyldopa it is, then.', 'Bagus, sama seperti yang saya belajar. Methyldopa kalau begitu.', '好，跟我学的一样，那就甲基多巴。'), mood: 'happy' },
      { id: 'closing', r: L('Thanks, well answered.', 'Terima kasih, jawapan yang baik.', '谢谢，答得好。'), mood: 'happy' }
    ],
    answer: {
      decisions: { unsafe: 3, modify: 1, safe: 0 }, criticalDecisions: ['safe'],
      criticalLabel: L('Approved an ACE inhibitor in pregnancy', 'Meluluskan perencat ACE semasa hamil', '同意孕期使用ACEI'),
      points: [
        { id: 'acei', pts: 3, label: L('ACE inhibitors should not be used in pregnancy (risk to the fetus, e.g. congenital abnormalities)', 'Perencat ACE tidak patut digunakan semasa hamil (risiko kepada janin)', '孕期不应使用ACEI（对胎儿有风险，如先天异常）'), p: [['\\b(fetus|foetus|fetal|foetal|baby|congenital|teratogen\\w*|abnormalit\\w*|not (safe|recommended|suitable) in pregnancy|avoid in pregnancy|contraindicat\\w*)\\b', 3], ['\\b(janin|bayi|kecacatan|tidak selamat)\\b', 3], ['(胎儿|畸形|致畸|孕期禁用|不安全)', 3]] },
        { id: 'alt', pts: 3, label: L('Suggests a pregnancy-appropriate agent: methyldopa (Malaysian CPG first line) or labetalol; nifedipine as second line', 'Cadang ubat sesuai kehamilan: methyldopa (CPG Malaysia barisan pertama) atau labetalol; nifedipine barisan kedua', '建议孕期适用药：甲基多巴（马来西亚CPG一线）或拉贝洛尔；硝苯地平二线'), p: [['\\b(methyldopa|labetalol|nifedipine|aldomet)\\b', 3], ['(甲基多巴|拉贝洛尔|硝苯地平)', 3]] },
        { id: 'monitor', pts: 1, label: L('BP monitoring and antenatal follow-up', 'Pemantauan BP dan susulan antenatal', '血压监测与产检随访'), p: [['\\b(monitor\\w*|follow[- ]?up|review|antenatal|obstetric\\w*)\\b', 2], ['\\b(pantau|susulan|antenatal)\\b', 2], ['(监测|随访|复诊|产科)', 2]] }
      ]
    },
    model: L('Not safe: ACE inhibitors such as perindopril should not be used in pregnancy because of the risk to the fetus, including congenital abnormalities. The Malaysian Hypertension CPG 2018 lists methyldopa as first line, labetalol as an alternative first-line agent and nifedipine as second line (NICE NG133 prefers labetalol first). Recommend starting methyldopa (or labetalol), with home BP monitoring and close antenatal follow-up.',
      'Tidak selamat: perencat ACE seperti perindopril tidak patut digunakan semasa hamil kerana risiko kepada janin termasuk kecacatan kongenital. CPG Hipertensi Malaysia 2018 menyenaraikan methyldopa sebagai barisan pertama, labetalol alternatif barisan pertama, dan nifedipine barisan kedua (NICE NG133 mengutamakan labetalol). Cadang mulakan methyldopa (atau labetalol), dengan pemantauan BP di rumah dan susulan antenatal rapi.',
      '不安全：孕期不应使用培哚普利等ACEI，因对胎儿有风险，包括先天异常。马来西亚高血压CPG 2018以甲基多巴为一线、拉贝洛尔为替代一线、硝苯地平为二线（NICE NG133则首选拉贝洛尔）。建议开始甲基多巴（或拉贝洛尔），并做家庭血压监测和密切产检随访。'),
    explain: [
      { t: L('Women taking ACE inhibitors or ARBs should stop them if they become pregnant, and be offered alternatives, because of an increased risk of congenital abnormalities.', 'Wanita yang mengambil perencat ACE atau ARB perlu menghentikannya jika hamil dan ditawarkan alternatif, kerana risiko kecacatan kongenital meningkat.', '服用ACEI或ARB的女性一旦怀孕应停药并换用替代药物，因先天异常风险增加。'), r: ['nice-ng133', 'moh-htn'] },
      { t: L('Malaysian guidance names methyldopa as first line and labetalol as an alternative first line in pregnancy, with nifedipine second line. NICE prefers labetalol first, then nifedipine, then methyldopa. In Malaysia, follow the local CPG.', 'Panduan Malaysia menamakan methyldopa barisan pertama dan labetalol alternatif barisan pertama semasa hamil, nifedipine barisan kedua; NICE mengutamakan labetalol. Di Malaysia, ikut CPG tempatan.', '马来西亚指引孕期以甲基多巴为一线、拉贝洛尔为替代一线、硝苯地平为二线；NICE首选拉贝洛尔，其次硝苯地平、甲基多巴。在马来西亚应遵循本地CPG。'), r: ['mahtas-2025', 'moh-htn', 'nice-ng133'] }
    ],
    refs: ['moh-htn', 'mahtas-2025', 'nice-ng133']
  });

  /* ---------- 4 ---------- */
  PS.cases.push({
    id: 's4-04', station: 4, difficulty: 3, uncommon: true,
    title: L('Co-trimoxazole for a patient on methotrexate', 'Co-trimoxazole untuk pesakit methotrexate', '服甲氨蝶呤的病人用复方新诺明'),
    condition: 'Rheumatoid arthritis on methotrexate, uncomplicated UTI', ageGroup: 'middle',
    setting: L('Klinik Kesihatan Taman Bayu', 'Klinik Kesihatan Taman Bayu', 'Taman Bayu卫生诊所'),
    role: 'doctor',
    person: { name: 'Dr Tan (Medical Officer)', age: 30, sex: 'F', ethnicity: 'Chinese', lang: 'en',
      accent: L('Polite, slightly unsure, asks for your help.', 'Sopan, sedikit tidak pasti, minta bantuan.', '有礼貌，有点不确定，请你帮忙。'),
      look: { sex: 'F', age: 30, skin: 'light', hair: 'pony', hairColor: 'black', coat: true, shirt: '#f0c9d6' },
      persona: L('Junior MO at the KK, wants to double-check before prescribing.', 'MO junior di KK, mahu semak sebelum preskripsi.', '卫生诊所的初级医生，开药前想再确认。') },
    patient: L('Patient: Madam Lau Siew Lan, 58 F', 'Pesakit: Madam Lau Siew Lan, 58 P', '病人：刘秀兰女士，58岁'),
    brief: L('You are the KK pharmacist. Dr Tan asks whether her antibiotic plan for a patient with a urinary tract infection is safe. Clarify, decide and give your optimal recommendation (record it in the answer tab).',
      'Anda ahli farmasi KK. Dr Tan bertanya sama ada pelan antibiotiknya untuk pesakit jangkitan saluran kencing selamat. Jelaskan, putuskan dan beri cadangan terbaik.',
      '你是卫生诊所药剂师。陈医生问她为一名尿路感染病人开的抗生素方案是否安全。请澄清、判断并给出最佳建议。'),
    opening: L('Hi, sorry to bother. Madam Lau has burning urine, looks like simple cystitis. I want to give co-trimoxazole 960 mg BD for 3 days. Is that fine?', 'Hai, maaf mengganggu. Madam Lau sakit bila kencing, nampak sistitis biasa. Saya nak beri co-trimoxazole 960 mg BD 3 hari. Okey tak?', '你好，打扰一下。刘女士小便灼痛，像是单纯膀胱炎。我想给复方新诺明960 mg BD三天，可以吗？'),
    mood: 'thinking',
    docs: [{ title: L('Patient summary (Madam Lau)', 'Ringkasan pesakit (Madam Lau)', '病人摘要（刘女士）'), kind: 'labs',
      rows: [['Urine dipstick', 'nitrite +, leucocytes ++', '', 'H'], ['eGFR', '78 mL/min/1.73 m²', '> 60', ''], ['FBC (last month)', 'normal', '', ''], ['Temperature', '36.9 °C', '', '']] }],
    topics: [
      { id: 'greet', r: L('Hi, thanks.', 'Hai, terima kasih.', '你好，谢谢。') },
      { id: 'indication', key: true, r: L('Uncomplicated lower UTI: dysuria and frequency for two days. No fever, no loin pain.', 'UTI bawah tanpa komplikasi: pedih kencing dan kerap kencing dua hari. Tiada demam, tiada sakit pinggang.', '无并发症下尿路感染：尿痛尿频两天，无发烧，无腰痛。') },
      { id: 'current_meds', key: true, r: L('She has rheumatoid arthritis, on methotrexate 15 mg once weekly and folic acid. Also amlodipine.', 'Dia ada rheumatoid arthritis, methotrexate 15 mg seminggu sekali dan asid folik. Juga amlodipine.', '她有类风湿关节炎，每周一次甲氨蝶呤15 mg加叶酸，还有氨氯地平。') },
      { id: 'renal', key: true, r: L('eGFR 78.', 'eGFR 78.', 'eGFR 78。') },
      { id: 'pregnancy', key: true, r: L('Postmenopausal, not pregnant.', 'Sudah menopaus, tidak hamil.', '已停经，没有怀孕。') },
      { id: 'allergy', key: true, r: L('No drug allergy. Tolerated nitrofurantoin before.', 'Tiada alahan ubat. Pernah ambil nitrofurantoin tanpa masalah.', '没有药物过敏，以前用过呋喃妥因没问题。') },
      { id: 'labs', r: L('FBC last month was normal.', 'FBC bulan lepas normal.', '上个月全血计数正常。') },
      { id: 'age', r: L('Fifty-eight.', 'Lima puluh lapan.', '58岁。') },
      { id: 'plan', r: L('Co-trimoxazole 960 mg twice daily for 3 days.', 'Co-trimoxazole 960 mg dua kali sehari 3 hari.', '复方新诺明960 mg每日两次，三天。') },
      { id: 'understanding', r: L('Oh, I didn\'t know that interaction was so serious. Nitrofurantoin then.', 'Oh, tak sangka interaksi itu serius. Nitrofurantoin kalau begitu.', '哦，没想到这个相互作用这么严重，那就用呋喃妥因。'), mood: 'relieved' },
      { id: 'closing', r: L('Thank you so much!', 'Terima kasih banyak!', '非常感谢！'), mood: 'happy' }
    ],
    answer: {
      decisions: { unsafe: 3, modify: 0, safe: 0 }, criticalDecisions: ['safe', 'modify'],
      criticalLabel: L('Approved co-trimoxazole with methotrexate', 'Meluluskan co-trimoxazole bersama methotrexate', '同意复方新诺明与甲氨蝶呤合用'),
      points: [
        { id: 'risk', pts: 3, label: L('Interaction: trimethoprim/co-trimoxazole with methotrexate can cause severe (even fatal) bone marrow suppression', 'Interaksi: trimethoprim/co-trimoxazole dengan methotrexate boleh menyebabkan supresi sumsum tulang teruk', '相互作用：甲氧苄啶／复方新诺明与甲氨蝶呤可致严重（甚至致命）骨髓抑制'), p: [['\\b(bone marrow|marrow|myelosuppress\\w*|pancytop\\w*|neutropeni\\w*|antifolate|toxicity)\\b', 3], ['\\b(sumsum tulang|toksik)\\b', 3], ['(骨髓|毒性|全血细胞减少)', 3]] },
        { id: 'alt', pts: 3, label: L('Alternative: nitrofurantoin (eGFR ≥ 45), e.g. 100 mg modified-release BD for 3 days', 'Alternatif: nitrofurantoin (eGFR ≥ 45), cth. 100 mg MR BD 3 hari', '替代：呋喃妥因（eGFR≥45），如100 mg缓释BD三天'), p: [['\\b(nitrofurantoin|macrobid)\\b', 3], ['(呋喃妥因)', 3]] },
        { id: 'fbc', pts: 1, label: L('Mentions FBC monitoring / symptoms of marrow suppression if exposure occurs', 'Sebut pemantauan FBC / simptom supresi sumsum', '提及监测全血计数／骨髓抑制症状'), p: [['\\b(fbc|full blood count|blood count|sore throat|mouth ulcers?|bruis\\w*)\\b', 2], ['\\b(ujian darah|sakit tekak|ulser mulut|lebam)\\b', 2], ['(血常规|全血|喉咙痛|口腔溃疡|瘀青)', 2]] }
      ]
    },
    model: L('Not safe: co-trimoxazole (and trimethoprim) with methotrexate can cause severe, sometimes fatal, bone marrow suppression, so the combination should be avoided. Her eGFR is 78 and she is not pregnant, so recommend nitrofurantoin 100 mg modified-release twice daily for 3 days (NICE NG109; avoid if eGFR is below 45). Remind her to seek help for sore throat, fever, mouth ulcers or unusual bruising while on methotrexate.',
      'Tidak selamat: co-trimoxazole (dan trimethoprim) bersama methotrexate boleh menyebabkan supresi sumsum tulang yang teruk, kadangkala membawa maut, dan perlu dielakkan. eGFR 78 dan tidak hamil, jadi cadang nitrofurantoin 100 mg MR dua kali sehari selama 3 hari (NICE NG109; elak jika eGFR bawah 45). Ingatkan pesakit dapatkan rawatan jika sakit tekak, demam, ulser mulut atau lebam luar biasa.',
      '不安全：复方新诺明（及甲氧苄啶）与甲氨蝶呤合用可导致严重甚至致命的骨髓抑制，应避免。患者eGFR 78且未怀孕，建议呋喃妥因100 mg缓释每日两次，共3天（NICE NG109；eGFR<45避免使用）。提醒病人服用甲氨蝶呤期间若有喉咙痛、发烧、口腔溃疡或异常瘀青应就医。'),
    explain: [
      { t: L('Severe, sometimes fatal, bone marrow suppression has been reported when trimethoprim or co-trimoxazole is given with methotrexate; avoid the combination. If it is unavoidable, monitor the full blood count closely.', 'Supresi sumsum tulang yang teruk, kadangkala membawa maut, dilaporkan apabila trimethoprim atau co-trimoxazole diberi bersama methotrexate; elakkan gabungan ini. Jika tidak dapat dielak, pantau FBC dengan rapi.', '甲氧苄啶或复方新诺明与甲氨蝶呤合用曾有严重甚至致命的骨髓抑制报告，应避免；若无法避免需密切监测全血计数。'), r: ['sps-mtx', 'medsafe-mtx'] },
      { t: L('For uncomplicated lower UTI in non-pregnant women, nitrofurantoin 100 mg modified-release BD for 3 days is a first-choice option when eGFR is 45 or more; it is contraindicated in most patients with eGFR below 45.', 'Untuk UTI bawah tanpa komplikasi pada wanita tidak hamil, nitrofurantoin 100 mg MR BD 3 hari ialah pilihan pertama jika eGFR ≥ 45; dikontraindikasikan bagi kebanyakan pesakit dengan eGFR bawah 45.', '非孕妇无并发症下尿路感染，eGFR≥45时呋喃妥因100 mg缓释BD三天为首选之一；eGFR<45时大多数患者禁用。'), r: ['nice-ng109', 'mhra-nitro'] }
    ],
    refs: ['sps-mtx', 'medsafe-mtx', 'nice-ng109', 'mhra-nitro']
  });

  /* ---------- 5 ---------- */
  PS.cases.push({
    id: 's4-05', station: 4, difficulty: 1, uncommon: false,
    title: L('Propranolol for a patient with asthma', 'Propranolol untuk pesakit asma', '哮喘病人用普萘洛尔'),
    condition: 'Asthma, performance anxiety', ageGroup: 'young',
    setting: L('Klinik Kesihatan Taman Bayu', 'Klinik Kesihatan Taman Bayu', 'Taman Bayu卫生诊所'),
    role: 'doctor',
    person: { name: 'Dr Aiman (Medical Officer)', age: 28, sex: 'M', ethnicity: 'Malay', lang: 'ms',
      accent: L('Young MO, friendly, uses "bro" occasionally.', 'MO muda, mesra, kadang-kadang sebut "bro".', '年轻医生，友善，偶尔叫“bro”。'),
      look: { sex: 'M', age: 28, skin: 'tan', hair: 'short', hairColor: 'black', coat: true, shirt: '#bcd9c3' },
      persona: L('Wants to help a patient who gets shaky before presentations.', 'Mahu membantu pesakit yang menggeletar sebelum pembentangan.', '想帮一位上台前会手抖的病人。') },
    patient: L('Patient: Encik Faizal, 35 M', 'Pesakit: Encik Faizal, 35 L', '病人：Faizal先生，35岁男'),
    brief: L('You are the KK pharmacist. Dr Aiman asks whether he can prescribe propranolol for a patient\'s performance anxiety. Clarify, decide and give your optimal recommendation (record it in the answer tab).',
      'Anda ahli farmasi KK. Dr Aiman bertanya sama ada boleh preskripsi propranolol untuk kebimbangan prestasi pesakit. Jelaskan, putuskan dan beri cadangan terbaik.',
      '你是卫生诊所药剂师。Aiman医生问能否为病人的表演焦虑开普萘洛尔。请澄清、判断并给出最佳建议。'),
    opening: L('Bro, quick question. Patient gets tremor and palpitations before presentations at work. I\'m thinking propranolol 10 mg when needed. Okay?', 'Bro, soalan cepat. Pesakit menggeletar dan berdebar sebelum pembentangan di tempat kerja. Saya fikir propranolol 10 mg bila perlu. Okey?', '兄弟，快问一下。病人上台报告前会手抖心悸，我想开普萘洛尔10 mg按需服用，可以吗？'),
    mood: 'happy',
    docs: [{ title: L('Patient summary (Encik Faizal)', 'Ringkasan pesakit (Encik Faizal)', '病人摘要（Faizal先生）'), kind: 'labs',
      rows: [['Diagnoses', 'Asthma (since childhood)', '', ''], ['Current medicines', 'Budesonide/formoterol inhaler, salbutamol inhaler PRN', '', ''], ['Last asthma admission', '2 years ago', '', ''], ['BP / HR', '122/78, 84 bpm', '', '']] }],
    topics: [
      { id: 'greet', r: L('Hey, thanks.', 'Hai, terima kasih.', '嘿，谢谢。') },
      { id: 'indication', key: true, r: L('Performance anxiety: tremor and palpitations before presentations. Otherwise functioning well.', 'Kebimbangan prestasi: menggeletar dan berdebar sebelum pembentangan. Selain itu okey.', '表演焦虑：报告前手抖心悸，其他方面正常。') },
      { id: 'conditions', key: true, r: L('Asthma since childhood, on a preventer and reliever. Admitted two years ago for an attack.', 'Asma sejak kecil, guna pencegah dan pelega. Pernah masuk wad dua tahun lepas.', '从小有哮喘，用预防和缓解吸入器，两年前因发作住过院。') },
      { id: 'breathing', key: true, r: L('Asthma reasonably controlled now.', 'Asma terkawal sekarang.', '哮喘目前控制得还可以。') },
      { id: 'current_meds', key: true, r: L('Budesonide/formoterol inhaler and salbutamol when needed.', 'Inhaler budesonide/formoterol dan salbutamol bila perlu.', '布地奈德/福莫特罗吸入器，需要时用沙丁胺醇。') },
      { id: 'allergy', r: L('No allergy.', 'Tiada alahan.', '没有过敏。') },
      { id: 'plan', r: L('Propranolol 10 mg, one hour before presentations.', 'Propranolol 10 mg, sejam sebelum pembentangan.', '普萘洛尔10 mg，报告前一小时吃。') },
      { id: 'age', r: L('Thirty-five.', 'Tiga puluh lima.', '35岁。') },
      { id: 'understanding', r: L('Right, non-selective beta blocker and asthma, I forgot. I\'ll look at other options.', 'Betul, penyekat beta tidak selektif dengan asma, saya terlupa. Saya cari pilihan lain.', '对，非选择性β阻滞剂和哮喘，我忘了。我会考虑其他选择。'), mood: 'relieved' },
      { id: 'closing', r: L('Thanks bro, saved me there.', 'Terima kasih bro, selamatkan saya.', '谢了兄弟，救了我。'), mood: 'happy' }
    ],
    answer: {
      decisions: { unsafe: 3, modify: 0, safe: 0 }, criticalDecisions: ['safe', 'modify'],
      criticalLabel: L('Approved propranolol for a patient with asthma', 'Meluluskan propranolol untuk pesakit asma', '同意哮喘病人使用普萘洛尔'),
      points: [
        { id: 'bronch', pts: 3, label: L('Propranolol (non-selective beta-blocker) can precipitate bronchospasm and should be avoided in asthma', 'Propranolol (penyekat beta tidak selektif) boleh mencetuskan bronkospasme; elakkan dalam asma', '普萘洛尔（非选择性β阻滞剂）可诱发支气管痉挛，哮喘应避免'), p: [['\\b(bronchospasm|bronchoconstrict\\w*|asthma attack|wheez\\w*|non[- ]?selective|beta ?2|β2)\\b', 3], ['\\b(bronkospasme|serangan asma|tidak selektif)\\b', 3], ['(支气管痉挛|哮喘发作|非选择性)', 3]] },
        { id: 'alt', pts: 2, label: L('Recommends a non–beta-blocker approach appropriate to the indication', 'Cadang pendekatan bukan penyekat beta yang sesuai', '建议改用非β阻滞剂的适当方案'), p: [['\\b(alternative|other option|non[- ]?drug|psycholog\\w*|cbt|counsell?ing|refer\\w*)\\b', 2], ['\\b(alternatif|pilihan lain|kaunseling|rujuk\\w*|psikologi|bukan penyekat beta)\\b', 2], ['(替代|其他选择|心理|辅导|转介)', 2]] }
      ]
    },
    model: L('Not safe: propranolol is a non-selective beta-blocker. These can precipitate bronchospasm, including severe or fatal attacks, in people with asthma, and propranolol lists asthma or a history of bronchospasm as a contraindication. Recommend avoiding it and choosing a non–beta-blocker approach suitable for performance anxiety (for example a psychological approach or other management, or referral, as clinically appropriate).',
      'Tidak selamat: propranolol ialah penyekat beta tidak selektif yang boleh mencetuskan bronkospasme (termasuk serangan teruk atau maut) pada pesakit asma, dan asma tersenarai sebagai kontraindikasi. Cadang elakkan dan pilih pendekatan bukan penyekat beta yang sesuai untuk kebimbangan prestasi (cth. pendekatan psikologi atau rujukan mengikut kesesuaian klinikal).',
      '不安全：普萘洛尔是非选择性β阻滞剂，可在哮喘患者中诱发支气管痉挛（包括严重或致命发作），说明书将哮喘或支气管痉挛史列为禁忌。建议避免使用，改用适合表演焦虑的非β阻滞剂方案（如心理干预或按临床需要转介）。'),
    explain: [
      { t: L('Beta-blockers can precipitate bronchospasm and should usually be avoided in patients with a history of asthma. Non-selective agents such as propranolol carry the greatest risk, and fatal bronchospasm has been reported.', 'Penyekat beta boleh mencetuskan bronkospasme dan biasanya perlu dielakkan pada pesakit dengan sejarah asma; agen tidak selektif seperti propranolol paling berisiko, dan bronkospasme maut pernah dilaporkan.', 'β阻滞剂可诱发支气管痉挛，有哮喘史者通常应避免；普萘洛尔等非选择性药物风险最大，曾有致命支气管痉挛报告。'), r: ['gpnb-bb-asthma', 'bmj-propranolol'] }
    ],
    refs: ['bmj-propranolol', 'gpnb-bb-asthma']
  });
})();
