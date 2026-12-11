# PharmSim MY: medical content verification log

Generated from the case files by `node tools/verification-report.js` on 2026-12-10.

## Protocol
1. Each clinical claim (dose, interaction, contraindication, referral threshold, monitoring) is checked against **at least two independent credible sources** found by web search during the build, not from memory.
2. Malaysian MOH guidance takes priority where it differs from international guidance, and the difference is stated in the case (e.g. s4-03: Malaysian CPG ranks methyldopa first, NICE ranks labetalol first).
3. Claims that could not be confirmed by two sources, or where sources disagreed, were removed or reworded to what the sources agree on.
4. Not included, pending verification: brand names (NPRA QUEST registration not checked), Poisons Act group classifications, and any Malaysian ward medication-reconciliation SOP whose content could not be read.
5. Every explanation point in the app shows its citation numbers; the validator (`node tools/validate-cases.js`) fails any case with fewer than 2 references or an uncited explanation point.

**Limit:** this is an AI-assisted check against public sources. It is not a review by a lecturer or pharmacist, and guidelines change. Please report anything that looks wrong using the in-app "Report an issue" button.

## Coverage matrix
| Case | Station | Patient | Age/sex | Language | Condition | Common? |
|---|---|---|---|---|---|---|
| s1-01 | 1 | Madam Tan Ah Moi (Chinese) | 72 F | zh | T2DM, hypertension, dyslipidaemia | common |
| s1-02 | 1 | Encik Ahmad bin Ismail (Malay) | 58 M | ms | Hypertension, gout, knee osteoarthritis | common |
| s1-03 | 1 | Mr Ravi a/l Subramaniam (Indian) | 45 M | en | Asthma | common |
| s1-04 | 1 | Puan Nurul Huda (mother of Muhammad Aiman, 4 years, 16 kg) (Malay) | 30 F | ms | Paediatric epilepsy | common |
| s1-05 | 1 | Mrs Juliana Gimbang (Kadazan-Dusun (Sabah)) | 31 F | en | Pregnancy, hypothyroidism, anaemia prophylaxis | common |
| s2-01 | 2 | Mr Lim Kok Wai (Chinese) | 76 M | en | T2DM, CKD stage 4, cellulitis | common |
| s2-02 | 2 | Cik Nur Aisyah binti Kamal (Malay) | 24 F | ms | Dengue | common |
| s2-03 | 2 | Mrs Kamala a/p Nadarajan (Indian) | 68 F | en | Atrial fibrillation, community-acquired pneumonia | common |
| s2-04 | 2 | Ms Tan Mei Ling (Chinese) | 26 F | zh | Pulmonary tuberculosis, contraception | common |
| s2-05 | 2 | Encik Zainal bin Hassan (Malay) | 70 M | ms | Heart failure with reduced ejection fraction, hyperkalaemia | common |
| s3-01 | 3 | Encik Hafiz (Malay) | 28 M | ms | Suspected dengue | common |
| s3-02 | 3 | Mr Gopal a/l Krishnan (Indian) | 61 M | en | Dyspepsia with alarm features | common |
| s3-03 | 3 | Puan Siti Aminah (Malay) | 29 F | ms | Vulvovaginal candidiasis (recurrence of a previously diagnosed episode) | common |
| s3-04 | 3 | Mr Wong Kah Meng (Chinese) | 66 M | zh | Common cold, uncontrolled hypertension | common |
| s3-05 | 3 | Mrs Kavitha (mother of Arjun, 5 years, 18 kg) (Indian) | 34 F | en | Chickenpox in a child | less common |
| s4-01 | 4 | Dr Farah (Medical Officer) (Malay) | 29 F | ms | Community-acquired pneumonia, dyslipidaemia | common |
| s4-02 | 4 | Dr Lee (Medical Officer) (Chinese) | 33 M | zh | Deep vein thrombosis, severe renal impairment | common |
| s4-03 | 4 | Dr Kumar (Family Medicine Specialist) (Indian) | 41 M | en | Chronic hypertension in pregnancy | common |
| s4-04 | 4 | Dr Tan (Medical Officer) (Chinese) | 30 F | en | Rheumatoid arthritis on methotrexate, uncomplicated UTI | less common |
| s4-05 | 4 | Dr Aiman (Medical Officer) (Malay) | 28 M | ms | Asthma, performance anxiety | common |

## Claims and sources by case

### Station 1: BPMH

#### s1-01: Madam Tan after a fall

1. **Claim:** A BPMH is built from at least two sources: a structured patient or carer interview plus another source such as clinic records, the medicines themselves or the GP letter. One source alone is not enough.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - Australian Commission on Safety and Quality in Health Care, *High 5s Project: Assuring Medication Accuracy at Transitions of Care, Australian Interim Report*: https://www.safetyandquality.gov.au/sites/default/files/migrated/High-5s-Project-Assuring-Medication-Accuracy-at-transitions-of-Care-Aust-Int-Report.pdf
   - Checked: 2026-12-10

2. **Claim:** Ask specifically about medicines people often forget to mention: over-the-counter products, supplements, herbal or traditional products, and how each medicine is actually taken. Document allergies and what the reaction was.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - Australian Commission on Safety and Quality in Health Care, *High 5s Project: Assuring Medication Accuracy at Transitions of Care, Australian Interim Report*: https://www.safetyandquality.gov.au/sites/default/files/migrated/High-5s-Project-Assuring-Medication-Accuracy-at-transitions-of-Care-Aust-Int-Report.pdf
   - Checked: 2026-12-10

3. **Claim:** Differences between what the patient actually takes and the records are documented and communicated to the medical team so they can be reconciled, not silently corrected.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - World Health Organization, *High 5s: Standard Operating Procedures*: https://www.who.int/teams/integrated-health-services/patient-safety/research/high-5s-standard-operating-procedures
   - Checked: 2026-12-10

#### s1-02: Encik Ahmad with pneumonia

1. **Claim:** A BPMH is built from at least two sources: a structured patient or carer interview plus another source such as clinic records, the medicines themselves or the GP letter. One source alone is not enough.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - Australian Commission on Safety and Quality in Health Care, *High 5s Project: Assuring Medication Accuracy at Transitions of Care, Australian Interim Report*: https://www.safetyandquality.gov.au/sites/default/files/migrated/High-5s-Project-Assuring-Medication-Accuracy-at-transitions-of-Care-Aust-Int-Report.pdf
   - Checked: 2026-12-10

2. **Claim:** Ask specifically about medicines people often forget to mention: over-the-counter products, supplements, herbal or traditional products, and how each medicine is actually taken. Document allergies and what the reaction was.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - Australian Commission on Safety and Quality in Health Care, *High 5s Project: Assuring Medication Accuracy at Transitions of Care, Australian Interim Report*: https://www.safetyandquality.gov.au/sites/default/files/migrated/High-5s-Project-Assuring-Medication-Accuracy-at-transitions-of-Care-Aust-Int-Report.pdf
   - Checked: 2026-12-10

3. **Claim:** Differences between what the patient actually takes and the records are documented and communicated to the medical team so they can be reconciled, not silently corrected.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - World Health Organization, *High 5s: Standard Operating Procedures*: https://www.who.int/teams/integrated-health-services/patient-safety/research/high-5s-standard-operating-procedures
   - Checked: 2026-12-10

#### s1-03: Mr Ravi, asthma flare

1. **Claim:** A BPMH is built from at least two sources: a structured patient or carer interview plus another source such as clinic records, the medicines themselves or the GP letter. One source alone is not enough.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - Australian Commission on Safety and Quality in Health Care, *High 5s Project: Assuring Medication Accuracy at Transitions of Care, Australian Interim Report*: https://www.safetyandquality.gov.au/sites/default/files/migrated/High-5s-Project-Assuring-Medication-Accuracy-at-transitions-of-Care-Aust-Int-Report.pdf
   - Checked: 2026-12-10

2. **Claim:** Ask specifically about medicines people often forget to mention: over-the-counter products, supplements, herbal or traditional products, and how each medicine is actually taken. Document allergies and what the reaction was.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - Australian Commission on Safety and Quality in Health Care, *High 5s Project: Assuring Medication Accuracy at Transitions of Care, Australian Interim Report*: https://www.safetyandquality.gov.au/sites/default/files/migrated/High-5s-Project-Assuring-Medication-Accuracy-at-transitions-of-Care-Aust-Int-Report.pdf
   - Checked: 2026-12-10

3. **Claim:** Differences between what the patient actually takes and the records are documented and communicated to the medical team so they can be reconciled, not silently corrected.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - World Health Organization, *High 5s: Standard Operating Procedures*: https://www.who.int/teams/integrated-health-services/patient-safety/research/high-5s-standard-operating-procedures
   - Checked: 2026-12-10

#### s1-04: Aiman, 4, after a seizure (carer)

1. **Claim:** A BPMH is built from at least two sources: a structured patient or carer interview plus another source such as clinic records, the medicines themselves or the GP letter. One source alone is not enough.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - Australian Commission on Safety and Quality in Health Care, *High 5s Project: Assuring Medication Accuracy at Transitions of Care, Australian Interim Report*: https://www.safetyandquality.gov.au/sites/default/files/migrated/High-5s-Project-Assuring-Medication-Accuracy-at-transitions-of-Care-Aust-Int-Report.pdf
   - Checked: 2026-12-10

2. **Claim:** Ask specifically about medicines people often forget to mention: over-the-counter products, supplements, herbal or traditional products, and how each medicine is actually taken. Document allergies and what the reaction was.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - Australian Commission on Safety and Quality in Health Care, *High 5s Project: Assuring Medication Accuracy at Transitions of Care, Australian Interim Report*: https://www.safetyandquality.gov.au/sites/default/files/migrated/High-5s-Project-Assuring-Medication-Accuracy-at-transitions-of-Care-Aust-Int-Report.pdf
   - Checked: 2026-12-10

3. **Claim:** Differences between what the patient actually takes and the records are documented and communicated to the medical team so they can be reconciled, not silently corrected.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - World Health Organization, *High 5s: Standard Operating Procedures*: https://www.who.int/teams/integrated-health-services/patient-safety/research/high-5s-standard-operating-procedures
   - Checked: 2026-12-10

#### s1-05: Juliana, 30 weeks pregnant

1. **Claim:** A BPMH is built from at least two sources: a structured patient or carer interview plus another source such as clinic records, the medicines themselves or the GP letter. One source alone is not enough.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - Australian Commission on Safety and Quality in Health Care, *High 5s Project: Assuring Medication Accuracy at Transitions of Care, Australian Interim Report*: https://www.safetyandquality.gov.au/sites/default/files/migrated/High-5s-Project-Assuring-Medication-Accuracy-at-transitions-of-Care-Aust-Int-Report.pdf
   - Checked: 2026-12-10

2. **Claim:** Ask specifically about medicines people often forget to mention: over-the-counter products, supplements, herbal or traditional products, and how each medicine is actually taken. Document allergies and what the reaction was.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - Australian Commission on Safety and Quality in Health Care, *High 5s Project: Assuring Medication Accuracy at Transitions of Care, Australian Interim Report*: https://www.safetyandquality.gov.au/sites/default/files/migrated/High-5s-Project-Assuring-Medication-Accuracy-at-transitions-of-Care-Aust-Int-Report.pdf
   - Checked: 2026-12-10

3. **Claim:** Differences between what the patient actually takes and the records are documented and communicated to the medical team so they can be reconciled, not silently corrected.
   - Sources: 
     - World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
     - World Health Organization, *High 5s: Standard Operating Procedures*: https://www.who.int/teams/integrated-health-services/patient-safety/research/high-5s-standard-operating-procedures
   - Checked: 2026-12-10

4. **Claim:** Iron (and other minerals in multivitamins) can bind levothyroxine in the gut and reduce its absorption; the usual advice is to separate them by at least 4 hours.
   - Sources: 
     - Patient.info, *Iron and levothyroxine interaction*: https://patient.info/medication-interactions/iron-and-levothyroxine-interaction
     - Drugs.com, *Drug interactions: iron-containing products and levothyroxine*: https://www.drugs.com/drug-interactions/ferralet-with-levothyroxine-1081-9768-1463-0.html
   - Checked: 2026-12-10

### Station 2: Hospital MRP

#### s2-01: Mr Lim: cellulitis and CKD

1. **Claim:** Metformin is contraindicated when eGFR is below 30 mL/min/1.73 m², because the risk of lactic acidosis rises as kidney function falls; it should be stopped if eGFR falls below 30.
   - Sources: 
     - US Food and Drug Administration, *FDA Drug Safety Communication: FDA revises warnings regarding use of the diabetes medicine metformin in certain patients with reduced kidney function* (2016): https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-fda-revises-warnings-regarding-use-diabetes-medicine-metformin-certain
     - NIDDK (US National Institutes of Health), *Metformin and chronic kidney disease (Diabetes Discoveries & Practice)*: https://www.niddk.nih.gov/health-information/professionals/diabetes-discoveries-practice/metformin-and-chronic-kidney-disease
   - Checked: 2026-12-10

2. **Claim:** The other charted drugs do not create a more urgent problem here, so prioritise the contraindicated drug.
   - Sources: 
     - US Food and Drug Administration, *FDA Drug Safety Communication: FDA revises warnings regarding use of the diabetes medicine metformin in certain patients with reduced kidney function* (2016): https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-fda-revises-warnings-regarding-use-diabetes-medicine-metformin-certain
     - Pharmaceutical Care Network Europe, *PCNE Classification for Drug-Related Problems V9.1*: https://www.pcne.org/upload/files/417_PCNE_classification_V9-1_final.pdf
   - Checked: 2026-12-10

#### s2-02: Aisyah: dengue, day 5

1. **Claim:** In dengue, paracetamol is used for fever and pain. Aspirin and other NSAIDs (e.g. ibuprofen, diclofenac) should be avoided because they increase the risk of bleeding.
   - Sources: 
     - World Health Organization, *Dengue and severe dengue (fact sheet)*: https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue
     - US Centers for Disease Control and Prevention, *Clinical Care of Dengue*: https://www.cdc.gov/dengue/hcp/clinical-care/
     - Ministry of Health Malaysia, *CPG Management of Dengue Infection in Adults (3rd edition)* (2015): https://jknjohor.moh.gov.my/jknj/wp-content/uploads/2023/02/CPG-Dengue-Adult.pdf
   - Checked: 2026-12-10

2. **Claim:** Bleeding from the gums is one of the warning signs that need prompt medical review in dengue.
   - Sources: 
     - World Health Organization, *Dengue and severe dengue (fact sheet)*: https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue
     - US Centers for Disease Control and Prevention, *Clinical Care of Dengue*: https://www.cdc.gov/dengue/hcp/clinical-care/
   - Checked: 2026-12-10

Also cited for this case: 
- Pharmaceutical Care Network Europe, *PCNE Classification for Drug-Related Problems V9.1*: https://www.pcne.org/upload/files/417_PCNE_classification_V9-1_final.pdf

#### s2-03: Mrs Kamala: warfarin and pneumonia

1. **Claim:** Clarithromycin has been associated with marked INR rises in patients on warfarin; the combination needs increased INR monitoring and warfarin dose adjustment if necessary.
   - Sources: 
     - BMJ / PubMed Central, *Case report: clarithromycin and loss of INR control with warfarin*: https://pmc.ncbi.nlm.nih.gov/articles/PMC1282246
     - Medsafe New Zealand, *Prescriber Update: Roxithromycin and warfarin (macrolides and INR monitoring)* (2015): https://medsafe.govt.nz/profs/PUArticles/March2015Roxithromycin.htm
   - Checked: 2026-12-10

2. **Claim:** Recent antibiotic therapy is a recognised risk factor for INR rises in patients on warfarin, so check the INR soon after starting a macrolide.
   - Sources: 
     - Medsafe New Zealand, *Prescriber Update: Roxithromycin and warfarin (macrolides and INR monitoring)* (2015): https://medsafe.govt.nz/profs/PUArticles/March2015Roxithromycin.htm
     - BMJ / PubMed Central, *Case report: clarithromycin and loss of INR control with warfarin*: https://pmc.ncbi.nlm.nih.gov/articles/PMC1282246
   - Checked: 2026-12-10

Also cited for this case: 
- Pharmaceutical Care Network Europe, *PCNE Classification for Drug-Related Problems V9.1*: https://www.pcne.org/upload/files/417_PCNE_classification_V9-1_final.pdf

#### s2-04: Ms Tan: new TB treatment

1. **Claim:** Enzyme-inducing medicines such as rifampicin increase the clearance of combined hormonal contraceptives and can cause contraceptive failure. A method unaffected by enzyme inducers is advised, such as an intrauterine method or the progestogen-only injection.
   - Sources: 
     - NHS Specialist Pharmacy Service, *Using contraception with enzyme-inducing medicines*: https://www.sps.nhs.uk/articles/using-contraception-with-enzyme-inducing-medicines
     - Kent Community Health NHS Foundation Trust, *Tuberculosis (TB) treatment and contraception*: https://www.kentcht.nhs.uk/?p=28264
   - Checked: 2026-12-10

2. **Claim:** The enzyme-inducing effect can last up to 28 days after rifampicin is stopped, so continue extra precautions for that period.
   - Sources: 
     - Kent Community Health NHS Foundation Trust, *Tuberculosis (TB) treatment and contraception*: https://www.kentcht.nhs.uk/?p=28264
     - NHS Specialist Pharmacy Service, *Using contraception with enzyme-inducing medicines*: https://www.sps.nhs.uk/articles/using-contraception-with-enzyme-inducing-medicines
   - Checked: 2026-12-10

Also cited for this case: 
- Pharmaceutical Care Network Europe, *PCNE Classification for Drug-Related Problems V9.1*: https://www.pcne.org/upload/files/417_PCNE_classification_V9-1_final.pdf

#### s2-05: Pak Cik Zainal: heart failure and potassium

1. **Claim:** For mineralocorticoid receptor antagonists such as spironolactone in heart failure, guidance advises reducing the dose (e.g. halving it) if potassium rises above 5.5 mmol/L and stopping it if potassium reaches about 6.0 mmol/L or more, with close monitoring of potassium and renal function. Exact cut-offs differ slightly between guidelines.
   - Sources: 
     - NHS Specialist Pharmacy Service, *Spironolactone monitoring*: https://www.sps.nhs.uk/monitorings/spironolactone-monitoring/
     - Scottish Intercollegiate Guidelines Network, *SIGN 147 Management of chronic heart failure: Annex 5 (MRA initiation and monitoring)*: https://www.sign.ac.uk/media/1480/sign147_annex5.pdf
     - Pharmaceutical Society of Australia, *MAIA HFrEF Quick Reference Guide* (2025): https://www.psa.org.au/wp-content/uploads/2025/02/6045-MAIA-HFrEF-Quick-Reference-Guide-v3.pdf
   - Checked: 2026-12-10

Also cited for this case: 
- Pharmaceutical Care Network Europe, *PCNE Classification for Drug-Related Problems V9.1*: https://www.pcne.org/upload/files/417_PCNE_classification_V9-1_final.pdf

### Station 3: Community pharmacy

#### s3-01: Hafiz wants a strong painkiller

1. **Claim:** Paracetamol can be used for fever and pain in dengue; aspirin and NSAIDs such as ibuprofen should be avoided because they increase bleeding risk.
   - Sources: 
     - World Health Organization, *Dengue and severe dengue (fact sheet)*: https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue
     - US Centers for Disease Control and Prevention, *Clinical Care of Dengue*: https://www.cdc.gov/dengue/hcp/clinical-care/
     - Ministry of Health Malaysia, *CPG Management of Dengue Infection in Adults (3rd edition)* (2015): https://jknjohor.moh.gov.my/jknj/wp-content/uploads/2023/02/CPG-Dengue-Adult.pdf
   - Checked: 2026-12-10

2. **Claim:** Warning signs (e.g. severe abdominal pain, persistent vomiting, bleeding) usually appear around days 3 to 7 and need urgent medical attention.
   - Sources: 
     - World Health Organization, *Dengue and severe dengue (fact sheet)*: https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue
     - US Centers for Disease Control and Prevention, *Clinical Care of Dengue*: https://www.cdc.gov/dengue/hcp/clinical-care/
   - Checked: 2026-12-10

#### s3-02: Mr Gopal wants gastric medicine

1. **Claim:** Adults with dyspepsia or reflux symptoms should be referred for urgent direct-access endoscopy (within 2 weeks) if they have dysphagia, or are aged 55 or over with weight loss.
   - Sources: 
     - NICE, *Dyspepsia and gastro-oesophageal reflux disease in adults (QS96), Quality statement 2: Urgent endoscopy*: https://www.nice.org.uk/guidance/qs96/chapter/Quality-statement-2-Urgent-endoscopy
     - NICE, *Gastro-oesophageal reflux disease and dyspepsia in adults: investigation and management (CG184)*: https://www.nice.org.uk/Guidance/CG184
   - Checked: 2026-12-10

#### s3-03: Puan Siti: itch and discharge

1. **Claim:** Clotrimazole 500 mg vaginal pessary is used as a single dose inserted at night for vulvovaginal candidiasis; partner treatment is not routinely needed.
   - Sources: 
     - NHS Scotland (East Region Formulary), *Vaginal candidiasis (thrush)*: https://formulary.nhs.scot/east/infections/genital-system/vaginal-candidiasis-thrush/
     - Health Service Executive, Ireland, *Genital candidiasis (genital thrush): antimicrobial prescribing*: https://www.hse.ie/eng/services/list/2/gp/antibiotic-prescribing/genital/vaginal-candidiasis
   - Checked: 2026-12-10

2. **Claim:** A single oral dose of fluconazole 150 mg is an alternative for uncomplicated vaginal candidiasis in non-pregnant adults (the UK product information covers ages 16–60). It is not recommended in pregnancy, where topical azoles are used instead.
   - Sources: 
     - US CDC, *STI Treatment Guidelines: Vulvovaginal candidiasis* (2021): https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm
     - electronic Medicines Compendium (UK SmPC), *Fluconazole 150 mg capsules: Summary of Product Characteristics*: https://www.medicines.org.uk/emc/product/4438/smpc
   - Checked: 2026-12-10

3. **Claim:** Clotrimazole pessaries can damage latex condoms and diaphragms, so extra contraceptive precautions are advised.
   - Sources: 
     - Health Service Executive, Ireland, *Genital candidiasis (genital thrush): antimicrobial prescribing*: https://www.hse.ie/eng/services/list/2/gp/antibiotic-prescribing/genital/vaginal-candidiasis
     - The Pharmaceutical Journal, *Thrush: detection and management in community pharmacy*: https://pharmaceutical-journal.com/article/ld/thrush-detection-and-management-in-community-pharmacy
   - Checked: 2026-12-10

#### s3-04: Uncle Wong wants a decongestant

1. **Claim:** Pseudoephedrine must not be used in people with severe or uncontrolled hypertension. People with high blood pressure should get advice before using any decongestant.
   - Sources: 
     - European Medicines Agency, *Pseudoephedrine-containing medicinal products: Article 31 referral, Annex III (product information amendments)*: https://www.ema.europa.eu/en/documents/referral/pseudoephedrine-containing-medicines-article-31-referral-annex-iii_en.pdf
     - MHRA (UK), *Update on MHRA safety review of medicines containing pseudoephedrine*: https://www.gov.uk/government/news/update-on-mhra-safety-review-of-medicines-containing-pseudoephedrine
     - NHS (UK), *Who can and cannot take pseudoephedrine*: https://www.nhs.uk/medicines/pseudoephedrine/who-can-and-cannot-take-pseudoephedrine/
   - Checked: 2026-12-10

2. **Claim:** For a stuffy nose in someone with high blood pressure, a saline nasal spray is a commonly suggested option.
   - Sources: 
     - Mayo Clinic, *Are cold medicines bought without a prescription safe for people who have high blood pressure?*: https://www.mayoclinic.org/high-blood-pressure/expert-answers/faq-20058281
     - NHS (UK), *Who can and cannot take pseudoephedrine*: https://www.nhs.uk/medicines/pseudoephedrine/who-can-and-cannot-take-pseudoephedrine/
   - Checked: 2026-12-10

#### s3-05: Arjun, 5, with chickenpox (carer)

1. **Claim:** NSAIDs such as ibuprofen are avoided in children with chickenpox because they may increase the risk of severe skin and soft tissue infections (e.g. invasive streptococcal). Paracetamol can be used for pain and fever.
   - Sources: 
     - National Pharmacy Association (Independent Pharmacist), *Use of NSAIDs in children with chickenpox (summarising NICE CKS)*: https://www.independentpharmacist.co.uk/use-of-nsaids-in-children-with-chickenpox
     - BestBETs (Manchester Royal Infirmary), *NSAIDs and chickenpox*: https://www.bestbets.org/?p=6315
   - Checked: 2026-12-10

2. **Claim:** Paracetamol for children is dosed at about 15 mg/kg per dose, no more than 4 doses in 24 hours.
   - Sources: 
     - healthdirect Australia, *Paracetamol for children*: https://www.healthdirect.gov.au/medicines/paracetamol
     - NHS Borders (Scotland), *Paediatric analgesia dose guidelines*: https://www.rightdecisions.scot.nhs.uk/nhs-borders-clinical-guidelines/paediatric-services/paediatric-analgesia-dose-guidelines
   - Checked: 2026-12-10

3. **Claim:** Children should stay off school or nursery until all spots have crusted over (usually about 5 days). Get urgent advice if the skin around blisters is red, hot and painful, or if the child shows signs of dehydration. Pregnant contacts should seek advice.
   - Sources: 
     - NHS (UK), *Chickenpox*: https://www.nhs.uk/conditions/chickenpox/
     - National Pharmacy Association (Independent Pharmacist), *Use of NSAIDs in children with chickenpox (summarising NICE CKS)*: https://www.independentpharmacist.co.uk/use-of-nsaids-in-children-with-chickenpox
   - Checked: 2026-12-10

### Station 4: Doctor's query

#### s4-01: Clarithromycin for a patient on simvastatin

1. **Claim:** Clarithromycin is contraindicated with simvastatin (UK MHRA and US FDA labelling).
   - Sources: 
     - MHRA (UK), *Drug Safety Update: Simvastatin: updated advice on drug interactions*: https://www.gov.uk/drug-safety-update/simvastatin-updated-advice-on-drug-interactions
     - US Food and Drug Administration, *FDA Drug Safety Communication: New restrictions, contraindications, and dose limitations for Zocor (simvastatin)* (2011): https://www.fda.gov/Drugs/DrugSafety/ucm256581.htm
   - Checked: 2026-12-10

2. **Claim:** If clarithromycin is essential, simvastatin should be stopped while the course is taken; guidance varies on when to restart (at the end of the course, or a few days after).
   - Sources: 
     - NHS Specialist Pharmacy Service, *Managing interactions between macrolides and statins*: https://sps.nhs.uk/articles/managing-interactions-between-macrolides-and-statins/
     - MHRA (UK), *Drug Safety Update: Simvastatin: updated advice on drug interactions*: https://www.gov.uk/drug-safety-update/simvastatin-updated-advice-on-drug-interactions
   - Checked: 2026-12-10

#### s4-02: Enoxaparin dose in poor kidney function

1. **Claim:** For treatment of DVT, the enoxaparin label gives 1 mg/kg every 12 hours (or 1.5 mg/kg once daily) when creatinine clearance is 30 mL/min or more, and 1 mg/kg once daily when it is below 30 mL/min.
   - Sources: 
     - DailyMed (US National Library of Medicine), *Lovenox (enoxaparin sodium injection) prescribing information*: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59
     - P&T Journal / PubMed Central, *Enoxaparin dosing recommendations from prescribing information (review)*: https://pmc.ncbi.nlm.nih.gov/articles/PMC5358682
     - US Centers for Medicare & Medicaid Services, *Enoxaparin dosing chart*: https://cms.gov/sites/default/files/repo-new/7/Enoxaparin%20dosing%20chart%20102915.pdf
   - Checked: 2026-12-10

2. **Claim:** Clearance of enoxaparin is reduced in severe renal impairment; anti-Xa monitoring can be considered.
   - Sources: 
     - DailyMed (US National Library of Medicine), *Lovenox (enoxaparin sodium injection) prescribing information*: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59
     - P&T Journal / PubMed Central, *Enoxaparin dosing recommendations from prescribing information (review)*: https://pmc.ncbi.nlm.nih.gov/articles/PMC5358682
   - Checked: 2026-12-10

#### s4-03: Starting perindopril in pregnancy?

1. **Claim:** Women taking ACE inhibitors or ARBs should stop them if they become pregnant, and be offered alternatives, because of an increased risk of congenital abnormalities.
   - Sources: 
     - NICE, *Hypertension in pregnancy: diagnosis and management (NG133)*: https://www.nice.org.uk/guidance/NG133/chapter/Recommendations
     - Ministry of Health Malaysia, *CPG Management of Hypertension (5th edition)* (2018): https://mymahtas2.moh.gov.my/files/CPG%20Maagement%20of%20Hypertension%20CPG%202018%20V3.8%20FA.pdf
   - Checked: 2026-12-10

2. **Claim:** Malaysian guidance names methyldopa as first line and labetalol as an alternative first line in pregnancy, with nifedipine second line. NICE prefers labetalol first, then nifedipine, then methyldopa. In Malaysia, follow the local CPG.
   - Sources: 
     - Ministry of Health Malaysia (MaHTAS), *Technology review: IV nicardipine (summarises CPG drug choice in pregnancy)* (2025): https://www.moh.gov.my/images/04-penerbitan/penerbitan-klinikal/mahtas/2025-015%20IV%20NICARDIPINE.pdf
     - Ministry of Health Malaysia, *CPG Management of Hypertension (5th edition)* (2018): https://mymahtas2.moh.gov.my/files/CPG%20Maagement%20of%20Hypertension%20CPG%202018%20V3.8%20FA.pdf
     - NICE, *Hypertension in pregnancy: diagnosis and management (NG133)*: https://www.nice.org.uk/guidance/NG133/chapter/Recommendations
   - Checked: 2026-12-10

#### s4-04: Co-trimoxazole for a patient on methotrexate

1. **Claim:** Severe, sometimes fatal, bone marrow suppression has been reported when trimethoprim or co-trimoxazole is given with methotrexate; avoid the combination. If it is unavoidable, monitor the full blood count closely.
   - Sources: 
     - NHS Specialist Pharmacy Service, *Managing interactions with methotrexate*: https://www.sps.nhs.uk/articles/managing-interactions-with-methotrexate/
     - Medsafe New Zealand, *Bone marrow suppression with methotrexate and trimethoprim or co-trimoxazole* (2022): https://www.medsafe.govt.nz/profs/PUArticles/March2022/Bone-marrow-suppression-methotrexate-and-trimethoprim-or-co-trimoxazole.html
   - Checked: 2026-12-10

2. **Claim:** For uncomplicated lower UTI in non-pregnant women, nitrofurantoin 100 mg modified-release BD for 3 days is a first-choice option when eGFR is 45 or more; it is contraindicated in most patients with eGFR below 45.
   - Sources: 
     - NICE, *Urinary tract infection (lower): antimicrobial prescribing (NG109)*: https://www.nice.org.uk/guidance/ng109/chapter/Recommendations
     - MHRA (UK), *Nitrofurantoin now contraindicated in most patients with an eGFR of less than 45 ml/min/1.73m2* (2014): https://www.gov.uk/drug-safety-update/nitrofurantoin-now-contraindicated-in-most-patients-with-an-estimated-glomerular-filtration-rate-egfr-of-less-than-45-ml-min-1-73m2
   - Checked: 2026-12-10

#### s4-05: Propranolol for a patient with asthma

1. **Claim:** Beta-blockers can precipitate bronchospasm and should usually be avoided in patients with a history of asthma. Non-selective agents such as propranolol carry the greatest risk, and fatal bronchospasm has been reported.
   - Sources: 
     - GPnotebook (quoting the BNF), *Beta blockers and asthma*: https://gpnotebook.com/pages/respiratory-and-chest-medicine/beta-blockers-and-asthma
     - BMJ (via PubMed), *Propranolol is contraindicated in asthma* (1996): https://pubmed.ncbi.nlm.nih.gov/8973266/
   - Checked: 2026-12-10

## Reference library
- `who-h5s`: World Health Organization, *The High 5s Project: Assuring Medication Accuracy at Transitions in Care: Medication Reconciliation (implementation guide)*: https://cdn.who.int/media/docs/default-source/patient-safety/high5s/h5s-guide.pdf
- `who-h5s-sop`: World Health Organization, *High 5s: Standard Operating Procedures*: https://www.who.int/teams/integrated-health-services/patient-safety/research/high-5s-standard-operating-procedures
- `acsqhc-h5s`: Australian Commission on Safety and Quality in Health Care, *High 5s Project: Assuring Medication Accuracy at Transitions of Care, Australian Interim Report*: https://www.safetyandquality.gov.au/sites/default/files/migrated/High-5s-Project-Assuring-Medication-Accuracy-at-transitions-of-Care-Aust-Int-Report.pdf
- `pi-levo-iron`: Patient.info, *Iron and levothyroxine interaction*: https://patient.info/medication-interactions/iron-and-levothyroxine-interaction
- `drugs-levo-iron`: Drugs.com, *Drug interactions: iron-containing products and levothyroxine*: https://www.drugs.com/drug-interactions/ferralet-with-levothyroxine-1081-9768-1463-0.html
- `fda-metformin`: US Food and Drug Administration, *FDA Drug Safety Communication: FDA revises warnings regarding use of the diabetes medicine metformin in certain patients with reduced kidney function* (2016): https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-fda-revises-warnings-regarding-use-diabetes-medicine-metformin-certain
- `niddk-metformin`: NIDDK (US National Institutes of Health), *Metformin and chronic kidney disease (Diabetes Discoveries & Practice)*: https://www.niddk.nih.gov/health-information/professionals/diabetes-discoveries-practice/metformin-and-chronic-kidney-disease
- `who-dengue`: World Health Organization, *Dengue and severe dengue (fact sheet)*: https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue
- `cdc-dengue`: US Centers for Disease Control and Prevention, *Clinical Care of Dengue*: https://www.cdc.gov/dengue/hcp/clinical-care/
- `moh-dengue`: Ministry of Health Malaysia, *CPG Management of Dengue Infection in Adults (3rd edition)* (2015): https://jknjohor.moh.gov.my/jknj/wp-content/uploads/2023/02/CPG-Dengue-Adult.pdf
- `medsafe-macrolide`: Medsafe New Zealand, *Prescriber Update: Roxithromycin and warfarin (macrolides and INR monitoring)* (2015): https://medsafe.govt.nz/profs/PUArticles/March2015Roxithromycin.htm
- `pmc-clari-warf`: BMJ / PubMed Central, *Case report: clarithromycin and loss of INR control with warfarin*: https://pmc.ncbi.nlm.nih.gov/articles/PMC1282246
- `sps-contra`: NHS Specialist Pharmacy Service, *Using contraception with enzyme-inducing medicines*: https://www.sps.nhs.uk/articles/using-contraception-with-enzyme-inducing-medicines
- `kent-tb`: Kent Community Health NHS Foundation Trust, *Tuberculosis (TB) treatment and contraception*: https://www.kentcht.nhs.uk/?p=28264
- `sps-spiro`: NHS Specialist Pharmacy Service, *Spironolactone monitoring*: https://www.sps.nhs.uk/monitorings/spironolactone-monitoring/
- `sign-147`: Scottish Intercollegiate Guidelines Network, *SIGN 147 Management of chronic heart failure: Annex 5 (MRA initiation and monitoring)*: https://www.sign.ac.uk/media/1480/sign147_annex5.pdf
- `psa-hfref`: Pharmaceutical Society of Australia, *MAIA HFrEF Quick Reference Guide* (2025): https://www.psa.org.au/wp-content/uploads/2025/02/6045-MAIA-HFrEF-Quick-Reference-Guide-v3.pdf
- `nice-qs96`: NICE, *Dyspepsia and gastro-oesophageal reflux disease in adults (QS96), Quality statement 2: Urgent endoscopy*: https://www.nice.org.uk/guidance/qs96/chapter/Quality-statement-2-Urgent-endoscopy
- `nice-cg184`: NICE, *Gastro-oesophageal reflux disease and dyspepsia in adults: investigation and management (CG184)*: https://www.nice.org.uk/Guidance/CG184
- `scot-thrush`: NHS Scotland (East Region Formulary), *Vaginal candidiasis (thrush)*: https://formulary.nhs.scot/east/infections/genital-system/vaginal-candidiasis-thrush/
- `hse-thrush`: Health Service Executive, Ireland, *Genital candidiasis (genital thrush): antimicrobial prescribing*: https://www.hse.ie/eng/services/list/2/gp/antibiotic-prescribing/genital/vaginal-candidiasis
- `pj-thrush`: The Pharmaceutical Journal, *Thrush: detection and management in community pharmacy*: https://pharmaceutical-journal.com/article/ld/thrush-detection-and-management-in-community-pharmacy
- `ema-pse`: European Medicines Agency, *Pseudoephedrine-containing medicinal products: Article 31 referral, Annex III (product information amendments)*: https://www.ema.europa.eu/en/documents/referral/pseudoephedrine-containing-medicines-article-31-referral-annex-iii_en.pdf
- `mhra-pse`: MHRA (UK), *Update on MHRA safety review of medicines containing pseudoephedrine*: https://www.gov.uk/government/news/update-on-mhra-safety-review-of-medicines-containing-pseudoephedrine
- `nhs-pse`: NHS (UK), *Who can and cannot take pseudoephedrine*: https://www.nhs.uk/medicines/pseudoephedrine/who-can-and-cannot-take-pseudoephedrine/
- `mayo-cold`: Mayo Clinic, *Are cold medicines bought without a prescription safe for people who have high blood pressure?*: https://www.mayoclinic.org/high-blood-pressure/expert-answers/faq-20058281
- `npa-chickenpox`: National Pharmacy Association (Independent Pharmacist), *Use of NSAIDs in children with chickenpox (summarising NICE CKS)*: https://www.independentpharmacist.co.uk/use-of-nsaids-in-children-with-chickenpox
- `bestbets-chickenpox`: BestBETs (Manchester Royal Infirmary), *NSAIDs and chickenpox*: https://www.bestbets.org/?p=6315
- `nhs-chickenpox`: NHS (UK), *Chickenpox*: https://www.nhs.uk/conditions/chickenpox/
- `healthdirect-para`: healthdirect Australia, *Paracetamol for children*: https://www.healthdirect.gov.au/medicines/paracetamol
- `borders-para`: NHS Borders (Scotland), *Paediatric analgesia dose guidelines*: https://www.rightdecisions.scot.nhs.uk/nhs-borders-clinical-guidelines/paediatric-services/paediatric-analgesia-dose-guidelines
- `mhra-simva`: MHRA (UK), *Drug Safety Update: Simvastatin: updated advice on drug interactions*: https://www.gov.uk/drug-safety-update/simvastatin-updated-advice-on-drug-interactions
- `sps-statin-macro`: NHS Specialist Pharmacy Service, *Managing interactions between macrolides and statins*: https://sps.nhs.uk/articles/managing-interactions-between-macrolides-and-statins/
- `fda-simva`: US Food and Drug Administration, *FDA Drug Safety Communication: New restrictions, contraindications, and dose limitations for Zocor (simvastatin)* (2011): https://www.fda.gov/Drugs/DrugSafety/ucm256581.htm
- `dailymed-enox`: DailyMed (US National Library of Medicine), *Lovenox (enoxaparin sodium injection) prescribing information*: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59
- `pmc-enox`: P&T Journal / PubMed Central, *Enoxaparin dosing recommendations from prescribing information (review)*: https://pmc.ncbi.nlm.nih.gov/articles/PMC5358682
- `cms-enox`: US Centers for Medicare & Medicaid Services, *Enoxaparin dosing chart*: https://cms.gov/sites/default/files/repo-new/7/Enoxaparin%20dosing%20chart%20102915.pdf
- `nice-ng133`: NICE, *Hypertension in pregnancy: diagnosis and management (NG133)*: https://www.nice.org.uk/guidance/NG133/chapter/Recommendations
- `moh-htn`: Ministry of Health Malaysia, *CPG Management of Hypertension (5th edition)* (2018): https://mymahtas2.moh.gov.my/files/CPG%20Maagement%20of%20Hypertension%20CPG%202018%20V3.8%20FA.pdf
- `mahtas-2025`: Ministry of Health Malaysia (MaHTAS), *Technology review: IV nicardipine (summarises CPG drug choice in pregnancy)* (2025): https://www.moh.gov.my/images/04-penerbitan/penerbitan-klinikal/mahtas/2025-015%20IV%20NICARDIPINE.pdf
- `sps-mtx`: NHS Specialist Pharmacy Service, *Managing interactions with methotrexate*: https://www.sps.nhs.uk/articles/managing-interactions-with-methotrexate/
- `medsafe-mtx`: Medsafe New Zealand, *Bone marrow suppression with methotrexate and trimethoprim or co-trimoxazole* (2022): https://www.medsafe.govt.nz/profs/PUArticles/March2022/Bone-marrow-suppression-methotrexate-and-trimethoprim-or-co-trimoxazole.html
- `nice-ng109`: NICE, *Urinary tract infection (lower): antimicrobial prescribing (NG109)*: https://www.nice.org.uk/guidance/ng109/chapter/Recommendations
- `mhra-nitro`: MHRA (UK), *Nitrofurantoin now contraindicated in most patients with an eGFR of less than 45 ml/min/1.73m2* (2014): https://www.gov.uk/drug-safety-update/nitrofurantoin-now-contraindicated-in-most-patients-with-an-estimated-glomerular-filtration-rate-egfr-of-less-than-45-ml-min-1-73m2
- `bmj-propranolol`: BMJ (via PubMed), *Propranolol is contraindicated in asthma* (1996): https://pubmed.ncbi.nlm.nih.gov/8973266/
- `gpnb-bb-asthma`: GPnotebook (quoting the BNF), *Beta blockers and asthma*: https://gpnotebook.com/pages/respiratory-and-chest-medicine/beta-blockers-and-asthma
- `cdc-vvc`: US CDC, *STI Treatment Guidelines: Vulvovaginal candidiasis* (2021): https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm
- `emc-fluc`: electronic Medicines Compendium (UK SmPC), *Fluconazole 150 mg capsules: Summary of Product Characteristics*: https://www.medicines.org.uk/emc/product/4438/smpc
- `pcne`: Pharmaceutical Care Network Europe, *PCNE Classification for Drug-Related Problems V9.1*: https://www.pcne.org/upload/files/417_PCNE_classification_V9-1_final.pdf
