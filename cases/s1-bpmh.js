/* Station 1: Best Possible Medication History (hospital ward). Fictional patients. */
window.PS = window.PS || {};
PS.cases = PS.cases || [];
(function () {
  const L = (en, ms, zh) => ({ en, ms, zh });
  const BPMH_EXPLAIN = [
    { t: L('A BPMH is built from at least two sources: a structured patient or carer interview plus another source such as clinic records, the medicines themselves or the GP letter. One source alone is not enough.',
      'BPMH dibina daripada sekurang-kurangnya dua sumber: temu bual berstruktur dengan pesakit atau penjaga serta sumber lain seperti rekod klinik, ubat itu sendiri atau surat doktor. Satu sumber sahaja tidak mencukupi.',
      'BPMH至少需要两个来源：与病人或照顾者的结构化访谈，加上诊所记录、药物本身或医生信件等另一来源。单一来源不够。'), r: ['who-h5s', 'acsqhc-h5s'] },
    { t: L('Ask specifically about medicines people often forget to mention: over-the-counter products, supplements, herbal or traditional products, and how each medicine is actually taken. Document allergies and what the reaction was.',
      'Tanya secara khusus tentang ubat yang sering terlupa disebut: ubat tanpa preskripsi, makanan tambahan, produk herba atau tradisional, dan bagaimana setiap ubat sebenarnya diambil. Dokumentasikan alahan dan reaksinya.',
      '要专门询问病人常忘记提的药：非处方药、保健品、草药或传统药，以及每种药实际怎么吃。记录过敏史及反应。'), r: ['who-h5s', 'acsqhc-h5s'] },
    { t: L('Differences between what the patient actually takes and the records are documented and communicated to the medical team so they can be reconciled, not silently corrected.',
      'Perbezaan antara apa yang pesakit benar-benar ambil dengan rekod didokumentasikan dan dimaklumkan kepada pasukan perubatan untuk diselaraskan, bukan diperbetulkan secara senyap.',
      '病人实际用药与记录不一致之处须记录并告知医疗团队以便核对调整，而不是私自更正。'), r: ['who-h5s', 'who-h5s-sop'] }
  ];

  /* ---------- 1 ---------- */
  PS.cases.push({
    id: 's1-01', station: 1, difficulty: 1, uncommon: false,
    title: L('Madam Tan after a fall', 'Madam Tan selepas terjatuh', '跌倒入院的陈女士'),
    condition: 'T2DM, hypertension, dyslipidaemia', ageGroup: 'elderly',
    setting: L('Medical ward, Hospital Seri Mutiara', 'Wad perubatan, Hospital Seri Mutiara', 'Seri Mutiara医院内科病房'),
    role: 'patient',
    person: { name: 'Madam Tan Ah Moi', age: 72, sex: 'F', ethnicity: 'Chinese', lang: 'zh',
      accent: L('Speaks Mandarin with some Hokkien words; calls tablets "药丸"; polite but a little hard of hearing.', 'Bertutur Mandarin bercampur sedikit Hokkien; agak kurang pendengaran.', '说华语夹杂一些福建话；有点耳背，很客气。'),
      look: { sex: 'F', age: 72, skin: 'light', hair: 'bob', hairColor: 'grey', glasses: true, shirt: '#8e6bb3' },
      persona: L('Retired hawker, lives with her daughter who works night shifts. Worried about her hip. Not keen to admit she stopped a medicine herself.', 'Bekas penjaja, tinggal dengan anak perempuan yang bekerja syif malam. Risau tentang pinggulnya. Segan mengaku dia berhenti ubat sendiri.', '退休小贩，与上夜班的女儿同住。担心髋部，不太愿意承认自己停过药。') },
    brief: L('You are the ward pharmacist. Madam Tan, 72, was admitted this morning after a fall at home. Obtain a best possible medication history (BPMH) and document it in the answer tab, including allergies and any discrepancies. Her Klinik Kesihatan medication record is in Documents.',
      'Anda ialah pegawai farmasi wad. Madam Tan, 72 tahun, dimasukkan pagi ini selepas terjatuh di rumah. Dapatkan sejarah ubat terbaik (BPMH) dan dokumentasikan dalam tab jawapan, termasuk alahan dan sebarang percanggahan. Rekod ubat Klinik Kesihatan beliau ada dalam Dokumen.',
      '你是病房药剂师。72岁的陈女士今早在家跌倒入院。请采集最佳用药史（BPMH）并在答题页记录，包括过敏史和任何不一致之处。她的卫生诊所用药记录在“资料”中。'),
    opening: L('Hello… you are from the pharmacy ah? My hip very pain.', 'Hello… awak dari farmasi ke? Pinggul saya sakit sangat.', '你好……你是药房的哦？我的屁股（髋）很痛。'),
    mood: 'pain',
    docs: [{ title: L('Klinik Kesihatan medication record (blue book)', 'Rekod ubat Klinik Kesihatan (buku biru)', '卫生诊所用药记录（蓝本）'), kind: 'table',
      head: ['Medicine', 'Dose', 'Frequency', 'Last supplied'],
      rows: [['Metformin', '500 mg', 'BD', '3 weeks ago'], ['Amlodipine', '10 mg', 'OD', '3 weeks ago'], ['Simvastatin', '20 mg', 'ON', '3 weeks ago']],
      note: L('Allergy: NKDA (no known drug allergy)', 'Alahan: NKDA (tiada alahan ubat diketahui)', '过敏：NKDA（无已知药物过敏）') }],
    topics: [
      { id: 'greet', r: L('Hello, hello.', 'Hello, hello.', '你好你好。') },
      { id: 'identity', r: L('My name Tan Ah Moi. Seventy-two years old already.', 'Nama saya Tan Ah Moi. Dah 72 tahun.', '我叫陈亚妹，七十二岁了。') },
      { id: 'consent', r: L('Okay, you ask lah.', 'Boleh, tanyalah.', '好，你问吧。'), mood: 'neutral' },
      { id: 'complaint', r: L('This morning I fell in the toilet. A bit dizzy, then fell down.', 'Pagi tadi saya jatuh dalam tandas. Pening sikit, terus jatuh.', '早上在厕所跌倒，有点头晕，就倒了。') },
      { id: 'conditions', r: L('I got diabetes, high blood pressure, and cholesterol.', 'Saya ada kencing manis, darah tinggi dan kolesterol.', '我有糖尿病、高血压，还有胆固醇高。') },
      { id: 'current_meds', key: true, r: L('Got three medicines from the clinic, all written in this blue book. Sugar one, pressure one, and one cholesterol one at night.', 'Ada tiga ubat dari klinik, semua tulis dalam buku biru ni. Ubat gula, ubat darah tinggi, dan satu ubat kolesterol waktu malam.', '诊所给三种药，都写在这本蓝本里。糖尿病的、血压的，还有一种晚上吃的胆固醇药。') },
      { id: 'how_take', key: true, entity: ['metformin', 'sugar', 'diabetes', 'gula', 'kencing manis', '糖', '二甲双胍'], r: L('The sugar one, the white one… I only eat one in the morning. Night time I always forget, so only morning.', 'Ubat gula, yang putih tu… saya makan satu pagi saja. Malam selalu lupa, jadi pagi saja.', '糖尿病那个白色的……我只有早上吃一粒。晚上常常忘记，所以只吃早上。'), mood: 'thinking' },
      { id: 'how_take', entity: ['amlodipine', 'pressure', 'darah tinggi', 'tekanan', '血压'], r: L('Pressure medicine, one every morning. That one I never miss.', 'Ubat darah tinggi, satu setiap pagi. Yang itu saya tak pernah tinggal.', '血压药每天早上一粒，这个我从来没漏。') },
      { id: 'how_take', entity: ['simvastatin', 'cholesterol', 'kolesterol', 'night', 'malam', '胆固醇', '晚上', '睡前'], r: L('The cholesterol one… actually I stopped two months ago. After eating, my legs ache, so I stopped. I never tell the doctor.', 'Ubat kolesterol tu… sebenarnya saya dah berhenti dua bulan lepas. Lepas makan, kaki rasa lenguh, jadi saya berhenti. Tak bagitau doktor.', '那个胆固醇药……其实我两个月前停了。吃了脚会酸痛，就停了，没跟医生讲。'), mood: 'worried' },
      { id: 'how_take', r: L('Sugar medicine one in the morning, pressure medicine one in the morning. The cholesterol one I stopped already.', 'Ubat gula satu pagi, ubat darah tinggi satu pagi. Ubat kolesterol dah berhenti.', '糖尿病药早上一粒，血压药早上一粒。胆固醇药已经停了。') },
      { id: 'adherence', key: true, r: L('Night time sugar tablet I always forget. The cholesterol one I stopped myself. Pressure one okay.', 'Ubat gula waktu malam selalu lupa. Ubat kolesterol saya berhenti sendiri. Ubat darah tinggi okey.', '晚上的糖尿病药常常忘记。胆固醇药是我自己停的。血压药没问题。'), mood: 'worried' },
      { id: 'adr', r: L('The cholesterol medicine made my legs ache. After I stopped, a bit better.', 'Ubat kolesterol buat kaki saya lenguh. Lepas berhenti, rasa lebih baik sikit.', '胆固醇药让我脚酸痛，停了以后好一点。') },
      { id: 'otc', key: true, r: L('Oh, I buy glucosamine from the pharmacy for my knee. One tablet every day.', 'Oh, saya beli glucosamine di farmasi untuk lutut. Satu biji setiap hari.', '哦，我在药房买葡萄糖胺，吃膝盖的，每天一粒。') },
      { id: 'herbal', key: true, r: L('Glucosamine count or not? Other than that, no Chinese medicine, no herbs.', 'Glucosamine kira tak? Selain itu, tiada ubat cina, tiada herba.', '葡萄糖胺算吗？除了这个，没有吃中药，没有草药。') },
      { id: 'allergy', key: true, r: L('Got! Long time ago, injection penicillin, whole body red rash. Very long ago already.', 'Ada! Dulu-dulu, cucuk penisilin, satu badan naik ruam merah. Dah lama dulu.', '有！很多年前打盘尼西林，全身起红疹。很久以前了。'), mood: 'worried' },
      { id: 'last_dose', key: true, r: L('This morning seven o\'clock, I took the pressure one and the sugar one.', 'Pagi tadi pukul tujuh, saya makan ubat darah tinggi dan ubat gula.', '今天早上七点吃了血压药和糖尿病药。') },
      { id: 'records', key: true, r: L('This blue book is from the clinic. The glucosamine bottle is at home, my daughter can bring later.', 'Buku biru ni dari klinik. Botol glucosamine ada di rumah, anak saya boleh bawa nanti.', '这本蓝本是诊所的。葡萄糖胺的瓶子在家，女儿等下可以带来。') },
      { id: 'source', r: L('Klinik Kesihatan Taman Bayu. Every month I go take medicine.', 'Klinik Kesihatan Taman Bayu. Setiap bulan saya pergi ambil ubat.', '在Taman Bayu卫生诊所，每个月去拿药。') },
      { id: 'social', r: L('I stay with my daughter. She reminds me, but at night she works.', 'Saya tinggal dengan anak perempuan. Dia ingatkan saya, tapi malam dia kerja.', '我和女儿住，她会提醒我，但晚上她上班。') },
      { id: 'smoking', r: L('No, no smoking.', 'Tak, tak merokok.', '不抽烟。') },
      { id: 'alcohol', r: L('No drinking.', 'Tak minum arak.', '不喝酒。') },
      { id: 'age', r: L('Seventy-two.', 'Tujuh puluh dua.', '七十二岁。') },
      { id: 'pain', r: L('My hip very pain when I move.', 'Pinggul sakit sangat bila bergerak.', '一动屁股（髋）就很痛。'), mood: 'pain' },
      { id: 'closing', r: L('No more already. Thank you ah, girl.', 'Tak ada lagi. Terima kasih ya.', '没有了，谢谢你啊。'), mood: 'relieved' }
    ],
    answer: {
      meds: [
        { key: 'metformin', names: ['metformin'], dose: [500], freq: 'BD', status: 'different', why: L('Takes only the morning dose (misses night dose)', 'Ambil dos pagi sahaja', '只吃早上一次') },
        { key: 'amlodipine', names: ['amlodipine'], dose: [10], freq: 'OD', status: 'taking' },
        { key: 'simvastatin', names: ['simvastatin'], dose: [20], freq: 'ON', status: 'stopped', why: L('Self-stopped 2 months ago due to leg aches', 'Berhenti sendiri 2 bulan lalu kerana kaki lenguh', '两个月前因脚酸痛自行停药') },
        { key: 'glucosamine', names: ['glucosamine', '葡萄糖胺'], dose: null, freq: 'OD', status: 'new', why: L('OTC supplement not in clinic record; strength to confirm from bottle', 'Suplemen OTC tiada dalam rekod; kekuatan perlu disahkan', '非处方补充品未在记录中；剂量需看瓶子确认') }
      ],
      allergy: { has: true, names: ['penicillin', 'penisilin', '盘尼西林', '青霉素'], reaction: L('Generalised rash', 'Ruam seluruh badan', '全身红疹'), note: L('Clinic record says NKDA: this discrepancy must be flagged.', 'Rekod klinik tulis NKDA: percanggahan ini mesti dimaklumkan.', '诊所记录写NKDA：此不一致必须报告。') }
    },
    model: L('BPMH (sources: patient interview + KK record): Metformin 500 mg BD, taking the morning dose only. Amlodipine 10 mg OD, taking as recorded, last dose 7 am today. Simvastatin 20 mg ON, self-stopped about 2 months ago because of leg aches (not told to the doctor). Glucosamine 1 tablet daily (OTC), strength to confirm from the bottle the daughter will bring. Allergy: penicillin, generalised rash (the KK record says NKDA, so update and flag it). Flag to the team: missed metformin evening doses, stopped simvastatin with reported muscle symptoms, and the allergy discrepancy.',
      'BPMH (sumber: temu bual pesakit + rekod KK): Metformin 500 mg BD, ambil dos pagi sahaja. Amlodipine 10 mg OD, diambil seperti rekod, dos terakhir 7 pagi tadi. Simvastatin 20 mg ON, berhenti sendiri ~2 bulan lalu kerana kaki lenguh. Glucosamine 1 biji sehari (OTC), kekuatan perlu disahkan. Alahan: penisilin, ruam seluruh badan (rekod KK tulis NKDA, perlu dikemas kini dan dimaklumkan). Maklumkan pasukan: dos metformin malam tertinggal, simvastatin dihentikan dengan simptom otot, dan percanggahan alahan.',
      'BPMH（来源：病人访谈＋卫生诊所记录）：二甲双胍500 mg BD，只吃早上一次。氨氯地平10 mg OD，按记录服用，最后一次今早7点。辛伐他汀20 mg ON，约两个月前因脚酸痛自行停药（未告知医生）。葡萄糖胺每日一粒（非处方），剂量待确认。过敏：青霉素，全身红疹（诊所记录写NKDA，需更新并报告）。告知团队：二甲双胍晚剂漏服、辛伐他汀因肌肉症状停用、过敏记录不一致。'),
    explain: BPMH_EXPLAIN,
    refs: ['who-h5s', 'who-h5s-sop', 'acsqhc-h5s']
  });

  /* ---------- 2 ---------- */
  PS.cases.push({
    id: 's1-02', station: 1, difficulty: 2, uncommon: false,
    title: L('Encik Ahmad with pneumonia', 'Encik Ahmad dengan pneumonia', '患肺炎的Ahmad先生'),
    condition: 'Hypertension, gout, knee osteoarthritis', ageGroup: 'middle',
    setting: L('Medical ward, Hospital Seri Mutiara', 'Wad perubatan, Hospital Seri Mutiara', 'Seri Mutiara医院内科病房'),
    role: 'patient',
    person: { name: 'Encik Ahmad bin Ismail', age: 58, sex: 'M', ethnicity: 'Malay', lang: 'ms',
      accent: L('Speaks Malay with a Kedah lilt; friendly, jokes a lot, a little breathless.', 'Loghat utara (Kedah); peramah, suka bergurau, sedikit semput.', '说北马（吉打）口音马来语；友善爱开玩笑，有点喘。'),
      look: { sex: 'M', age: 58, skin: 'tan', hair: 'short', hairColor: 'dark', moustache: true, songkok: false, shirt: '#3f8f6b' },
      persona: L('Lorry driver. Sees a private GP for blood pressure and gout. Buys his own "knee medicine" from a pharmacy near the depot and drinks a herbal coffee daily.', 'Pemandu lori. Berjumpa doktor swasta untuk darah tinggi dan gout. Beli sendiri "ubat lutut" di farmasi dekat depot dan minum kopi herba setiap hari.', '罗里司机。在私人诊所看高血压和痛风。自己在车站附近药房买“膝盖药”，每天喝草药咖啡。') },
    brief: L('You are the ward pharmacist. Encik Ahmad, 58, was admitted last night with community-acquired pneumonia. Obtain a BPMH and document it in the answer tab, including allergies and any discrepancies. His private GP referral letter is in Documents.',
      'Anda ialah pegawai farmasi wad. Encik Ahmad, 58 tahun, dimasukkan malam tadi dengan pneumonia. Dapatkan BPMH dan dokumentasikan dalam tab jawapan, termasuk alahan dan percanggahan. Surat rujukan doktor swasta ada dalam Dokumen.',
      '你是病房药剂师。58岁的Ahmad先生昨晚因社区获得性肺炎入院。请采集BPMH并在答题页记录，包括过敏史和不一致之处。私人医生转介信在“资料”中。'),
    opening: L('Assalamualaikum. Ha, you want to ask about my medicines?','Assalamualaikum. Ha, nak tanya pasal ubat ke?', 'Assalamualaikum。哈，要问药的事吗？'),
    mood: 'neutral',
    docs: [{ title: L('Referral letter: Klinik Dr Lim (private GP), dated 2 months ago', 'Surat rujukan: Klinik Dr Lim (swasta), bertarikh 2 bulan lalu', '转介信：林医生诊所（私人），两个月前'), kind: 'table',
      head: ['Medicine', 'Dose', 'Frequency'],
      rows: [['Perindopril', '4 mg', 'OD'], ['Amlodipine', '5 mg', 'OD'], ['Allopurinol', '300 mg', 'OD']],
      note: L('Allergy: not stated', 'Alahan: tidak dinyatakan', '过敏：未注明') }],
    topics: [
      { id: 'greet', r: L('Waalaikumsalam. Yes, yes, come.', 'Waalaikumsalam. Ya, ya, mari.', 'Waalaikumsalam，来来。') },
      { id: 'identity', r: L('Ahmad bin Ismail. Fifty-eight this year.', 'Ahmad bin Ismail. Tahun ni 58.', 'Ahmad bin Ismail，今年58岁。') },
      { id: 'consent', r: L('Boleh, boleh. Ask anything.', 'Boleh, boleh. Tanyalah apa-apa.', '可以可以，随便问。') },
      { id: 'complaint', r: L('Fever and cough for a week, then breathless. Doctor said lung infection.', 'Demam dan batuk seminggu, lepas tu semput. Doktor kata jangkitan paru-paru.', '发烧咳嗽一个星期，然后喘。医生说肺部感染。') },
      { id: 'conditions', r: L('High blood pressure and gout. Also my knees, worn out from driving lorry.', 'Darah tinggi dengan gout. Lutut pun dah haus sebab bawa lori.', '高血压和痛风。膝盖也坏了，开罗里开的。') },
      { id: 'current_meds', key: true, r: L('Blood pressure two kinds and the gout one, from Dr Lim\'s clinic. Every morning.', 'Ubat darah tinggi dua jenis dan ubat gout, dari Klinik Dr Lim. Setiap pagi.', '两种血压药和一种痛风药，林医生诊所开的，每天早上吃。') },
      { id: 'how_take', key: true, entity: ['perindopril', 'pressure', 'darah tinggi', 'tekanan', '血压', 'coversyl'], r: L('Last month Dr Lim changed the pressure one, the bigger tablet now. Here, the new box: Perindopril 8 mg, one every morning.', 'Bulan lepas Dr Lim tukar ubat darah tinggi, biji besar sekarang. Ni kotak baru: Perindopril 8 mg, satu setiap pagi.', '上个月林医生换了血压药，现在是大颗的。你看新盒子：培哚普利8 mg，每天早上一粒。'), mood: 'thinking' },
      { id: 'how_take', entity: ['amlodipine', 'putih kecil', 'small'], r: L('Amlodipine, one every morning, same as before.', 'Amlodipine, satu setiap pagi, sama macam dulu.', '氨氯地平每天早上一粒，跟以前一样。') },
      { id: 'how_take', entity: ['allopurinol', 'gout', '痛风'], r: L('Gout medicine one every morning. Since taking it, no more attack.', 'Ubat gout satu setiap pagi. Sejak makan, tak ada serangan lagi.', '痛风药每天早上一粒，吃了以后没再发作。') },
      { id: 'how_take', entity: ['knee', 'lutut', 'diclofenac', 'pain', 'sakit', '膝盖', '止痛'], r: L('The knee one, Diclofenac 50 mg. When knee pain, I eat one, sometimes two. Maybe three, four days a week.', 'Ubat lutut tu, Diclofenac 50 mg. Bila lutut sakit, makan satu, kadang dua. Mungkin tiga empat hari seminggu.', '膝盖那个，双氯芬酸50 mg。膝盖痛就吃一粒，有时两粒。一个星期大概三四天。') },
      { id: 'how_take', r: L('All the clinic ones one tablet every morning. The pressure one now is 8 mg.', 'Semua ubat klinik satu biji setiap pagi. Ubat darah tinggi sekarang 8 mg.', '诊所的药都是每天早上一粒。血压药现在是8 mg。') },
      { id: 'adherence', key: true, r: L('Every morning I take, never miss. Wife puts in the box for me.', 'Setiap pagi saya makan, tak pernah tinggal. Isteri letak dalam kotak.', '每天早上都吃，没漏过。老婆帮我放药盒。') },
      { id: 'otc', key: true, r: L('Ah yes, the knee medicine I buy myself at the pharmacy near the depot. Diclofenac 50 mg. When the knee pain I take one, sometimes two, maybe three, four days a week.', 'Ha ya, ubat lutut saya beli sendiri di farmasi dekat depot. Diclofenac 50 mg. Bila lutut sakit makan satu, kadang dua, tiga empat hari seminggu.', '啊对，膝盖药是我自己在车站附近药房买的，双氯芬酸50 mg。膝盖痛就吃一粒，有时两粒，一星期三四天。'), mood: 'thinking' },
      { id: 'herbal', key: true, r: L('Every morning I drink kopi tongkat ali, the sachet one. For energy lah, haha.', 'Setiap pagi minum kopi tongkat ali, yang sachet tu. Untuk tenaga, haha.', '每天早上喝东革阿里咖啡，三合一那种。提神啦，哈哈。'), mood: 'happy' },
      { id: 'allergy', key: true, r: L('Medicine no allergy. But prawns, I get itchy.', 'Ubat tak ada alahan. Tapi udang, saya gatal-gatal.', '药物没有过敏。但是吃虾会痒。') },
      { id: 'last_dose', key: true, r: L('Yesterday morning I took the clinic ones. The knee one, two days ago.', 'Semalam pagi saya makan ubat klinik. Ubat lutut, dua hari lepas.', '昨天早上吃了诊所的药。膝盖药是两天前吃的。') },
      { id: 'records', key: true, r: L('The letter, the doctor here has it. And this new box I brought for the pressure.', 'Surat tu doktor sini dah ada. Dan kotak baru ubat darah tinggi ni saya bawa.', '信这里的医生有了。我还带了这个新的血压药盒子。') },
      { id: 'source', r: L('Klinik Dr Lim, private, near my house. The knee one from the pharmacy at the depot.', 'Klinik Dr Lim, swasta, dekat rumah. Ubat lutut dari farmasi dekat depot.', '家附近的林医生私人诊所。膝盖药在车站那边的药房买。') },
      { id: 'smoking', r: L('Smoke, yes… half a pack a day. Trying to stop.', 'Merokok, ya… setengah kotak sehari. Tengah cuba berhenti.', '有抽……一天半包，正在试着戒。') },
      { id: 'alcohol', r: L('No, no alcohol.', 'Tak, tak minum arak.', '不喝酒。') },
      { id: 'social', r: L('Stay with my wife and two children.', 'Tinggal dengan isteri dan dua anak.', '和老婆两个孩子住。') },
      { id: 'closing', r: L('Okay, thank you. Hope can go home soon.', 'Okey, terima kasih. Harap cepat balik rumah.', '好，谢谢。希望快点回家。'), mood: 'relieved' }
    ],
    answer: {
      meds: [
        { key: 'perindopril', names: ['perindopril'], dose: [8], freq: 'OD', status: 'different', why: L('Dose increased from 4 mg to 8 mg by GP last month (new box seen); letter outdated', 'Dos dinaikkan dari 4 mg ke 8 mg bulan lepas; surat sudah lapuk', '上月由4 mg加至8 mg（见新盒），转介信已过时') },
        { key: 'amlodipine', names: ['amlodipine'], dose: [5], freq: 'OD', status: 'taking' },
        { key: 'allopurinol', names: ['allopurinol'], dose: [300], freq: 'OD', status: 'taking' },
        { key: 'diclofenac', names: ['diclofenac'], dose: [50], freq: 'PRN', status: 'new', why: L('Self-purchased NSAID, 1 to 2 tablets when needed, about 3 to 4 days a week', 'NSAID dibeli sendiri, 1–2 biji bila perlu, ~3–4 hari seminggu', '自购NSAID，需要时1–2粒，每周约3–4天') },
        { key: 'tongkatali', names: ['tongkat ali', 'tongkat', '东革阿里'], dose: null, freq: 'OD', status: 'new', why: L('Herbal coffee daily', 'Kopi herba setiap hari', '每天喝草药咖啡') }
      ],
      allergy: { has: false, names: [], note: L('No known drug allergy; food allergy to prawns (itch) is worth recording.', 'Tiada alahan ubat; alahan makanan udang (gatal) wajar direkod.', '无已知药物过敏；对虾过敏（痒）值得记录。') }
    },
    model: L('BPMH (sources: patient interview + GP letter + medicine box brought in): Perindopril 8 mg OM (the letter says 4 mg; the GP increased it last month and the box was seen). Amlodipine 5 mg OM. Allopurinol 300 mg OM. Last clinic doses yesterday morning, good adherence. Diclofenac 50 mg, 1 to 2 tablets PRN for knee pain, about 3 to 4 days a week, self-purchased, last taken 2 days ago. Tongkat ali herbal coffee daily. No known drug allergy (prawn: itch). Smoker, half a pack a day. Flag to the team: the updated perindopril dose and the regular self-purchased NSAID use.',
      'BPMH (sumber: temu bual + surat doktor + kotak ubat): Perindopril 8 mg OM (surat tulis 4 mg; dinaikkan bulan lepas). Amlodipine 5 mg OM. Allopurinol 300 mg OM. Dos terakhir semalam pagi, patuh. Diclofenac 50 mg 1–2 biji PRN untuk lutut, ~3–4 hari seminggu, dibeli sendiri, terakhir 2 hari lalu. Kopi tongkat ali setiap hari. Tiada alahan ubat (udang: gatal). Perokok setengah kotak sehari. Maklumkan pasukan: dos perindopril terkini dan penggunaan NSAID dibeli sendiri.',
      'BPMH（来源：访谈＋医生信＋带来的药盒）：培哚普利8 mg OM（信上写4 mg，上月已加量，见药盒）。氨氯地平5 mg OM。别嘌醇300 mg OM。最后一次昨早，依从性好。双氯芬酸50 mg膝痛时1–2粒，每周约3–4天，自购，两天前最后一次。每天东革阿里咖啡。无药物过敏（虾：痒）。吸烟每天半包。告知团队：培哚普利最新剂量及自购NSAID的使用。'),
    explain: BPMH_EXPLAIN,
    refs: ['who-h5s', 'who-h5s-sop', 'acsqhc-h5s']
  });

  /* ---------- 3 ---------- */
  PS.cases.push({
    id: 's1-03', station: 1, difficulty: 2, uncommon: false,
    title: L('Mr Ravi, asthma flare', 'Encik Ravi, serangan asma', 'Ravi先生哮喘发作'),
    condition: 'Asthma', ageGroup: 'middle',
    setting: L('Respiratory ward, Hospital Seri Mutiara', 'Wad respiratori, Hospital Seri Mutiara', 'Seri Mutiara医院呼吸科病房'),
    role: 'patient',
    person: { name: 'Mr Ravi a/l Subramaniam', age: 45, sex: 'M', ethnicity: 'Indian', lang: 'en',
      accent: L('Malaysian English (Manglish): "lah", "one", "already"; talks fast.', 'Bahasa Inggeris Malaysia (Manglish); bercakap laju.', '马来西亚式英语（Manglish），语速快。'),
      look: { sex: 'M', age: 45, skin: 'brown', hair: 'side', hairColor: 'black', moustache: true, shirt: '#2f6fd6' },
      persona: L('Insurance agent, busy, wants to go back to work. Thinks the "brown inhaler" is only for when he feels tight.', 'Ejen insurans, sibuk, mahu kembali bekerja. Fikir inhaler coklat hanya bila rasa sesak.', '保险经纪，很忙，想回去上班。以为“棕色吸入器”只有胸闷时才用。') },
    brief: L('You are the ward pharmacist. Mr Ravi, 45, was admitted yesterday with an acute asthma exacerbation. Obtain a BPMH and document it in the answer tab, including allergies and any discrepancies. His Klinik Kesihatan record is in Documents, and he has his inhalers with him.',
      'Anda ialah pegawai farmasi wad. Encik Ravi, 45 tahun, dimasukkan semalam kerana serangan asma akut. Dapatkan BPMH dan dokumentasikan dalam tab jawapan, termasuk alahan dan percanggahan. Rekod Klinik Kesihatan beliau ada dalam Dokumen, dan inhaler ada bersamanya.',
      '你是病房药剂师。45岁的Ravi先生昨天因急性哮喘发作入院。请采集BPMH并在答题页记录，包括过敏史和不一致之处。卫生诊所记录在“资料”中，他身边有吸入器。'),
    opening: L('Hi. Can I go back today or not? Got meeting tomorrow.', 'Hai. Hari ni boleh balik tak? Esok ada mesyuarat.', '嗨。今天可以回去吗？明天有会议。'),
    mood: 'annoyed',
    docs: [{ title: L('Klinik Kesihatan medication record', 'Rekod ubat Klinik Kesihatan', '卫生诊所用药记录'), kind: 'table',
      head: ['Medicine', 'Dose', 'Frequency'],
      rows: [['Budesonide/formoterol 160/4.5 mcg dry powder inhaler', '2 puffs', 'BD'], ['Salbutamol 100 mcg MDI', '2 puffs', 'PRN']],
      note: L('Allergy: none recorded', 'Alahan: tiada direkod', '过敏：未记录') }],
    topics: [
      { id: 'greet', r: L('Hi, hi.', 'Hai.', '嗨。') },
      { id: 'identity', r: L('Ravi Subramaniam. Forty-five.', 'Ravi Subramaniam. 45.', 'Ravi Subramaniam，45岁。') },
      { id: 'consent', r: L('Okay, but fast ah.', 'Okey, tapi cepat sikit ya.', '好，但快一点哦。'), mood: 'annoyed' },
      { id: 'complaint', r: L('Three days chest tight, wheezing, cannot sleep. Last night very bad, so came emergency.', 'Tiga hari dada ketat, berbunyi, tak boleh tidur. Semalam teruk sangat, terus pergi kecemasan.', '三天胸闷、喘鸣、睡不着。昨晚很严重就来急诊了。') },
      { id: 'conditions', r: L('Only asthma since small. Nothing else.', 'Asma sejak kecil saja. Lain tak ada.', '从小就有哮喘，没有别的。') },
      { id: 'current_meds', key: true, r: L('Two inhalers from the clinic, the brown one and the blue one. And one tablet from my private specialist.', 'Dua inhaler dari klinik, coklat dan biru. Dan satu ubat dari pakar swasta.', '诊所两个吸入器，棕色和蓝色。还有私人专科医生开的一种药片。') },
      { id: 'how_take', key: true, entity: ['brown', 'budesonide', 'formoterol', 'symbicort', 'coklat', '棕色', 'preventer', 'controller'], r: L('The brown one I use only when chest tight lah, maybe once a day, two puffs. When okay I don\'t use.', 'Yang coklat saya guna bila dada ketat saja, mungkin sekali sehari, dua sedut. Bila okey tak guna.', '棕色那个胸闷时才用，大概一天一次，吸两下。没事就不用。'), mood: 'thinking' },
      { id: 'how_take', entity: ['blue', 'salbutamol', 'ventolin', 'biru', '蓝色', 'reliever'], r: L('Blue one, these three days every few hours already. Before that maybe two, three times a week.', 'Yang biru, tiga hari ni setiap beberapa jam. Sebelum tu dua tiga kali seminggu.', '蓝色那个这三天每隔几个小时就用。之前一个星期两三次。') },
      { id: 'how_take', entity: ['tablet', 'montelukast', 'singulair', 'specialist', 'pakar', '药片', '专科'], r: L('Montelukast 10 mg, one at night. The specialist at the private hospital gave last year.', 'Montelukast 10 mg, satu waktu malam. Pakar hospital swasta bagi tahun lepas.', '孟鲁司特10 mg，晚上一粒。私人医院专科医生去年开的。') },
      { id: 'how_take', r: L('Brown inhaler when tight, blue inhaler when tight also, and the montelukast every night.', 'Inhaler coklat bila ketat, biru pun bila ketat, montelukast setiap malam.', '棕色胸闷时用，蓝色也是胸闷时用，孟鲁司特每晚吃。') },
      { id: 'adherence', key: true, r: L('Brown one I don\'t use every day lah. Only when need. Tablet I take every night.', 'Yang coklat tak guna setiap hari. Bila perlu saja. Ubat tablet setiap malam saya makan.', '棕色的没有每天用，需要才用。药片每晚都吃。') },
      { id: 'otc', key: true, r: L('Sometimes Panadol for headache. Not often.', 'Kadang-kadang Panadol untuk sakit kepala. Tak selalu.', '有时吃Panadol止头痛，不常。') },
      { id: 'herbal', key: true, r: L('No, no herbs, no supplement.', 'Tak, tiada herba, tiada suplemen.', '没有，没有草药也没有保健品。') },
      { id: 'allergy', key: true, r: L('Aspirin! Last time I took aspirin, my breathing became very bad. Never take again.', 'Aspirin! Dulu makan aspirin, pernafasan jadi teruk sangat. Tak berani makan lagi.', '阿司匹林！以前吃了呼吸变得很差，再也不敢吃了。'), mood: 'worried' },
      { id: 'last_dose', key: true, r: L('Blue one in the ambulance… I mean in emergency. Montelukast night before last.', 'Yang biru masa di kecemasan. Montelukast malam kelmarin.', '蓝色的在急诊用过。孟鲁司特是前天晚上吃的。') },
      { id: 'records', key: true, r: L('Here, both inhalers in my bag. The tablet box at home but the name is Montelukast 10 mg.', 'Ni, dua-dua inhaler dalam beg. Kotak ubat tablet di rumah tapi namanya Montelukast 10 mg.', '两个吸入器都在包里。药片盒在家，名字是孟鲁司特10 mg。') },
      { id: 'source', r: L('Inhalers from KK. Montelukast from the private specialist, I pay myself.', 'Inhaler dari KK. Montelukast dari pakar swasta, bayar sendiri.', '吸入器在卫生诊所拿，孟鲁司特是私人专科自费的。') },
      { id: 'smoking', r: L('Stopped two years already.', 'Dah berhenti dua tahun.', '戒了两年了。') },
      { id: 'breathing', r: L('Now better a bit after the nebuliser.', 'Sekarang lega sikit lepas nebuliser.', '用了雾化以后好一点了。') },
      { id: 'closing', r: L('Okay, thanks. So can go back or not?', 'Okey, terima kasih. Jadi boleh balik tak?', '好，谢谢。那可以回去了吗？') }
    ],
    answer: {
      meds: [
        { key: 'budform', names: ['budesonide', 'formoterol', 'symbicort'], dose: [160, 4.5, 2], freq: 'BD', status: 'different', why: L('Uses only when symptomatic (about once daily), not 2 puffs BD regularly', 'Guna bila ada simptom sahaja, bukan 2 sedutan BD', '只在有症状时用，而非规律每日两次') },
        { key: 'salbutamol', names: ['salbutamol', 'ventolin'], dose: [100, 2], freq: 'PRN', status: 'taking', why: L('Use increased to every few hours over the last 3 days', 'Penggunaan meningkat setiap beberapa jam, 3 hari', '最近三天每隔几小时使用') },
        { key: 'montelukast', names: ['montelukast'], dose: [10], freq: 'ON', status: 'new', why: L('From private specialist; not in KK record', 'Dari pakar swasta; tiada dalam rekod KK', '私人专科开立，不在卫生诊所记录中') },
        { key: 'paracetamol', names: ['paracetamol', 'panadol'], dose: [500, 1000], freq: 'PRN', status: 'new', optional: true }
      ],
      allergy: { has: true, names: ['aspirin', '阿司匹林'], reaction: L('Severe worsening of breathing', 'Pernafasan menjadi sangat teruk', '呼吸严重恶化') }
    },
    model: L('BPMH (sources: patient + KK record + own inhalers): Budesonide/formoterol 160/4.5 mcg DPI, prescribed 2 puffs BD, but used only when symptomatic (about 2 puffs once a day). Salbutamol 100 mcg MDI PRN, use increased to every few hours over 3 days. Montelukast 10 mg ON from a private specialist, not in the KK record, last taken 2 nights ago. Paracetamol PRN occasionally. Allergy: aspirin, causing severe breathing difficulty (not in the KK record). Ex-smoker for 2 years. Flag: the controller inhaler is not used regularly, the montelukast is missing from the record, and the aspirin reaction must be documented.',
      'BPMH (sumber: pesakit + rekod KK + inhaler sendiri): Budesonide/formoterol 160/4.5 mcg DPI, preskripsi 2 sedutan BD tetapi diguna bila ada simptom sahaja (~sekali sehari). Salbutamol 100 mcg MDI PRN, meningkat setiap beberapa jam. Montelukast 10 mg ON dari pakar swasta, tiada dalam rekod KK, terakhir 2 malam lalu. Paracetamol PRN sekali-sekala. Alahan: aspirin, sesak nafas teruk (tiada dalam rekod). Bekas perokok 2 tahun. Maklumkan: inhaler pencegah tidak digunakan secara tetap, montelukast tiada dalam rekod, dan reaksi aspirin mesti didokumenkan.',
      'BPMH（来源：病人＋卫生诊所记录＋自带吸入器）：布地奈德/福莫特罗160/4.5 mcg干粉吸入器，处方每日两次各2吸，但只在有症状时用（约每天一次）。沙丁胺醇100 mcg MDI按需，近三天每隔几小时用。孟鲁司特10 mg ON，私人专科开立，不在记录中，前天晚上最后一次。偶尔按需吃扑热息痛。过敏：阿司匹林，严重呼吸困难（记录中没有）。已戒烟两年。报告：控制型吸入器未规律使用、孟鲁司特未入记录、阿司匹林反应须记录。'),
    explain: BPMH_EXPLAIN,
    refs: ['who-h5s', 'who-h5s-sop', 'acsqhc-h5s']
  });

  /* ---------- 4 ---------- */
  PS.cases.push({
    id: 's1-04', station: 1, difficulty: 2, uncommon: false,
    title: L('Aiman, 4, after a seizure (carer)', 'Aiman, 4 tahun, selepas sawan (penjaga)', '4岁的Aiman癫痫发作后（照顾者）'),
    condition: 'Paediatric epilepsy', ageGroup: 'child',
    setting: L('Paediatric ward, Hospital Seri Mutiara', 'Wad pediatrik, Hospital Seri Mutiara', 'Seri Mutiara医院儿科病房'),
    role: 'carer',
    person: { name: 'Puan Nurul Huda (mother of Muhammad Aiman, 4 years, 16 kg)', age: 30, sex: 'F', ethnicity: 'Malay', lang: 'ms',
      accent: L('Standard Malay, soft-spoken, anxious and tired.', 'Bahasa Melayu standard, lembut, cemas dan letih.', '标准马来语，说话轻柔，焦虑疲惫。'),
      look: { sex: 'F', age: 30, skin: 'tan', hijab: '#d9779b', shirt: '#f2c7d6' },
      persona: L('Mother of Aiman. Works as a school clerk. Feels guilty because she often misses his night dose when he falls asleep early.', 'Ibu Aiman, kerani sekolah. Rasa bersalah kerana selalu terlepas dos malam bila anak tertidur awal.', 'Aiman的妈妈，学校文员。因为孩子早睡常漏掉晚上那次药而内疚。') },
    brief: L('You are the ward pharmacist. Muhammad Aiman, 4 years old (16 kg), was admitted for observation after a seizure at home. Obtain a BPMH from his mother and document it in the answer tab, including allergies and any discrepancies. His paediatric clinic card is in Documents.',
      'Anda ialah pegawai farmasi wad. Muhammad Aiman, 4 tahun (16 kg), dimasukkan untuk pemerhatian selepas sawan di rumah. Dapatkan BPMH daripada ibunya dan dokumentasikan dalam tab jawapan, termasuk alahan dan percanggahan. Kad klinik pediatrik ada dalam Dokumen.',
      '你是病房药剂师。4岁（16公斤）的Muhammad Aiman在家癫痫发作后入院观察。请向他母亲采集BPMH并在答题页记录，包括过敏史和不一致之处。儿科门诊卡在“资料”中。'),
    opening: L('Assalamualaikum… Is Aiman okay? I am so worried.', 'Assalamualaikum… Aiman okey ke? Saya risau sangat.', 'Assalamualaikum……Aiman没事吧？我好担心。'),
    mood: 'worried',
    docs: [{ title: L('Paediatric neurology clinic card', 'Kad klinik neurologi pediatrik', '儿科神经门诊卡'), kind: 'table',
      head: ['Medicine', 'Dose', 'Frequency'],
      rows: [['Sodium valproate oral solution 200 mg/5 mL', '5 mL (200 mg)', 'BD']],
      note: L('Weight at last visit: 16 kg. Allergy: NKDA', 'Berat lawatan lepas: 16 kg. Alahan: NKDA', '上次体重：16公斤。过敏：NKDA') }],
    topics: [
      { id: 'greet', r: L('Waalaikumsalam.', 'Waalaikumsalam.', 'Waalaikumsalam。') },
      { id: 'identity', r: L('His name is Muhammad Aiman bin Rizal, four years old. I am his mother, Nurul Huda.', 'Nama dia Muhammad Aiman bin Rizal, empat tahun. Saya ibunya, Nurul Huda.', '他叫Muhammad Aiman bin Rizal，四岁。我是他妈妈Nurul Huda。') },
      { id: 'consent', r: L('Yes, of course. Please ask.', 'Ya, silakan tanya.', '可以，请问。') },
      { id: 'complaint', r: L('This morning he suddenly fitted, shaking for about two minutes. Last night he also had a bit of fever.', 'Pagi tadi dia tiba-tiba sawan, menggeletar dalam dua minit. Semalam dia demam sikit.', '今早突然抽搐，抖了大约两分钟。昨晚也有点发烧。'), mood: 'worried' },
      { id: 'conditions', r: L('He has epilepsy since he was two. Follow-up at the paediatric clinic here.', 'Dia ada epilepsi sejak umur dua tahun. Susulan di klinik pediatrik sini.', '两岁开始有癫痫，在这里儿科门诊复诊。') },
      { id: 'current_meds', key: true, r: L('Epilepsy syrup, sodium valproate, morning and night. Sometimes I give fever syrup and vitamin syrup.', 'Sirap epilepsi, sodium valproate, pagi dan malam. Kadang-kadang bagi sirap demam dan sirap vitamin.', '癫痫药水丙戊酸钠，早晚各一次。有时给退烧药水和维他命糖浆。') },
      { id: 'how_take', key: true, entity: ['valproate', 'epilepsy', 'epilepsi', 'sawan', 'fit', '癫痫', '丙戊酸'], r: L('Five mL using the syringe. Morning I always give. Night… honestly, he often falls asleep early, so I miss it. Maybe three, four nights a week.', 'Lima mL guna picagari. Pagi saya selalu bagi. Malam… sejujurnya dia selalu tertidur awal, jadi terlepas. Mungkin tiga empat malam seminggu.', '用针筒量5 mL。早上都有给。晚上……老实说他常常很早睡着，所以就漏了，一个星期大概三四晚。'), mood: 'worried' },
      { id: 'how_take', entity: ['fever', 'demam', 'paracetamol', 'panadol', '退烧', '发烧'], r: L('Paracetamol syrup, 120 mg per 5 mL, the one I bought. Last night I gave 5 mL once.', 'Sirap paracetamol, 120 mg per 5 mL, yang saya beli. Semalam bagi 5 mL sekali.', '买的扑热息痛药水，每5 mL含120 mg。昨晚给了一次5 mL。') },
      { id: 'how_take', entity: ['vitamin', 'multivitamin', '维他命'], r: L('Multivitamin syrup, 5 mL every morning.', 'Sirap multivitamin, 5 mL setiap pagi.', '综合维他命糖浆，每天早上5 mL。') },
      { id: 'how_take', r: L('Valproate 5 mL morning and night, but the night one often missed. Paracetamol syrup when fever, vitamin syrup every morning.', 'Valproate 5 mL pagi dan malam, tapi malam selalu terlepas. Sirap paracetamol bila demam, vitamin setiap pagi.', '丙戊酸早晚各5 mL，但晚上常漏。发烧时给扑热息痛，维他命每天早上。') },
      { id: 'adherence', key: true, r: L('Night dose is the problem… he sleeps early, I don\'t want to wake him. Three or four nights a week I miss.', 'Dos malam masalahnya… dia tidur awal, saya tak sampai hati kejutkan. Tiga empat malam seminggu terlepas.', '晚上那次是问题……他早睡，我不忍心叫醒他。一星期漏三四晚。'), mood: 'worried' },
      { id: 'otc', key: true, r: L('The paracetamol syrup and the vitamin syrup, I bought from the pharmacy.', 'Sirap paracetamol dan sirap vitamin, saya beli di farmasi.', '扑热息痛药水和维他命糖浆是在药房买的。') },
      { id: 'herbal', key: true, r: L('No traditional medicine. Only the vitamin syrup.', 'Tiada ubat tradisional. Sirap vitamin saja.', '没有传统药，只有维他命糖浆。') },
      { id: 'allergy', key: true, r: L('No allergy that I know of.', 'Tiada alahan yang saya tahu.', '据我所知没有过敏。') },
      { id: 'last_dose', key: true, r: L('Valproate… yesterday morning. Last night I missed again, he slept at eight.', 'Valproate… semalam pagi. Malam tadi terlepas lagi, dia tidur pukul lapan.', '丙戊酸……昨天早上。昨晚又漏了，他八点就睡了。'), mood: 'worried' },
      { id: 'records', key: true, r: L('This is his clinic card. The valproate bottle is in my bag.', 'Ini kad klinik dia. Botol valproate ada dalam beg.', '这是他的门诊卡。丙戊酸药瓶在我包里。') },
      { id: 'weight', r: L('Last clinic visit 16 kg.', 'Lawatan klinik lepas 16 kg.', '上次门诊16公斤。') },
      { id: 'age', r: L('Four years old.', 'Empat tahun.', '四岁。') },
      { id: 'fever', r: L('Last night 38 degrees. I gave paracetamol syrup.', 'Semalam 38 darjah. Saya bagi sirap paracetamol.', '昨晚38度，给了扑热息痛药水。') },
      { id: 'closing', r: L('Thank you… please tell the doctor I will try harder with the night dose.', 'Terima kasih… tolong bagitau doktor saya akan cuba bagi dos malam.', '谢谢……请告诉医生我会尽量给晚上那次药。'), mood: 'relieved' }
    ],
    answer: {
      meds: [
        { key: 'valproate', names: ['valproate', 'valproic', 'epilim'], dose: [200, 5], freq: 'BD', status: 'different', why: L('Night dose missed 3 to 4 nights a week; last dose yesterday morning', 'Dos malam terlepas 3–4 malam seminggu; dos terakhir semalam pagi', '每周漏晚剂3–4次；最后一次昨早') },
        { key: 'paracetamol', names: ['paracetamol', 'panadol', 'acetaminophen'], dose: [120, 5], freq: 'PRN', status: 'new' },
        { key: 'multivit', names: ['multivitamin', 'vitamin', '维他命'], dose: [5], freq: 'OD', status: 'new' }
      ],
      allergy: { has: false, names: [] }
    },
    model: L('BPMH (sources: mother + clinic card + bottle brought in): Sodium valproate 200 mg/5 mL oral solution, 5 mL (200 mg) BD prescribed. The morning dose is given, but the night dose is missed 3 to 4 nights a week, and the last dose was yesterday morning (last night missed). Paracetamol 120 mg/5 mL, 5 mL PRN for fever, last given last night (self-purchased). Multivitamin syrup 5 mL every morning. No known allergy. Weight 16 kg. Flag to the team: the missed valproate doses (including last night) around this seizure, plus the OTC products.',
      'BPMH (sumber: ibu + kad klinik + botol): Sodium valproate 200 mg/5 mL, 5 mL (200 mg) BD. Dos pagi diberi; dos malam terlepas 3–4 malam seminggu, dos terakhir semalam pagi. Paracetamol 120 mg/5 mL, 5 mL PRN demam, terakhir malam tadi (dibeli sendiri). Sirap multivitamin 5 mL setiap pagi. Tiada alahan. Berat 16 kg. Maklumkan pasukan: dos valproate tertinggal (termasuk malam tadi) sekitar sawan ini, dan produk OTC.',
      'BPMH（来源：母亲＋门诊卡＋带来的药瓶）：丙戊酸钠200 mg/5 mL口服液，处方5 mL（200 mg）BD；早上有给，晚上每周漏3–4次，最后一次昨早（昨晚漏服）。扑热息痛120 mg/5 mL发烧时5 mL，昨晚最后一次（自购）。综合维他命糖浆每天早上5 mL。无过敏。体重16公斤。告知团队：此次发作前后丙戊酸漏服（包括昨晚）及非处方产品。'),
    explain: BPMH_EXPLAIN,
    refs: ['who-h5s', 'who-h5s-sop', 'acsqhc-h5s']
  });

  /* ---------- 5 ---------- */
  PS.cases.push({
    id: 's1-05', station: 1, difficulty: 3, uncommon: false,
    title: L('Juliana, 30 weeks pregnant', 'Juliana, hamil 30 minggu', '怀孕30周的Juliana'),
    condition: 'Pregnancy, hypothyroidism, anaemia prophylaxis', ageGroup: 'pregnant',
    setting: L('Antenatal ward, Hospital Seri Mutiara', 'Wad antenatal, Hospital Seri Mutiara', 'Seri Mutiara医院产前病房'),
    role: 'patient',
    person: { name: 'Mrs Juliana Gimbang', age: 31, sex: 'F', ethnicity: 'Kadazan-Dusun (Sabah)', lang: 'en',
      accent: L('Sabahan English with some Malay ("bah", "kan"); cheerful and chatty.', 'Bahasa Inggeris loghat Sabah ("bah"); ceria dan peramah.', '沙巴口音英语，带“bah”；开朗健谈。'),
      look: { sex: 'F', age: 31, skin: 'fair', hair: 'pony', hairColor: 'black', shirt: '#e7a33c' },
      persona: L('Primary school teacher from Penampang, working in the peninsula. Takes all her morning pills together at breakfast because it is easier.', 'Guru sekolah rendah dari Penampang, bertugas di semenanjung. Makan semua ubat pagi serentak waktu sarapan kerana lebih mudah.', '来自兵南邦的小学老师，在西马工作。为了方便，早餐时把所有药一起吃。') },
    brief: L('You are the ward pharmacist. Mrs Juliana, 31, is 30 weeks pregnant and was admitted for observation of contractions. Obtain a BPMH and document it in the answer tab, including allergies and any discrepancies in how medicines are taken. Her antenatal record is in Documents.',
      'Anda ialah pegawai farmasi wad. Puan Juliana, 31 tahun, hamil 30 minggu, dimasukkan untuk pemerhatian kontraksi. Dapatkan BPMH dan dokumentasikan dalam tab jawapan, termasuk alahan dan percanggahan cara pengambilan ubat. Rekod antenatal ada dalam Dokumen.',
      '你是病房药剂师。31岁的Juliana女士怀孕30周，因宫缩入院观察。请采集BPMH并在答题页记录，包括过敏史及服药方法上的不一致。产检记录在“资料”中。'),
    opening: L('Hello! Sorry ah, the doctor said pharmacist will come. You want to know my medicines kan?', 'Hello! Doktor kata ahli farmasi akan datang. Nak tahu ubat saya kan?', '你好！医生说药剂师会来。你要知道我的药对吧？'),
    mood: 'happy',
    docs: [{ title: L('Antenatal record book: current medicines', 'Buku rekod antenatal: ubat semasa', '产检记录本：当前用药'), kind: 'table',
      head: ['Medicine', 'Dose', 'Frequency / instruction'],
      rows: [['Levothyroxine', '75 mcg', 'OD, before breakfast'], ['Ferrous fumarate', '200 mg', 'OD'], ['Folic acid', '5 mg', 'OD']],
      note: L('G2P1, 30 weeks. Allergy: nil', 'G2P1, 30 minggu. Alahan: tiada', 'G2P1，30周。过敏：无') }],
    topics: [
      { id: 'greet', r: L('Hello!', 'Hello!', '你好！') },
      { id: 'identity', r: L('Juliana Gimbang, thirty-one.', 'Juliana Gimbang, 31 tahun.', 'Juliana Gimbang，31岁。') },
      { id: 'consent', r: L('Sure, go ahead bah.', 'Boleh bah, tanyalah.', '好啊，问吧。') },
      { id: 'complaint', r: L('Tummy got tight on and off since last night, so the doctor wants to monitor. Now not so much already.', 'Perut rasa ketat sekejap-sekejap sejak malam tadi, doktor nak pantau. Sekarang dah kurang.', '昨晚开始肚子时紧时松，医生要观察。现在少了。') },
      { id: 'conditions', r: L('Thyroid, underactive one. Diagnosed before this pregnancy. And the nurse said my blood a bit low, so iron.', 'Tiroid kurang aktif, sebelum hamil lagi. Nurse kata darah rendah sikit, jadi makan zat besi.', '甲状腺功能减退，怀孕前就诊断了。护士说我血有点低，所以吃铁。') },
      { id: 'pregnancy', r: L('Thirty weeks now, second baby.', 'Tiga puluh minggu, anak kedua.', '现在30周，第二胎。') },
      { id: 'current_meds', key: true, r: L('Thyroid tablet, iron, folic acid, and I also take a pregnancy vitamin I buy myself.', 'Ubat tiroid, zat besi, asid folik, dan vitamin mengandung yang saya beli sendiri.', '甲状腺药、铁剂、叶酸，还有自己买的孕妇维他命。') },
      { id: 'how_take', key: true, entity: ['thyroid', 'levothyroxine', 'thyroxine', 'tiroid', '甲状腺'], r: L('All together at breakfast, seven o\'clock. Thyroid, iron, folic, the vitamin. One shot, easy to remember!', 'Semua sekali waktu sarapan, pukul tujuh. Tiroid, zat besi, folik, vitamin. Sekali telan, senang ingat!', '早餐七点全部一起吃，甲状腺、铁、叶酸、维他命。一次吃完，好记！'), mood: 'happy' },
      { id: 'how_take', entity: ['iron', 'ferrous', 'zat besi', '铁'], r: L('Iron one tablet at breakfast, together with the others.', 'Zat besi satu biji waktu sarapan, bersama yang lain.', '铁剂早餐一粒，跟其他一起吃。') },
      { id: 'how_take', entity: ['vitamin', 'prenatal', 'pregnancy vitamin', '维他命', 'multivitamin'], r: L('The pregnancy vitamin, one tablet in the morning. The box says got iron and calcium inside.', 'Vitamin mengandung satu biji pagi. Kotak tulis ada zat besi dan kalsium.', '孕妇维他命早上一粒，盒子写有铁和钙。') },
      { id: 'how_take', entity: ['folic', 'folik', '叶酸'], r: L('Folic acid one tablet, also at breakfast.', 'Asid folik satu biji, waktu sarapan juga.', '叶酸一粒，也是早餐吃。') },
      { id: 'how_take', r: L('Everything together at breakfast, seven o\'clock.', 'Semua sekali waktu sarapan pukul tujuh.', '全部早餐七点一起吃。') },
      { id: 'adherence', key: true, r: L('Never miss! Every morning same time.', 'Tak pernah tinggal! Setiap pagi masa sama.', '从来没漏！每天早上同一时间。') },
      { id: 'otc', key: true, r: L('The pregnancy vitamin, I bought at the pharmacy. One tablet daily. Got iron and calcium inside.', 'Vitamin mengandung saya beli di farmasi. Satu biji sehari. Ada zat besi dan kalsium.', '孕妇维他命是在药房买的，每天一粒，含铁和钙。') },
      { id: 'herbal', key: true, r: L('My mother wanted me to drink kampung herbs, but I said no while pregnant. Only the vitamin.', 'Mak suruh minum ubat kampung, tapi saya tak mahu masa mengandung. Vitamin saja.', '妈妈要我喝乡下草药，但怀孕我没喝。只有维他命。') },
      { id: 'allergy', key: true, r: L('No allergy.', 'Tiada alahan.', '没有过敏。') },
      { id: 'last_dose', key: true, r: L('This morning seven o\'clock, all of them.', 'Pagi tadi pukul tujuh, semua.', '今早七点，全部都吃了。') },
      { id: 'records', key: true, r: L('Here is my antenatal book. The vitamin box I can show you, it\'s in my bag.', 'Ni buku antenatal. Kotak vitamin ada dalam beg, boleh tunjuk.', '这是产检本。维他命盒子在包里，可以给你看。') },
      { id: 'source', r: L('Klinik Kesihatan for the antenatal medicines. Vitamin from the pharmacy.', 'Klinik Kesihatan untuk ubat antenatal. Vitamin dari farmasi.', '产检药在卫生诊所拿，维他命在药房买。') },
      { id: 'closing', r: L('Thank you! So I should change the timing ah?', 'Terima kasih! Jadi kena tukar masa ke?', '谢谢！那我要改时间吗？') }
    ],
    answer: {
      meds: [
        { key: 'levothyroxine', names: ['levothyroxine', 'thyroxine', 'eltroxin'], dose: [75], freq: 'OD', status: 'different', why: L('Taken together with iron and an iron/calcium-containing prenatal vitamin at breakfast instead of before breakfast, separately', 'Diambil bersama zat besi dan vitamin mengandung (zat besi/kalsium) waktu sarapan', '与铁剂及含铁钙孕妇维他命在早餐时一起服用') },
        { key: 'ferrous', names: ['ferrous', 'iron', 'fumarate'], dose: [200], freq: 'OD', status: 'taking' },
        { key: 'folic', names: ['folic'], dose: [5], freq: 'OD', status: 'taking' },
        { key: 'prenatal', names: ['prenatal', 'pregnancy vitamin', 'multivitamin', 'vitamin'], dose: null, freq: 'OD', status: 'new' }
      ],
      allergy: { has: false, names: [] }
    },
    model: L('BPMH (sources: patient + antenatal record + product box): Levothyroxine 75 mcg OD (prescribed before breakfast, but taken at breakfast together with iron and the prenatal vitamin). Ferrous fumarate 200 mg OD. Folic acid 5 mg OD. Prenatal multivitamin (contains iron and calcium) 1 tablet OD, self-purchased. All taken at 7 am today. No known allergy. No herbal products. Flag: the levothyroxine is co-administered with iron/calcium-containing products, so recommend separating them by at least 4 hours and inform the team.',
      'BPMH (sumber: pesakit + rekod antenatal + kotak produk): Levothyroxine 75 mcg OD (sepatutnya sebelum sarapan, tetapi diambil bersama zat besi dan vitamin mengandung). Ferrous fumarate 200 mg OD. Asid folik 5 mg OD. Multivitamin mengandung (ada zat besi dan kalsium) 1 biji OD, dibeli sendiri. Semua diambil 7 pagi tadi. Tiada alahan. Tiada herba. Maklumkan: levothyroxine diambil bersama produk zat besi/kalsium, cadangkan dijarakkan sekurang-kurangnya 4 jam.',
      'BPMH（来源：病人＋产检记录＋产品包装）：左甲状腺素75 mcg OD（应在早餐前服，却与铁剂和孕妇维他命同时于早餐服用）。富马酸亚铁200 mg OD。叶酸5 mg OD。孕妇综合维他命（含铁和钙）每日一粒，自购。今早7点全部服用。无过敏，无草药。报告：左甲状腺素与含铁/钙产品同服，建议至少间隔4小时并告知团队。'),
    explain: BPMH_EXPLAIN.concat([{ t: L('Iron (and other minerals in multivitamins) can bind levothyroxine in the gut and reduce its absorption; the usual advice is to separate them by at least 4 hours.',
      'Zat besi (dan mineral lain dalam multivitamin) boleh mengikat levothyroxine dalam usus dan mengurangkan penyerapannya; nasihat lazim ialah menjarakkannya sekurang-kurangnya 4 jam.',
      '铁剂（及综合维他命中的其他矿物质）可在肠道与左甲状腺素结合，减少吸收；通常建议间隔至少4小时。'), r: ['pi-levo-iron', 'drugs-levo-iron'] }]),
    refs: ['who-h5s', 'who-h5s-sop', 'acsqhc-h5s', 'pi-levo-iron', 'drugs-levo-iron']
  });
})();
