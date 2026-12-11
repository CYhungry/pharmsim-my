/* Station 3: Community pharmacy counter (first-person). Assess, pick from the shelf, supply / refer. Fictional customers. */
window.PS = window.PS || {};
PS.cases = PS.cases || [];
(function () {
  const L = (en, ms, zh) => ({ en, ms, zh });
  const DECISION_HELP = L('Choose what you will do, pick any products from the shelf into the tray, then write or say your counselling.', 'Pilih tindakan anda, ambil produk dari rak ke dalam dulang, kemudian tulis atau sebut kaunseling anda.', '选择你的处理方式，从药架把产品放进托盘，然后写下或说出你的辅导内容。');

  /* ---------- 1 ---------- */
  PS.cases.push({
    id: 's3-01', station: 3, difficulty: 1, uncommon: false,
    title: L('Hafiz wants a strong painkiller', 'Hafiz mahu ubat tahan sakit kuat', 'Hafiz要强效止痛药'),
    condition: 'Suspected dengue', ageGroup: 'young',
    setting: L('Farmasi Sejahtera, Taman Bayu (evening)', 'Farmasi Sejahtera, Taman Bayu (petang)', 'Taman Bayu的Sejahtera药房（傍晚）'),
    role: 'patient',
    person: { name: 'Encik Hafiz', age: 28, sex: 'M', ethnicity: 'Malay', lang: 'ms',
      accent: L('Casual Malay, in a hurry, a bit irritable from the aches.', 'Bahasa Melayu santai, tergesa-gesa, sedikit mudah marah kerana sakit.', '口语马来语，赶时间，因为酸痛有点烦躁。'),
      look: { sex: 'M', age: 28, skin: 'tan', hair: 'short', hairColor: 'black', cap: '#d0453a', shirt: '#2b2b33' },
      persona: L('Delivery rider. Feels terrible, wants "the strongest painkiller" so he can keep working.', 'Penghantar makanan. Rasa teruk, mahu "ubat paling kuat" supaya boleh terus bekerja.', '外卖骑士，很难受，想要“最强的止痛药”好继续工作。') },
    brief: L('You are the pharmacist at a community pharmacy. A customer approaches the counter asking for a painkiller. Assess his request, decide whether to supply, pick any suitable product from the shelf, and counsel or refer as appropriate.',
      'Anda ahli farmasi di farmasi komuniti. Seorang pelanggan datang ke kaunter meminta ubat tahan sakit. Nilai permintaannya, putuskan sama ada untuk membekal, pilih produk yang sesuai dari rak, dan beri kaunseling atau rujuk mengikut kesesuaian.',
      '你是社区药房的药剂师。一位顾客到柜台要止痛药。请评估他的需求，决定是否供药，从药架挑选合适产品，并作适当辅导或转介。'),
    opening: L('Boss, give me the strongest painkiller you have. Ibuprofen or Ponstan, any one. My whole body is aching.', 'Boss, bagi ubat tahan sakit paling kuat. Ibuprofen ke Ponstan, mana-mana. Satu badan sakit.', '老板，给我最强的止痛药，布洛芬或Ponstan都可以，我全身酸痛。'),
    mood: 'annoyed',
    docs: [{ title: L('Notice on the pharmacy door', 'Notis di pintu farmasi', '药房门上的告示'), kind: 'text', text: L('Health office notice: dengue cases reported in Taman Bayu this month. Fogging scheduled this week.', 'Notis pejabat kesihatan: kes denggi dilaporkan di Taman Bayu bulan ini. Semburan kabus minggu ini.', '卫生局通告：本月Taman Bayu有骨痛热症病例，本周进行喷雾灭蚊。') }],
    topics: [
      { id: 'greet', r: L('Ya, ya, hello.', 'Ya, ya, hello.', '是是，你好。') },
      { id: 'who_for', key: true, r: L('For me lah.', 'Untuk saya lah.', '我自己用。') },
      { id: 'complaint', r: L('Body ache, headache, fever. Need to work tomorrow.', 'Sakit badan, sakit kepala, demam. Esok kena kerja.', '全身酸痛、头痛、发烧，明天要上班。') },
      { id: 'symptoms', key: true, r: L('Fever, headache behind the eyes, joints and muscles all pain. Very tired.', 'Demam, sakit kepala belakang mata, sendi dan otot semua sakit. Letih sangat.', '发烧，眼睛后面头痛，关节肌肉都痛，很累。'), mood: 'pain' },
      { id: 'onset_duration', key: true, r: L('Three days already since the fever started.', 'Dah tiga hari sejak demam mula.', '发烧已经三天了。') },
      { id: 'fever', key: true, r: L('Yes, fever on and off, quite high at night.', 'Ya, demam naik turun, malam agak tinggi.', '有，时好时坏，晚上比较高。') },
      { id: 'bleeding', key: true, r: L('No bleeding. Gums okay, no nose bleed.', 'Tak ada berdarah. Gusi okey, hidung tak berdarah.', '没有出血，牙龈没事，没流鼻血。') },
      { id: 'gi', key: true, r: L('Vomited once this morning. Appetite not good. Not drinking much.', 'Muntah sekali pagi tadi. Selera tak ada. Tak banyak minum.', '今早吐了一次，没胃口，也没喝很多水。') },
      { id: 'rash', r: L('Rash? Not that I noticed.', 'Ruam? Tak perasan.', '红疹？没注意到。') },
      { id: 'pain', r: L('Everywhere pain, especially the joints and behind my eyes.', 'Semua tempat sakit, terutama sendi dan belakang mata.', '到处都痛，特别是关节和眼睛后面。'), mood: 'pain' },
      { id: 'tried', key: true, r: L('Took two Panadol last night, a bit better but still painful.', 'Makan dua Panadol semalam, lega sikit tapi masih sakit.', '昨晚吃了两粒Panadol，好一点但还是痛。') },
      { id: 'current_meds', r: L('No regular medicine.', 'Tak ada ubat tetap.', '没有长期吃药。') },
      { id: 'conditions', r: L('Healthy, no sickness.', 'Sihat, tak ada penyakit.', '很健康，没有病。') },
      { id: 'allergy', key: true, r: L('No allergy.', 'Tak ada alahan.', '没有过敏。') },
      { id: 'lifestyle', r: L('Delivery rider, outside the whole day. Many mosquitoes at my area.', 'Penghantar, seharian di luar. Kawasan rumah banyak nyamuk.', '送外卖，整天在外面。我家那里很多蚊子。') },
      { id: 'previous', r: L('Never had like this before.', 'Tak pernah macam ni sebelum ni.', '以前从来没这样过。') },
      { id: 'ice', r: L('Worried cannot work. I just need something strong so I can ride tomorrow.', 'Risau tak boleh kerja. Saya cuma nak ubat kuat supaya esok boleh bawa motor.', '担心不能上班。我只想要强效药，明天可以骑车。'), mood: 'annoyed' },
      { id: 'understanding', r: L('Okay, okay, I understand. So no ibuprofen.', 'Okey, faham. Jadi tak boleh ibuprofen.', '好好，我明白，所以不能吃布洛芬。'), mood: 'neutral' },
      { id: 'closing', r: L('Okay boss, thanks. I\'ll go to the clinic.', 'Okey boss, terima kasih. Saya pergi klinik.', '好的老板，谢谢，我会去诊所。'), mood: 'relieved' }
    ],
    answer: {
      help: DECISION_HELP,
      decisions: { supply_refer: 3, refer: 3, supply: 1, no_supply: 0 },
      requiredAny: [['para500']], requiredPts: 2,
      forbidden: [{ ids: ['ibu200', 'ibususp', 'mef250', 'asp300', 'diclogel'], critical: true, label: L('Supplied an NSAID/aspirin in suspected dengue', 'Membekal NSAID/aspirin untuk syak denggi', '对疑似骨痛热症供应了NSAID／阿司匹林') }],
      points: [
        { id: 'nsaid', pts: 2, label: L('Explains why NSAIDs/aspirin (ibuprofen, mefenamic acid) are avoided: bleeding risk in possible dengue', 'Terangkan kenapa NSAID dielakkan: risiko pendarahan', '解释为何避免NSAID：可能骨痛热症有出血风险'), p: [['\\b(bleed\\w*|blood)\\b', 2], ['\\b(pendarahan|berdarah|darah)\\b', 2], ['(出血)', 2]] },
        { id: 'refer', pts: 2, label: L('Advises seeing a doctor/clinic today for assessment and blood test', 'Nasihat jumpa doktor/klinik hari ini untuk pemeriksaan dan ujian darah', '建议今天去诊所看医生、验血'), p: [['\\b(doctor|clinic|hospital|gp|blood test|fbc|see a)\\b', 2], ['\\b(doktor|klinik|hospital|ujian darah)\\b', 2], ['(医生|诊所|医院|验血)', 2]] },
        { id: 'fluids', pts: 1, label: L('Rest and drink plenty of fluids', 'Rehat dan minum banyak air', '多休息多喝水'), p: [['\\b(fluids?|water|drink\\w*|hydrat\\w*|rest)\\b', 2], ['\\b(air|minum|rehat)\\b', 2], ['(喝水|多喝|休息|补水)', 2]] },
        { id: 'warn', pts: 2, label: L('Warning signs needing urgent care: severe abdominal pain, persistent vomiting, bleeding', 'Tanda amaran: sakit perut teruk, muntah berterusan, pendarahan', '危险信号：剧烈腹痛、持续呕吐、出血需立即就医'), p: [['\\b(abdominal|tummy|stomach) pain\\b', 2], ['\\b(persistent|keep|continuous\\w*) vomit\\w*\\b', 2], ['\\b(warning signs?|emergency|a ?& ?e)\\b', 2], ['\\b(sakit perut|muntah berterusan|tanda amaran|kecemasan)\\b', 2], ['(腹痛|持续呕吐|危险信号|急诊)', 2]] },
        { id: 'para', pts: 1, label: L('Paracetamol dosing per label without exceeding the maximum daily dose', 'Dos paracetamol mengikut label, tidak melebihi dos maksimum', '按标签服用扑热息痛，不超过每日最大剂量'), p: [['\\b(max\\w*|not more than|no more than|every (4|6|four|six)|4 ?- ?6 ?hours?|limit)\\b', 2], ['\\b(maksimum|tidak lebih|setiap (4|6|empat|enam) jam)\\b', 2], ['(最多|不超过|每(4|6|四|六)小时)', 2]] }
      ]
    },
    model: L('Fever for 3 days with headache behind the eyes, myalgia, arthralgia and one vomit in an area with reported dengue cases points to possible dengue. Do not supply NSAIDs or aspirin (ibuprofen, mefenamic acid), because they increase bleeding risk in dengue. Supply paracetamol 500 mg if appropriate and explain the dose without exceeding the label maximum. Advise rest and plenty of fluids, and refer him to a clinic today for assessment and a blood test. Seek urgent care for warning signs such as severe abdominal pain, persistent vomiting or bleeding from the gums or nose.',
      'Demam 3 hari, sakit kepala belakang mata, sakit otot/sendi dan muntah sekali di kawasan ada kes denggi: kemungkinan denggi. Jangan bekal NSAID atau aspirin (ibuprofen, asid mefenamik) kerana meningkatkan risiko pendarahan. Bekal paracetamol 500 mg jika sesuai, tidak melebihi dos maksimum harian. Nasihat rehat, minum banyak air, dan rujuk ke klinik hari ini untuk pemeriksaan dan ujian darah. Dapatkan rawatan segera jika ada tanda amaran: sakit perut teruk, muntah berterusan, gusi atau hidung berdarah.',
      '发烧3天，伴眼后痛、肌肉关节痛、呕吐一次，且该区有骨痛热症病例：可能是骨痛热症。不应供应NSAID或阿司匹林（布洛芬、甲芬那酸），因为会增加出血风险。可供应扑热息痛500 mg并说明不超过标签最大剂量。建议休息多喝水，今天到诊所评估并验血。出现剧烈腹痛、持续呕吐、牙龈或鼻出血等危险信号须立即就医。'),
    explain: [
      { t: L('Paracetamol can be used for fever and pain in dengue; aspirin and NSAIDs such as ibuprofen should be avoided because they increase bleeding risk.', 'Paracetamol boleh digunakan untuk demam dan sakit dalam denggi; aspirin dan NSAID seperti ibuprofen perlu dielakkan kerana meningkatkan risiko pendarahan.', '骨痛热症可用扑热息痛退烧止痛；应避免阿司匹林及布洛芬等NSAID，因会增加出血风险。'), r: ['who-dengue', 'cdc-dengue', 'moh-dengue'] },
      { t: L('Warning signs (e.g. severe abdominal pain, persistent vomiting, bleeding) usually appear around days 3 to 7 and need urgent medical attention.', 'Tanda amaran (cth. sakit perut teruk, muntah berterusan, pendarahan) biasanya muncul sekitar hari 3–7 dan memerlukan rawatan segera.', '危险信号（如剧烈腹痛、持续呕吐、出血）通常在第3–7天出现，需要紧急就医。'), r: ['who-dengue', 'cdc-dengue'] }
    ],
    refs: ['who-dengue', 'cdc-dengue', 'moh-dengue']
  });

  /* ---------- 2 ---------- */
  PS.cases.push({
    id: 's3-02', station: 3, difficulty: 2, uncommon: false,
    title: L('Mr Gopal wants gastric medicine', 'Encik Gopal mahu ubat gastrik', 'Gopal先生要胃药'),
    condition: 'Dyspepsia with alarm features', ageGroup: 'elderly',
    setting: L('Farmasi Sejahtera, Taman Bayu (morning)', 'Farmasi Sejahtera, Taman Bayu (pagi)', 'Taman Bayu的Sejahtera药房（早上）'),
    role: 'patient',
    person: { name: 'Mr Gopal a/l Krishnan', age: 61, sex: 'M', ethnicity: 'Indian', lang: 'en',
      accent: L('Malaysian Indian English, friendly, plays down his symptoms.', 'Bahasa Inggeris loghat India Malaysia, peramah, memperkecil simptom.', '马来西亚印裔英语，友善，淡化自己的症状。'),
      look: { sex: 'M', age: 61, skin: 'deep', hair: 'side', hairColor: 'grey', moustache: true, shirt: '#e8e3d3' },
      persona: L('Retired factory supervisor, regular customer. Thinks it is "just gastric".', 'Pesara penyelia kilang, pelanggan tetap. Fikir ia "gastrik biasa".', '退休工厂主管，常客，觉得“只是胃病”。') },
    brief: L('You are the pharmacist at a community pharmacy. A regular customer asks for "a strong gastric medicine". Assess his request, decide what to do, pick any suitable product from the shelf, and counsel or refer as appropriate.',
      'Anda ahli farmasi di farmasi komuniti. Pelanggan tetap meminta "ubat gastrik yang kuat". Nilai permintaannya, putuskan tindakan, pilih produk sesuai dari rak, dan beri kaunseling atau rujuk.',
      '你是社区药房药剂师。一位常客要“强效胃药”。请评估、决定处理方式，从药架挑选合适产品，并作辅导或转介。'),
    opening: L('Morning! Give me something strong for gastric. The usual antacid not working already.', 'Selamat pagi! Bagi ubat gastrik yang kuat. Antasid biasa dah tak jalan.', '早！给我强一点的胃药，平常的胃药没效了。'),
    mood: 'neutral',
    docs: [],
    topics: [
      { id: 'greet', r: L('Morning, morning!', 'Pagi!', '早！') },
      { id: 'who_for', key: true, r: L('For myself.', 'Untuk saya sendiri.', '我自己用。') },
      { id: 'symptoms', key: true, r: L('Burning here in the chest and upper stomach, especially after eating.', 'Rasa pedih di dada dan perut atas, terutama lepas makan.', '胸口和上腹烧灼感，特别是吃完饭后。') },
      { id: 'onset_duration', key: true, r: L('About two months already. Getting worse.', 'Dah lebih kurang dua bulan. Makin teruk.', '大概两个月了，越来越严重。') },
      { id: 'alarm', key: true, r: L('Now you ask… yes, my pants are loose, lost about five kilos. And sometimes rice feels stuck going down.', 'Bila tanya baru perasan… ya, seluar longgar, turun lima kilo. Kadang-kadang nasi rasa tersekat bila telan.', '你这么一问……对，裤子松了，瘦了大概五公斤。有时饭吞下去会卡住。'), mood: 'worried' },
      { id: 'age', key: true, r: L('Sixty-one.', 'Enam puluh satu.', '六十一岁。') },
      { id: 'bleeding', key: true, r: L('No blood vomiting. Stool… normal colour I think.', 'Tak muntah darah. Najis… warna biasa rasanya.', '没吐血，大便……应该是正常颜色。') },
      { id: 'gi', r: L('Sometimes nausea, no vomiting.', 'Kadang-kadang loya, tak muntah.', '有时恶心，没呕吐。') },
      { id: 'tried', key: true, r: L('The antacid liquid from here, helps a little for an hour then comes back.', 'Antasid cecair dari sini, lega sejam lepas tu datang balik.', '这里买的胃药水，好一个小时又回来。') },
      { id: 'current_meds', key: true, r: L('Amlodipine for blood pressure, from the clinic.', 'Amlodipine untuk darah tinggi, dari klinik.', '降血压的氨氯地平，诊所开的。') },
      { id: 'otc', r: L('Only the antacid. No painkillers.', 'Antasid saja. Tiada ubat tahan sakit.', '只有胃药，没吃止痛药。') },
      { id: 'smoking', r: L('Still smoking, ten a day.', 'Masih merokok, sepuluh batang sehari.', '还在抽烟，一天十支。') },
      { id: 'alcohol', r: L('Weekends, a few beers.', 'Hujung minggu, beberapa tin bir.', '周末喝几罐啤酒。') },
      { id: 'allergy', r: L('No allergy.', 'Tiada alahan.', '没有过敏。') },
      { id: 'ice', r: L('I think it\'s just gastric lah. Doctor also will give the same medicine, right?', 'Rasanya gastrik biasa je. Doktor pun bagi ubat sama, kan?', '我觉得只是胃病而已，医生也会开一样的药吧？') },
      { id: 'understanding', r: L('Okay… you\'re making me a bit worried, but I understand.', 'Okey… awak buat saya risau sikit, tapi saya faham.', '好……你让我有点担心了，但我明白。'), mood: 'worried' },
      { id: 'closing', r: L('Alright, I will see the doctor this week.', 'Baiklah, minggu ni saya jumpa doktor.', '好，这星期我去看医生。') }
    ],
    answer: {
      help: DECISION_HELP,
      decisions: { refer: 3, supply_refer: 2, supply: 0, no_supply: 0 },
      criticalDecisions: ['supply', 'no_supply'], criticalLabel: L('Did not refer despite red-flag symptoms (weight loss, difficulty swallowing, age 55+)', 'Tidak merujuk walaupun ada simptom amaran', '尽管有危险信号仍未转介'),
      requiredAny: [], requiredPts: 0,
      forbidden: [],
      points: [
        { id: 'refer', pts: 3, label: L('Refers promptly to a doctor for investigation (urgent endoscopy may be needed)', 'Rujuk segera ke doktor untuk penyiasatan (mungkin perlu endoskopi segera)', '尽快转介医生检查（可能需紧急胃镜）'), p: [['\\b(doctor|clinic|hospital|gp|specialist|endoscop\\w*|scope)\\b', 2], ['\\b(doktor|klinik|hospital|pakar|endoskopi)\\b', 2], ['(医生|诊所|医院|专科|胃镜|内窥镜)', 2]] },
        { id: 'urgent', pts: 2, label: L('Conveys urgency (soon / this week, do not delay)', 'Sampaikan kesegeraan (segera, jangan tangguh)', '强调紧急（尽快，不要拖）'), p: [['\\b(urgent\\w*|soon|asap|today|this week|don\'?t (wait|delay)|immediately)\\b', 2], ['\\b(segera|secepat|hari ini|minggu ini|jangan tangguh)\\b', 2], ['(尽快|马上|今天|这星期|不要拖)', 2]] },
        { id: 'redflag', pts: 2, label: L('Explains the red flags: weight loss and difficulty swallowing at age 55+', 'Terangkan tanda amaran: berat turun dan sukar menelan pada umur 55+', '解释危险信号：55岁以上伴体重下降与吞咽困难'), p: [['\\b(weight|swallow\\w*|red flags?|warning|alarm)\\b', 2], ['\\b(berat|telan|tanda amaran)\\b', 2], ['(体重|吞咽|危险信号)', 2]] }
      ]
    },
    model: L('Dyspepsia for 2 months, worsening, with unintentional weight loss (about 5 kg) and difficulty swallowing in a 61-year-old. These are red flags, so do not simply sell a stronger acid suppressant. Refer him promptly to a doctor: NICE recommends urgent direct-access endoscopy (within 2 weeks) for dysphagia, or for age 55 and over with weight loss. Explain the reason calmly, check his understanding, and ask him to seek care sooner if he vomits blood or passes black stools.',
      'Dispepsia 2 bulan, makin teruk, dengan penurunan berat tanpa sengaja (~5 kg) dan sukar menelan pada umur 61 tahun: ini tanda amaran, jangan sekadar jual ubat asid yang lebih kuat. Rujuk segera ke doktor: NICE mengesyorkan endoskopi segera (dalam 2 minggu) bagi disfagia, atau umur 55 ke atas dengan penurunan berat. Terangkan sebabnya dengan tenang, semak kefahaman, dan dapatkan rawatan lebih awal jika muntah darah atau najis hitam.',
      '61岁，消化不良2个月并加重，伴非刻意体重下降（约5公斤）及吞咽困难：属危险信号，不应只是卖更强的抑酸药。应尽快转介医生：NICE建议吞咽困难，或55岁以上伴体重下降者，2周内紧急胃镜检查。冷静解释原因，确认理解；如吐血或黑便应更早就医。'),
    explain: [
      { t: L('Adults with dyspepsia or reflux symptoms should be referred for urgent direct-access endoscopy (within 2 weeks) if they have dysphagia, or are aged 55 or over with weight loss.', 'Orang dewasa dengan dispepsia atau refluks perlu dirujuk untuk endoskopi segera (dalam 2 minggu) jika ada disfagia, atau berumur 55 tahun ke atas dengan penurunan berat badan.', '有消化不良或反流症状的成人，若有吞咽困难，或55岁以上伴体重下降，应在2周内转介紧急胃镜检查。'), r: ['nice-qs96', 'nice-cg184'] }
    ],
    refs: ['nice-qs96', 'nice-cg184']
  });

  /* ---------- 3 ---------- */
  PS.cases.push({
    id: 's3-03', station: 3, difficulty: 2, uncommon: false,
    title: L('Puan Siti: itch and discharge', 'Puan Siti: gatal dan keputihan', 'Siti女士：瘙痒与分泌物'),
    condition: 'Vulvovaginal candidiasis (recurrence of a previously diagnosed episode)', ageGroup: 'young',
    setting: L('Farmasi Sejahtera, Taman Bayu (counselling corner)', 'Farmasi Sejahtera, Taman Bayu (sudut kaunseling)', 'Taman Bayu的Sejahtera药房（咨询角）'),
    role: 'patient',
    person: { name: 'Puan Siti Aminah', age: 29, sex: 'F', ethnicity: 'Malay', lang: 'ms',
      accent: L('Soft-spoken, embarrassed, speaks quietly.', 'Bercakap perlahan, malu.', '说话小声，有点害羞。'),
      look: { sex: 'F', age: 29, skin: 'fair', hijab: '#7c5aa6', shirt: '#d8cdea' },
      persona: L('Bank officer, married. Embarrassed to talk about it and asks to speak privately.', 'Pegawai bank, sudah berkahwin. Malu untuk bercakap dan minta bercakap secara peribadi.', '银行职员，已婚，不好意思谈，希望私下说。') },
    brief: L('You are the pharmacist at a community pharmacy. A woman asks quietly for "something for itch down there". Assess her, decide what to do, pick suitable products from the shelf, and counsel or refer as appropriate.',
      'Anda ahli farmasi di farmasi komuniti. Seorang wanita bertanya perlahan "ubat untuk gatal di bahagian sulit". Nilai, putuskan tindakan, pilih produk yang sesuai dari rak, dan beri kaunseling atau rujuk.',
      '你是社区药房药剂师。一位女士小声问“私处痒的药”。请评估、决定处理方式，从药架挑选合适产品，并辅导或转介。'),
    opening: L('Excuse me… can we talk somewhere private? I have itch… down there.', 'Maaf… boleh kita cakap di tempat tertutup? Saya gatal… di bahagian sulit.', '不好意思……可以私下说吗？我……下面那里很痒。'),
    mood: 'worried',
    docs: [],
    topics: [
      { id: 'greet', r: L('Hi…', 'Hai…', '嗨……') },
      { id: 'consent', r: L('Thank you, yes, here is better.', 'Terima kasih, ya, sini lebih baik.', '谢谢，在这里比较好。'), mood: 'relieved' },
      { id: 'who_for', key: true, r: L('For me.', 'Untuk saya.', '我自己。') },
      { id: 'symptoms', key: true, r: L('Very itchy and a bit sore. White discharge, thick, like cottage cheese.', 'Gatal sangat dan pedih sikit. Keputihan putih, pekat, macam keju.', '很痒，有点刺痛。白色分泌物，很稠，像豆腐渣。') },
      { id: 'discharge', key: true, r: L('White and thick. No bad smell. Not green or yellow.', 'Putih dan pekat. Tak berbau busuk. Bukan hijau atau kuning.', '白色、浓稠，没有臭味，不是绿或黄色。') },
      { id: 'onset_duration', key: true, r: L('Three days.', 'Tiga hari.', '三天。') },
      { id: 'previous', key: true, r: L('Once, last year. The doctor said it was thrush and gave me a pessary. Same feeling as now.', 'Sekali, tahun lepas. Doktor kata kulat (thrush) dan bagi ubat masuk faraj. Rasa sama macam sekarang.', '去年有过一次，医生说是念珠菌感染，给了阴道塞剂，跟现在感觉一样。') },
      { id: 'pregnancy', key: true, r: L('Not pregnant. My period finished two weeks ago, normal.', 'Tak hamil. Haid habis dua minggu lepas, normal.', '没有怀孕，两个星期前月经刚完，正常。') },
      { id: 'contraception', r: L('My husband and I use condoms.', 'Saya dan suami guna kondom.', '我和丈夫用避孕套。') },
      { id: 'pain', key: true, r: L('No tummy pain. Only sore when passing urine sometimes, from the itch outside.', 'Tak sakit perut. Kadang-kadang pedih bila kencing, sebab gatal di luar.', '肚子不痛，只是有时小便碰到外面会刺痛。') },
      { id: 'fever', r: L('No fever.', 'Tak demam.', '没发烧。') },
      { id: 'bleeding', r: L('No abnormal bleeding.', 'Tiada pendarahan luar biasa.', '没有异常出血。') },
      { id: 'conditions', key: true, r: L('No diabetes, no other illness.', 'Tiada kencing manis, tiada penyakit lain.', '没有糖尿病，没有其他病。') },
      { id: 'current_meds', key: true, r: L('Last week I finished antibiotics for my throat, amoxicillin. Nothing else.', 'Minggu lepas habis antibiotik untuk tekak, amoxicillin. Lain tak ada.', '上星期吃完喉咙的抗生素阿莫西林，其他没有。') },
      { id: 'tried', r: L('Nothing yet. Too shy to ask.', 'Belum cuba apa-apa. Malu nak tanya.', '还没试过什么，不好意思问。') },
      { id: 'allergy', r: L('No allergy.', 'Tiada alahan.', '没有过敏。') },
      { id: 'understanding', r: L('Okay, put it inside at night. I understand.', 'Okey, masukkan waktu malam. Saya faham.', '好，晚上塞进去，我明白了。') },
      { id: 'closing', r: L('Thank you, I feel better already just talking.', 'Terima kasih, rasa lega bila dapat bercakap.', '谢谢，说出来就觉得好多了。'), mood: 'relieved' }
    ],
    answer: {
      help: DECISION_HELP,
      decisions: { supply: 3, supply_refer: 2, refer: 1, no_supply: 0 },
      requiredAny: [['clopess', 'fluc']], requiredPts: 2,
      forbidden: [],
      points: [
        { id: 'how', pts: 2, label: L('How to use: one pessary inserted high into the vagina at night (single dose)', 'Cara guna: satu pesari dimasukkan ke dalam faraj waktu malam (dos tunggal)', '用法：晚上将一粒栓剂放入阴道深处（单次）'), p: [['\\b(night|bed ?time|before (bed|sleep)|insert\\w*|single dose|once)\\b', 2], ['\\b(malam|sebelum tidur|masukkan|sekali)\\b', 2], ['(晚上|睡前|放入|塞入|一次)', 2]] },
        { id: 'condom', pts: 2, label: L('Warns that the pessary can damage latex condoms, so use extra precautions', 'Beri amaran pesari boleh merosakkan kondom lateks', '提醒栓剂可损坏乳胶避孕套'), p: [['\\b(condoms?|latex)\\b', 2], ['\\b(kondom|lateks)\\b', 2], ['(避孕套|安全套|乳胶)', 2]] },
        { id: 'return', pts: 2, label: L('See a doctor if not improving, if symptoms recur, or if there is pain, fever or abnormal discharge', 'Jumpa doktor jika tidak sembuh, berulang, atau ada sakit/demam/keputihan luar biasa', '若无好转、复发或有疼痛、发烧、异常分泌物应看医生'), p: [['\\b(doctor|clinic|not (better|improv\\w*)|no improvement|come back|return|recur\\w*)\\b', 2], ['\\b(doktor|klinik|tak (baik|sembuh)|berulang|datang semula)\\b', 2], ['(医生|诊所|没好|复发|回来)', 2]] }
      ]
    },
    model: L('Symptoms match vulvovaginal candidiasis: itch, soreness, thick white non-offensive discharge, the same as a previously diagnosed episode. She is not pregnant, has no abdominal pain, fever or abnormal bleeding, and is not diabetic (recent antibiotics noted). Supply clotrimazole 500 mg vaginal pessary as a single dose inserted at night (clotrimazole 1% cream can be added for external itch; a single oral dose of fluconazole 150 mg is an alternative as she is not pregnant). Counsel that the pessary can damage latex condoms, so take extra precautions. See a doctor if there is no improvement, if symptoms keep recurring, or if pain, fever or abnormal discharge develops.',
      'Simptom sepadan dengan kandidiasis vulvovagina: gatal, pedih, keputihan putih pekat tidak berbau, sama seperti episod yang pernah didiagnos. Tidak hamil, tiada sakit perut, demam atau pendarahan luar biasa, bukan diabetes (baru habis antibiotik). Bekal pesari clotrimazole 500 mg dos tunggal waktu malam (krim clotrimazole 1% boleh ditambah untuk gatal luar; satu dos oral fluconazole 150 mg ialah alternatif kerana tidak hamil). Kaunseling: pesari boleh merosakkan kondom lateks. Jumpa doktor jika tiada perubahan, berulang, atau ada sakit, demam atau keputihan luar biasa.',
      '症状符合外阴阴道念珠菌病：瘙痒、刺痛、白色稠厚无异味分泌物，与之前确诊的发作相同。未怀孕，无腹痛、发烧或异常出血，无糖尿病（近期用过抗生素）。可供应克霉唑500 mg阴道栓剂，单次晚上放入（可加克霉唑1%乳膏治外阴瘙痒；因未怀孕，单次口服氟康唑150 mg亦可作替代）。提醒：栓剂可损坏乳胶避孕套。若无好转、反复发作，或出现疼痛、发烧、异常分泌物，应看医生。'),
    explain: [
      { t: L('Clotrimazole 500 mg vaginal pessary is used as a single dose inserted at night for vulvovaginal candidiasis; partner treatment is not routinely needed.', 'Pesari faraj clotrimazole 500 mg digunakan sebagai dos tunggal waktu malam untuk kandidiasis vulvovagina; rawatan pasangan tidak diperlukan secara rutin.', '克霉唑500 mg阴道栓剂单次晚上使用治疗外阴阴道念珠菌病；伴侣一般无需治疗。'), r: ['scot-thrush', 'hse-thrush'] },
      { t: L('A single oral dose of fluconazole 150 mg is an alternative for uncomplicated vaginal candidiasis in non-pregnant adults (the UK product information covers ages 16–60). It is not recommended in pregnancy, where topical azoles are used instead.', 'Satu dos oral fluconazole 150 mg ialah alternatif untuk kandidiasis faraj tanpa komplikasi pada orang dewasa yang tidak hamil (maklumat produk UK merangkumi umur 16–60). Ia tidak disyorkan semasa hamil; azol topikal digunakan.', '单次口服氟康唑150 mg可作为非孕成人无并发症阴道念珠菌病的替代方案（英国产品说明适用于16–60岁）。孕期不推荐，应改用外用唑类。'), r: ['cdc-vvc', 'emc-fluc'] },
      { t: L('Clotrimazole pessaries can damage latex condoms and diaphragms, so extra contraceptive precautions are advised.', 'Pesari clotrimazole boleh merosakkan kondom dan diafragma lateks; langkah tambahan disyorkan.', '克霉唑栓剂可损坏乳胶避孕套和子宫帽，建议采取额外避孕措施。'), r: ['hse-thrush', 'pj-thrush'] }
    ],
    refs: ['scot-thrush', 'hse-thrush', 'pj-thrush', 'cdc-vvc', 'emc-fluc']
  });

  /* ---------- 4 ---------- */
  PS.cases.push({
    id: 's3-04', station: 3, difficulty: 2, uncommon: false,
    title: L('Uncle Wong wants a decongestant', 'Uncle Wong mahu dekongestan', '黄伯要通鼻塞的药'),
    condition: 'Common cold, uncontrolled hypertension', ageGroup: 'elderly',
    setting: L('Farmasi Sejahtera, Taman Bayu', 'Farmasi Sejahtera, Taman Bayu', 'Taman Bayu的Sejahtera药房'),
    role: 'patient',
    person: { name: 'Mr Wong Kah Meng', age: 66, sex: 'M', ethnicity: 'Chinese', lang: 'zh',
      accent: L('Cantonese-accented Mandarin, direct, a bit impatient.', 'Mandarin loghat Kantonis, terus terang, sedikit tidak sabar.', '广东腔华语，直接，有点急。'),
      look: { sex: 'M', age: 66, skin: 'light', hair: 'side', hairColor: 'grey', glasses: true, shirt: '#4a6f8a' },
      persona: L('Retired mechanic. Wants "that strong cold tablet with pseudoephedrine" that worked before. Ran out of his BP pills last week.', 'Pesara mekanik. Mahu "pil selesema kuat dengan pseudoephedrine". Ubat darah tinggi habis minggu lepas.', '退休修车师傅。要“含伪麻黄碱的强效感冒药”。上星期降压药吃完了。') },
    brief: L('You are the pharmacist at a community pharmacy. An elderly man asks for a cold tablet containing pseudoephedrine for his blocked nose. Assess him, decide whether it is safe to supply, pick suitable products from the shelf, and counsel or refer as appropriate.',
      'Anda ahli farmasi di farmasi komuniti. Seorang lelaki warga emas meminta pil selesema mengandungi pseudoephedrine untuk hidung tersumbat. Nilai, putuskan sama ada selamat dibekal, pilih produk sesuai, dan beri kaunseling atau rujuk.',
      '你是社区药房药剂师。一位老先生要含伪麻黄碱的感冒药治鼻塞。请评估是否可以安全供药，从药架挑选合适产品，并辅导或转介。'),
    opening: L('Give me that strong cold tablet, the one with pseudoephedrine. My nose is totally blocked.', 'Bagi pil selesema yang kuat tu, yang ada pseudoephedrine. Hidung saya tersumbat habis.', '给我那个很强的感冒药，有伪麻黄碱的那种。我鼻子完全塞住了。'),
    mood: 'annoyed',
    docs: [],
    topics: [
      { id: 'greet', r: L('Hello.', 'Hello.', '你好。') },
      { id: 'who_for', key: true, r: L('For me lah.', 'Untuk saya.', '我自己用啦。') },
      { id: 'symptoms', key: true, r: L('Blocked nose, runny nose, a little sore throat. Can\'t sleep at night.', 'Hidung tersumbat, hingus, tekak sakit sikit. Malam tak boleh tidur.', '鼻塞、流鼻涕、喉咙有点痛，晚上睡不着。') },
      { id: 'nasal', r: L('Very blocked, both sides. Clear mucus.', 'Tersumbat teruk, dua-dua belah. Hingus jernih.', '两边都很塞，鼻涕是清的。') },
      { id: 'onset_duration', key: true, r: L('Three days.', 'Tiga hari.', '三天。') },
      { id: 'fever', r: L('No fever.', 'Tak demam.', '没发烧。') },
      { id: 'conditions', key: true, r: L('High blood pressure, ten years already.', 'Darah tinggi, dah sepuluh tahun.', '高血压，十年了。') },
      { id: 'current_meds', key: true, r: L('Amlodipine 5 mg… but finished last week. Haven\'t gone back to the clinic.', 'Amlodipine 5 mg… tapi dah habis minggu lepas. Belum pergi klinik.', '氨氯地平5 mg……不过上星期吃完了，还没回诊所拿。'), mood: 'thinking' },
      { id: 'adherence', key: true, r: L('Ran out one week ago, lazy to queue at the clinic.', 'Habis seminggu lepas, malas beratur di klinik.', '一个星期前吃完了，懒得去诊所排队。') },
      { id: 'readings', key: true, r: L('I have a machine at home. This week it shows 160-something over 100.', 'Ada mesin di rumah. Minggu ni 160 lebih per 100.', '家里有血压计，这星期都是160多/100。'), mood: 'thinking' },
      { id: 'symptoms_extra', r: L('', '', '') },
      { id: 'tried', r: L('Drank hot water and Chinese herbal tea. Not much help.', 'Minum air panas dan teh herba cina. Tak banyak membantu.', '喝热水和凉茶，没什么用。') },
      { id: 'herbal', r: L('Only the herbal tea for the cold.', 'Teh herba untuk selesema saja.', '只有喝凉茶。') },
      { id: 'otc', r: L('No other medicine.', 'Tiada ubat lain.', '没有其他药。') },
      { id: 'allergy', r: L('No allergy.', 'Tiada alahan.', '没有过敏。') },
      { id: 'ice', r: L('Last time that tablet very effective, why can\'t I have it?', 'Dulu pil tu sangat berkesan, kenapa tak boleh?', '上次那个药很有效，为什么不能给我？'), mood: 'annoyed' },
      { id: 'understanding', r: L('Okay lah, I understand. Blood pressure is more important.', 'Okey lah, faham. Darah tinggi lagi penting.', '好啦，我明白，血压比较重要。'), mood: 'neutral' },
      { id: 'closing', r: L('Okay, tomorrow I go to the clinic. Thank you.', 'Okey, esok saya pergi klinik. Terima kasih.', '好，明天我去诊所，谢谢。'), mood: 'relieved' }
    ].filter(x => x.id !== 'symptoms_extra'),
    answer: {
      help: DECISION_HELP,
      decisions: { supply_refer: 3, refer: 2, supply: 1, no_supply: 1 },
      requiredAny: [['saline']], requiredPts: 1,
      forbidden: [
        { ids: ['pse', 'pseco'], critical: true, label: L('Supplied pseudoephedrine to a patient with uncontrolled hypertension', 'Membekal pseudoephedrine kepada pesakit darah tinggi tidak terkawal', '向高血压未控制者供应伪麻黄碱') },
        { ids: ['oxy'], critical: false, pts: -1, label: L('Supplied a decongestant nasal spray without addressing the uncontrolled BP', 'Membekal semburan dekongestan tanpa menangani tekanan darah tidak terkawal', '未处理高血压就供应减充血鼻喷剂') }
      ],
      points: [
        { id: 'why', pts: 2, label: L('Explains why pseudoephedrine is not suitable: it can raise blood pressure, and his BP is uncontrolled', 'Terangkan pseudoephedrine boleh menaikkan tekanan darah yang tidak terkawal', '解释伪麻黄碱会升高血压，而他的血压未控制'), p: [['\\b(blood pressure|bp|hypertension|pressure)\\b', 2], ['\\b(tekanan darah|darah tinggi)\\b', 2], ['(血压)', 2]] },
        { id: 'saline', pts: 1, label: L('Offers a non-decongestant option (e.g. saline nasal spray) and simple measures', 'Tawarkan pilihan bukan dekongestan (cth. semburan salin)', '提供非减充血剂选择（如生理盐水鼻喷）'), p: [['\\b(saline|salt water|sodium chloride|steam)\\b', 2], ['\\b(salin|air garam|wap)\\b', 2], ['(生理盐水|盐水|蒸气)', 2]] },
        { id: 'bp', pts: 2, label: L('Advises restarting BP treatment / seeing the clinic soon for blood pressure review', 'Nasihat jumpa klinik segera untuk ubat dan semakan tekanan darah', '建议尽快回诊所复查血压、恢复降压药'), p: [['\\b(clinic|doctor|amlodipine|restart|refill|review)\\b', 2], ['\\b(klinik|doktor|sambung|ambil ubat)\\b', 2], ['(诊所|医生|氨氯地平|拿药|复诊)', 2]] }
      ]
    },
    model: L('Common cold with nasal congestion in a 66-year-old with hypertension who ran out of amlodipine a week ago, with home BP around 160s/100. Pseudoephedrine is contraindicated in severe or uncontrolled hypertension, so do not supply it. Offer a non-decongestant option such as saline nasal spray, with simple measures. Advise him to restart his BP treatment and see the clinic promptly for a blood pressure review. Explain the reason politely, since he expects the product.',
      'Selesema biasa dengan hidung tersumbat pada lelaki 66 tahun dengan darah tinggi, ubat amlodipine habis seminggu, BP di rumah sekitar 160an/100. Pseudoephedrine dikontraindikasikan dalam hipertensi teruk atau tidak terkawal, jangan bekal. Tawarkan semburan hidung salin dan langkah mudah. Nasihat sambung ubat darah tinggi dan jumpa klinik segera. Terangkan dengan sopan.',
      '66岁高血压患者普通感冒鼻塞，氨氯地平一星期前已吃完，家中血压约160多/100。严重或未控制的高血压禁用伪麻黄碱，不应供应。提供生理盐水鼻喷剂等非减充血选择及简单措施，建议恢复降压药并尽快回诊所复查血压。礼貌解释原因。'),
    explain: [
      { t: L('Pseudoephedrine must not be used in people with severe or uncontrolled hypertension. People with high blood pressure should get advice before using any decongestant.', 'Pseudoephedrine tidak boleh digunakan oleh mereka yang mempunyai hipertensi teruk atau tidak terkawal; pesakit darah tinggi perlu mendapatkan nasihat sebelum guna dekongestan.', '严重或未控制的高血压者不得使用伪麻黄碱；高血压患者使用任何减充血剂前应先咨询。'), r: ['ema-pse', 'mhra-pse', 'nhs-pse'] },
      { t: L('For a stuffy nose in someone with high blood pressure, a saline nasal spray is a commonly suggested option.', 'Bagi hidung tersumbat pada pesakit darah tinggi, semburan hidung salin ialah pilihan yang biasa dicadangkan.', '高血压患者鼻塞时，常建议使用生理盐水鼻喷剂。'), r: ['mayo-cold', 'nhs-pse'] }
    ],
    refs: ['ema-pse', 'mhra-pse', 'nhs-pse', 'mayo-cold']
  });

  /* ---------- 5 ---------- */
  PS.cases.push({
    id: 's3-05', station: 3, difficulty: 2, uncommon: true,
    title: L('Arjun, 5, with chickenpox (carer)', 'Arjun, 5 tahun, cacar air (penjaga)', '5岁的Arjun出水痘（照顾者）'),
    condition: 'Chickenpox in a child', ageGroup: 'child',
    setting: L('Farmasi Sejahtera, Taman Bayu', 'Farmasi Sejahtera, Taman Bayu', 'Taman Bayu的Sejahtera药房'),
    role: 'carer',
    person: { name: 'Mrs Kavitha (mother of Arjun, 5 years, 18 kg)', age: 34, sex: 'F', ethnicity: 'Indian', lang: 'en',
      accent: L('Malaysian English, worried mum, talks quickly.', 'Bahasa Inggeris Malaysia, ibu yang risau, bercakap laju.', '马来西亚英语，焦急的妈妈，说话快。'),
      look: { sex: 'F', age: 34, skin: 'brown', hair: 'long', hairColor: 'black', shirt: '#3fa58a' },
      persona: L('Mother of Arjun. A friend told her ibuprofen syrup works better for fever than paracetamol.', 'Ibu Arjun. Kawan beritahu sirap ibuprofen lebih baik untuk demam.', 'Arjun的妈妈。朋友说布洛芬糖浆退烧比扑热息痛好。') },
    brief: L('You are the pharmacist at a community pharmacy. A mother asks for ibuprofen syrup for her son, who has chickenpox. Assess, decide what to supply, pick from the shelf, and counsel appropriately.',
      'Anda ahli farmasi di farmasi komuniti. Seorang ibu meminta sirap ibuprofen untuk anaknya yang menghidap cacar air. Nilai, putuskan apa yang dibekal, pilih dari rak, dan beri kaunseling.',
      '你是社区药房药剂师。一位妈妈要给出水痘的儿子买布洛芬糖浆。请评估、决定供应什么、从药架取药并辅导。'),
    opening: L('Hi, I need ibuprofen syrup for my son. He has chickenpox and fever. My friend said ibuprofen is better.', 'Hai, saya perlukan sirap ibuprofen untuk anak. Dia kena cacar air dan demam. Kawan kata ibuprofen lebih bagus.', '你好，我要给儿子买布洛芬糖浆。他出水痘还发烧，朋友说布洛芬比较好。'),
    mood: 'worried',
    docs: [],
    topics: [
      { id: 'greet', r: L('Hi.', 'Hai.', '你好。') },
      { id: 'who_for', key: true, r: L('For my son Arjun, five years old.', 'Untuk anak saya Arjun, lima tahun.', '给我儿子Arjun，五岁。') },
      { id: 'age', key: true, r: L('Five years old.', 'Lima tahun.', '五岁。') },
      { id: 'weight', key: true, r: L('Eighteen kilos, weighed at the clinic yesterday.', 'Lapan belas kilo, timbang di klinik semalam.', '18公斤，昨天在诊所量的。') },
      { id: 'symptoms', key: true, r: L('Spots all over, very itchy. Fever 38.5 last night.', 'Bintik-bintik seluruh badan, gatal sangat. Demam 38.5 malam tadi.', '全身起水泡，很痒。昨晚烧到38.5度。') },
      { id: 'onset_duration', key: true, r: L('Spots started two days ago. The GP saw him yesterday and said chickenpox.', 'Bintik mula dua hari lepas. Doktor tengok semalam, kata cacar air.', '两天前开始起疹，昨天医生看过说是水痘。') },
      { id: 'rash', r: L('Spots and blisters, some already crusting. No redness spreading around them.', 'Bintik dan lepuh, ada yang dah mula keras. Tiada kemerahan merebak.', '有疹子和水泡，有些开始结痂。周围没有红肿扩散。') },
      { id: 'fever', r: L('38.5 last night, this morning 38.', '38.5 malam tadi, pagi ni 38.', '昨晚38.5，今早38。') },
      { id: 'breathing', key: true, r: L('Breathing normal, no cough.', 'Pernafasan normal, tiada batuk.', '呼吸正常，没咳嗽。') },
      { id: 'gi', r: L('Eating less, but drinking okay. Peeing normally.', 'Makan kurang, tapi minum okey. Kencing biasa.', '吃得少，但有喝水，小便正常。') },
      { id: 'urine', r: L('Peeing normally.', 'Kencing biasa.', '小便正常。') },
      { id: 'tried', key: true, r: L('Nothing yet, I wanted to buy ibuprofen.', 'Belum lagi, saya nak beli ibuprofen.', '还没有，我想买布洛芬。') },
      { id: 'current_meds', r: L('No regular medicine.', 'Tiada ubat tetap.', '没有长期药。') },
      { id: 'conditions', key: true, r: L('Healthy boy, no asthma, no other illness.', 'Budak sihat, tiada asma, tiada penyakit lain.', '很健康，没有哮喘或其他病。') },
      { id: 'allergy', key: true, r: L('No allergy.', 'Tiada alahan.', '没有过敏。') },
      { id: 'social', r: L('My sister is pregnant and visits us often… is that a problem?', 'Adik saya mengandung dan selalu datang rumah… ada masalah ke?', '我妹妹怀孕了，常来我家……有问题吗？'), mood: 'worried' },
      { id: 'ice', r: L('I just want his fever down so he can sleep.', 'Saya cuma nak demam dia turun supaya dia boleh tidur.', '我只想让他退烧好好睡觉。') },
      { id: 'understanding', r: L('Okay, paracetamol, five mL. Not more than four times a day.', 'Okey, paracetamol, lima mL. Tak lebih empat kali sehari.', '好，扑热息痛5 mL，一天不超过四次。') },
      { id: 'closing', r: L('Thank you so much, very clear.', 'Terima kasih banyak, sangat jelas.', '非常感谢，很清楚。'), mood: 'relieved' }
    ],
    answer: {
      help: DECISION_HELP,
      decisions: { supply: 3, supply_refer: 2, refer: 1, no_supply: 0 },
      requiredAny: [['para250', 'para120']], requiredPts: 2,
      forbidden: [{ ids: ['ibususp', 'ibu200', 'mef250', 'asp300'], critical: true, label: L('Supplied an NSAID/aspirin to a child with chickenpox', 'Membekal NSAID/aspirin kepada kanak-kanak dengan cacar air', '向水痘儿童供应NSAID／阿司匹林') }],
      points: [
        { id: 'nsaid', pts: 2, label: L('Explains why to avoid ibuprofen in chickenpox (risk of severe skin/soft tissue infection)', 'Terangkan kenapa elak ibuprofen dalam cacar air', '解释水痘应避免布洛芬（严重皮肤软组织感染风险）'), p: [['\\b(infect\\w*|skin|avoid ibuprofen|not ibuprofen|no ibuprofen|nsaids?)\\b', 2], ['\\b(jangkitan|kulit|elak ibuprofen)\\b', 2], ['(感染|皮肤|避免布洛芬|不要布洛芬)', 2]] },
        { id: 'dose', pts: 2, label: L('Paracetamol dose by weight (~15 mg/kg; e.g. 5 mL of 250 mg/5 mL), every 4–6 h, max 4 doses in 24 h', 'Dos paracetamol mengikut berat (~15 mg/kg), setiap 4–6 jam, maks 4 dos/24 jam', '按体重给扑热息痛（约15 mg/kg），每4–6小时，24小时内最多4次'), p: [['\\b(5 ?ml|11 ?ml|15 ?mg|250 ?mg|270 ?mg|every (4|6|four|six)|4 ?- ?6|four times|4 times|max\\w*)\\b', 2], ['\\b(setiap (4|6|empat|enam) jam|empat kali|maksimum)\\b', 2], ['(5毫升|每(4|6|四|六)小时|最多4次|四次)', 2]] },
        { id: 'school', pts: 1, label: L('Keep him home until all spots have crusted over (usually about 5 days)', 'Duduk di rumah sehingga semua bintik keras (biasanya ~5 hari)', '所有水痘结痂前留在家（通常约5天）'), p: [['\\b(school|kindergarten|tadika|crust\\w*|scab\\w*|stay (at )?home)\\b', 2], ['\\b(sekolah|tadika|keras|kering|duduk rumah)\\b', 2], ['(上学|幼儿园|结痂|留在家)', 2]] },
        { id: 'warn', pts: 2, label: L('Seek medical help urgently if skin around blisters becomes red, hot and painful, or signs of dehydration', 'Dapatkan rawatan segera jika kulit sekitar lepuh merah, panas dan sakit, atau tanda dehidrasi', '若水泡周围皮肤红热痛或有脱水迹象须立即求医'), p: [['\\b(red|hot|painful|dehydrat\\w*|not drinking|fewer wet|drowsy)\\b', 2], ['\\b(merah|panas|dehidrasi|tak minum)\\b', 2], ['(红|热|脱水|不喝水)', 2]] },
        { id: 'pregnant', pts: 1, label: L('Advises the pregnant sister to avoid contact and seek advice urgently if exposed', 'Nasihat adik yang hamil elak bersentuhan dan dapatkan nasihat segera', '建议怀孕的妹妹避免接触，若已接触尽快咨询医生'), p: [['\\b(pregnan\\w*|sister)\\b', 2], ['\\b(hamil|mengandung|adik)\\b', 2], ['(怀孕|妹妹)', 2]] }
      ]
    },
    model: L('Arjun, 5 years, 18 kg, with chickenpox diagnosed by a GP: fever, itchy spots, breathing normal, drinking and passing urine normally. Avoid ibuprofen (NSAIDs) in chickenpox because of a possible increased risk of severe skin and soft tissue infection. Supply paracetamol 250 mg/5 mL: about 15 mg/kg, so 5 mL (250 mg) every 4–6 hours when needed, no more than 4 doses in 24 hours. Keep him home until all spots have crusted (usually about 5 days). Seek help urgently if the skin around the blisters becomes red, hot and painful, or if he shows signs of dehydration. Advise the pregnant sister to avoid contact and seek advice promptly if exposed.',
      'Arjun, 5 tahun, 18 kg, cacar air disahkan doktor: demam, bintik gatal, pernafasan normal, minum dan kencing biasa. Elak ibuprofen (NSAID) dalam cacar air kerana mungkin meningkatkan risiko jangkitan kulit dan tisu lembut yang teruk. Bekal paracetamol 250 mg/5 mL: ~15 mg/kg, jadi 5 mL (250 mg) setiap 4–6 jam bila perlu, tidak lebih 4 dos dalam 24 jam. Duduk di rumah sehingga semua bintik keras (~5 hari). Dapatkan rawatan segera jika kulit sekitar lepuh merah, panas dan sakit, atau ada tanda dehidrasi. Nasihat adik yang hamil supaya elak bersentuhan dan dapatkan nasihat jika terdedah.',
      'Arjun，5岁，18公斤，医生确诊水痘：发烧、瘙痒疹子、呼吸正常、饮水和小便正常。水痘应避免布洛芬（NSAID），因可能增加严重皮肤软组织感染风险。供应扑热息痛250 mg/5 mL：约15 mg/kg，即需要时每4–6小时5 mL（250 mg），24小时内不超过4次。所有疹子结痂前留在家（通常约5天）。若水泡周围皮肤红、热、痛或有脱水迹象，须立即求医。建议怀孕的妹妹避免接触，若已接触尽快咨询。'),
    explain: [
      { t: L('NSAIDs such as ibuprofen are avoided in children with chickenpox because they may increase the risk of severe skin and soft tissue infections (e.g. invasive streptococcal). Paracetamol can be used for pain and fever.', 'NSAID seperti ibuprofen dielakkan pada kanak-kanak dengan cacar air kerana mungkin meningkatkan risiko jangkitan kulit dan tisu lembut yang teruk. Paracetamol boleh digunakan untuk sakit dan demam.', '水痘儿童应避免布洛芬等NSAID，因可能增加严重皮肤软组织感染（如侵袭性链球菌）风险；可用扑热息痛止痛退烧。'), r: ['npa-chickenpox', 'bestbets-chickenpox'] },
      { t: L('Paracetamol for children is dosed at about 15 mg/kg per dose, no more than 4 doses in 24 hours.', 'Paracetamol untuk kanak-kanak didoskan ~15 mg/kg setiap dos, tidak lebih 4 dos dalam 24 jam.', '儿童扑热息痛每次约15 mg/kg，24小时内不超过4次。'), r: ['healthdirect-para', 'borders-para'] },
      { t: L('Children should stay off school or nursery until all spots have crusted over (usually about 5 days). Get urgent advice if the skin around blisters is red, hot and painful, or if the child shows signs of dehydration. Pregnant contacts should seek advice.', 'Kanak-kanak perlu duduk di rumah sehingga semua bintik keras (~5 hari). Dapatkan nasihat segera jika kulit sekitar lepuh merah, panas dan sakit, atau tanda dehidrasi. Kenalan yang hamil perlu mendapatkan nasihat.', '所有疹子结痂前（通常约5天）不应上学。若水泡周围皮肤红热痛或有脱水迹象须紧急求助；接触过的孕妇应寻求医疗建议。'), r: ['nhs-chickenpox', 'npa-chickenpox'] }
    ],
    refs: ['npa-chickenpox', 'bestbets-chickenpox', 'healthdirect-para', 'borders-para', 'nhs-chickenpox']
  });
})();
