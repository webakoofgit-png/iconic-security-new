import { useRef, useState } from 'react';
import { Camera, CheckCircle2, Download, Mail, Printer, RotateCcw, Trash2 } from 'lucide-react';
import './recruitmentForm.css';

// Connect the client's destination email / mail API endpoint here when ready.
export const RECRUITMENT_MAIL_CONFIG = {
  destinationEmail: '',
  endpoint: '',
};

const documentChecklist = [
  { id: 'docSchoolLeaving', label: '1. School Leaving Certificate (स्कूल छोड़ने का प्रमाण पत्र)' },
  { id: 'docVoterId', label: '6. Voter ID Card Xerox (मतदाता पहचान पत्र प्रति)' },
  { id: 'docClass10', label: '2. Mark List Class X (10वीं की अंकसूची)' },
  { id: 'docElectricityBill', label: '7. Electricity / Light Bill Xerox (बिजली बिल प्रति)' },
  { id: 'docClass12', label: '3. Mark List Class XII (12वीं की अंकसूची)' },
  { id: 'docAadhaar', label: '8. Aadhaar Card Xerox (आधार कार्ड प्रति)' },
  { id: 'docSscHsc', label: '4. SSC / HSC Certificate (एसएससी / एचएससी प्रमाण पत्र)' },
  { id: 'docPassbook', label: '9. Bank Account Passbook Xerox (बैंक पासबुक प्रति)' },
  { id: 'docRationCard', label: '5. Ration Card Xerox (राशन कार्ड प्रति)' },
  { id: 'docOther', label: '10. Any Other Certificate (अन्य)', hasDetail: true },
];

const undertakingsClauses = [
  {
    num: 1,
    en: 'Probation / Temporary Appointment: I understand that my appointment is purely as a probationer / temporary worker for a period of three / six months, which may be extended without assigning any reasons, and during this period I am liable to be discharged from employment without any notice.',
    hi: 'मुझे समझ है कि मेरी नियुक्ति केवल तीन / छह महीने की अवधि के लिए परिवीक्षाधीन / अस्थायी कर्मचारी के रूप में है, जिसे बिना कोई कारण बताए बढ़ाया जा सकता है, और इस अवधि के दौरान मुझे बिना किसी सूचना के सेवा से मुक्त किया जा सकता है।',
  },
  {
    num: 2,
    en: 'Posting, Regularity & Updates: I undertake to be posted anywhere in INDIA, be regular in duties and attendance, and behave well. I shall notify any changes in information stated from Section (A) to (F) and shall be responsible for non-compliance thereof.',
    hi: 'मैं भारत में कहीं भी तैनात किए जाने, कर्तव्यों व उपस्थिति में नियमित रहने और अच्छा व्यवहार करने का वचन देता हूं। मैं भाग (A) से (F) में दी गई जानकारी में किसी भी बदलाव की सूचना दूंगा और अनुपालन न करने के लिए जिम्मेदार रहूंगा।',
  },
  {
    num: 3,
    en: "Notice Period: I shall give a minimum of 1 month's notice before leaving the service, failing which 7 days' wages may be deducted.",
    hi: 'मैं सेवा छोड़ने से पहले न्यूनतम 1 महीने की पूर्व सूचना दूंगा, ऐसा न करने पर 7 दिनों का वेतन काटा जा सकता है।',
  },
  {
    num: 4,
    en: 'No Union / Political Activity: I will not participate in any union or political activities.',
    hi: 'मैं किसी भी यूनियन या राजनीतिक गतिविधियों में भाग नहीं लूंगा।',
  },
  {
    num: 5,
    en: 'Compliance with SOPs: I will follow all instructions and SOPs of the agency and the principal employer wherever I am deployed.',
    hi: 'मैं जहां भी तैनात रहूंगा, वहां एजेंसी और मुख्य नियोक्ता के सभी निर्देशों और एसओपी (SOP) का पालन करूंगा।',
  },
  {
    num: 6,
    en: 'Uniform & Sobriety: I will perform duty in proper uniform and will not be in an intoxicated condition while on duty.',
    hi: 'मैं उचित वर्दी में ड्यूटी करूंगा और ड्यूटी के दौरान किसी भी प्रकार के नशे की हालत में नहीं रहूंगा।',
  },
  {
    num: 7,
    en: 'Lawful Conduct: I will not indulge in any unlawful activities while on or off duty.',
    hi: 'मैं ड्यूटी पर या ड्यूटी के बाद किसी भी गैरकानूनी गतिविधि में शामिल नहीं होऊंगा।',
  },
  {
    num: 8,
    en: 'Duty Post Discipline: I will not leave the duty post without proper permission or without being relieved.',
    hi: 'मैं उचित अनुमति के बिना या रिलीवर आए बिना अपना ड्यूटी पोस्ट नहीं छोडूंगा।',
  },
  {
    num: 9,
    en: 'Loyalty: I will remain loyal to the agency and to their concerned staff wherever I am deployed.',
    hi: 'मैं जहां भी तैनात रहूंगा, वहां एजेंसी और उसके संबंधित अधिकारियों के प्रति वफादार रहूंगा।',
  },
];

function calculateAgeFromDob(dobValue) {
  if (!dobValue) return '';
  const birth = new Date(dobValue);
  if (Number.isNaN(birth.getTime())) return '';
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age >= 0 && age <= 120 ? String(age) : '';
}

function forceUppercase(event) {
  const input = event.target;
  const start = input.selectionStart;
  const end = input.selectionEnd;
  const upper = input.value.toUpperCase();
  if (input.value !== upper) {
    input.value = upper;
    if (start !== null && end !== null) {
      input.setSelectionRange(start, end);
    }
  }
}

export function RecruitmentForm() {
  const formRef = useRef(null);
  const ageRef = useRef(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [leftPrintPreview, setLeftPrintPreview] = useState('');
  const [rightPrintPreview, setRightPrintPreview] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState('');
  const [submissionError, setSubmissionError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(String(reader.result || ''));
    reader.readAsDataURL(file);
  }

  function handleFingerprintChange(side, event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      if (side === 'left') setLeftPrintPreview(result);
      else setRightPrintPreview(result);
    };
    reader.readAsDataURL(file);
  }

  function handleDobChange(event) {
    const computedAge = calculateAgeFromDob(event.target.value);
    if (computedAge && ageRef.current) {
      ageRef.current.value = computedAge;
    }
  }

  function buildPlainTextSummary(formElement) {
    const data = new FormData(formElement);
    const lines = [
      'ICONIC SECURITY SERVICES PVT. LTD.',
      'RECRUITMENT & ENROLMENT FORM',
      'Office No. 103, 1st Floor, Shivam Apartment, Opp. Manipal Hospital, Near HDFC Bank, Kharadi, Pune - 411014 | Mob: 8180903634',
      'Submitted At: ' + new Date().toLocaleString(),
      '',
    ];

    for (const [key, value] of data.entries()) {
      if (value instanceof File) {
        if (value.name) lines.push(`${key}: [FILE] ${value.name}`);
        continue;
      }
      const trimmed = String(value).trim();
      if (trimmed) lines.push(`${key}: ${trimmed}`);
    }

    if (photoName) lines.push(`Passport Photo Attached: ${photoName}`);
    return lines.join('\n');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmissionError('');
    setSubmitting(true);

    try {
      const formElement = event.currentTarget;
      const summaryText = buildPlainTextSummary(formElement);
      const rawData = Object.fromEntries(
        Array.from(new FormData(formElement).entries()).map(([k, v]) => [k, v instanceof File ? v.name : v])
      );

      // When client provides the recruitment email / mail endpoint, this sends automatically.
      if (RECRUITMENT_MAIL_CONFIG.endpoint) {
        const response = await fetch(RECRUITMENT_MAIL_CONFIG.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            to: RECRUITMENT_MAIL_CONFIG.destinationEmail,
            subject: `Recruitment Form - ${rawData['First & Middle Name'] || 'Applicant'} ${rawData['Surname'] || ''}`.trim(),
            fields: rawData,
            photoDataUrl: photoPreview || null,
            summaryText,
          }),
        });
        if (!response.ok) {
          throw new Error('Unable to send application right now. Please download a copy or retry.');
        }
      }

      setSubmittedSummary(summaryText);
    } catch (err) {
      setSubmissionError(err.message || 'Could not process form submission.');
    } finally {
      setSubmitting(false);
    }
  }

  function downloadCopy() {
    if (!submittedSummary) return;
    const blob = new Blob([submittedSummary], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'iconic-recruitment-enrolment-form.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function resetForm() {
    formRef.current?.reset();
    setPhotoPreview('');
    setPhotoName('');
    setLeftPrintPreview('');
    setRightPrintPreview('');
    setSubmittedSummary('');
    setSubmissionError('');
  }

  return (
    <section className="recruit-wrap" aria-labelledby="recruit-form-title">
      <div className="recruit-toolbar">
        <div>
          <p className="recruit-toolbar-note">
            Complete all sections in <strong>CAPITAL LETTERS</strong>. Mail delivery will connect once the official HR email is configured; meanwhile, you can submit, print/save as PDF, or download the completed application.
          </p>
        </div>
        <div className="recruit-toolbar-actions">
          <button type="button" className="button" onClick={() => window.print()}>
            <Printer size={16} aria-hidden="true" /> Print / Save PDF
          </button>
          <button type="button" className="button button-light" onClick={resetForm}>
            <RotateCcw size={16} aria-hidden="true" /> Clear Form
          </button>
        </div>
      </div>

      <form ref={formRef} className="recruit-sheet" onSubmit={handleSubmit}>
        {/* Header Row */}
        <header className="recruit-header">
          <div className="recruit-logo-cell">
            <img src="/images/iconic-logo-navy.png" alt="Iconic Security Services Pvt. Ltd." width="773" height="227" />
          </div>

          <div className="recruit-title-cell">
            <h2 id="recruit-form-title">ICONIC SECURITY SERVICES PVT. LTD.</h2>
            <p className="recruit-office-addr">
              Office No. 103, 1st Floor, Shivam Apartment, Opp. Manipal Hospital, Near HDFC Bank, Kharadi, Pune &ndash; 411014 | Mob: 8180903634
            </p>
            <p className="recruit-doc-title">RECRUITMENT &amp; ENROLMENT FORM / भर्ती एवं नामांकन फॉर्म</p>
            <p className="recruit-cap-note">Fill in CAPITAL Letters Only / केवल बड़े (CAPITAL) अक्षरों में भरें</p>
          </div>

          <div className="recruit-photo-cell">
            {photoPreview ? (
              <div className="recruit-photo-preview">
                <img src={photoPreview} alt="Applicant passport photo" />
                <button
                  type="button"
                  className="recruit-photo-remove"
                  aria-label="Remove passport photo"
                  onClick={() => { setPhotoPreview(''); setPhotoName(''); }}
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <label className="recruit-photo-drop">
                <Camera size={22} aria-hidden="true" />
                <span>PASTE PHOTO</span>
                <small>(पासपोर्ट फोटो)</small>
                <input type="file" accept="image/*" onChange={handlePhotoChange} />
              </label>
            )}
          </div>
        </header>

        {/* SECTION (A) */}
        <section className="recruit-section" aria-labelledby="sec-a-title">
          <h3 id="sec-a-title" className="recruit-band">(A) PERSONAL BIO-DATA / व्यक्तिगत विवरण</h3>
          <div className="recruit-grid-2">
            <label className="recruit-cell">
              <span>1. First &amp; Middle Name / नाम *</span>
              <input name="First & Middle Name" required onInput={forceUppercase} maxLength={100} />
            </label>
            <label className="recruit-cell">
              <span>Surname / उपनाम *</span>
              <input name="Surname" required onInput={forceUppercase} maxLength={80} />
            </label>

            <label className="recruit-cell">
              <span>2. Date of Birth / जन्म तिथि *</span>
              <input name="Date of Birth" type="date" required onChange={handleDobChange} />
            </label>
            <label className="recruit-cell">
              <span>Age / आयु (Years / वर्ष) *</span>
              <input ref={ageRef} name="Age (Years)" type="number" min="18" max="75" required placeholder="YEARS" />
            </label>

            <label className="recruit-cell">
              <span>3. Father&apos;s Name / पिता का नाम *</span>
              <input name="Father's Name" required onInput={forceUppercase} maxLength={100} />
            </label>
            <label className="recruit-cell">
              <span>4. Occupation / व्यवसाय</span>
              <input name="Occupation" onInput={forceUppercase} maxLength={80} />
            </label>

            <div className="recruit-cell recruit-span-2 recruit-inline-row">
              <label className="recruit-grow">
                <span>5. Local Address / स्थानीय पता *</span>
                <textarea name="Local Address" rows={2} required onInput={forceUppercase} maxLength={300} />
              </label>
              <label className="recruit-pin">
                <span>Pin Code / पिन कोड *</span>
                <input name="Local Pin Code" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} placeholder="6 DIGITS" />
              </label>
            </div>

            <label className="recruit-cell">
              <span>6. Witness Name / गवाह का नाम *</span>
              <input name="Witness Name" required onInput={forceUppercase} maxLength={100} />
            </label>
            <label className="recruit-cell">
              <span>Witness Mobile No. / गवाह मोबाईल नं. *</span>
              <input name="Witness Mobile No" type="tel" required inputMode="numeric" maxLength={15} />
            </label>

            <div className="recruit-cell recruit-span-2">
              <label>
                <span>7. Permanent Home Address / स्थायी घर का पता *</span>
                <textarea name="Permanent Home Address" rows={2} required onInput={forceUppercase} maxLength={300} />
              </label>
              <div className="recruit-subgrid-3">
                <label><span>Village / ग्राम *</span><input name="Permanent Village" required onInput={forceUppercase} maxLength={80} /></label>
                <label><span>Tehsil / तहसील *</span><input name="Permanent Tehsil" required onInput={forceUppercase} maxLength={80} /></label>
                <label><span>Police Station / पुलिस थाना *</span><input name="Police Station" required onInput={forceUppercase} maxLength={80} /></label>
                <label><span>Post Office / डाकघर *</span><input name="Post Office" required onInput={forceUppercase} maxLength={80} /></label>
                <label><span>District / जिला *</span><input name="Permanent District" required onInput={forceUppercase} maxLength={80} /></label>
                <label><span>State / राज्य *</span><input name="Permanent State" required onInput={forceUppercase} maxLength={80} /></label>
                <label><span>Pin Code / पिन *</span><input name="Permanent Pin Code" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} placeholder="6 DIGITS" /></label>
              </div>
            </div>

            <label className="recruit-cell">
              <span>8. Relative Name / रिश्तेदार का नाम</span>
              <input name="Relative Name" onInput={forceUppercase} maxLength={100} />
            </label>
            <label className="recruit-cell">
              <span>Relative Mobile No. / रिश्तेदार मोबाईल नं.</span>
              <input name="Relative Mobile No" type="tel" inputMode="numeric" maxLength={15} />
            </label>

            <label className="recruit-cell">
              <span>Father&apos;s Mobile No. / पिता का मोबाईल</span>
              <input name="Father's Mobile No" type="tel" inputMode="numeric" maxLength={15} />
            </label>
            <label className="recruit-cell">
              <span>Mother&apos;s Mobile No. / माता का मोबाईल</span>
              <input name="Mother's Mobile No" type="tel" inputMode="numeric" maxLength={15} />
            </label>

            <div className="recruit-cell">
              <span className="recruit-field-label">9. Marital Status / वैवाहिक स्थिति *</span>
              <div className="recruit-radio-group">
                <label className="recruit-choice">
                  <input type="radio" name="Marital Status" value="MARRIED" required />
                  <span>Married (विवाहित)</span>
                </label>
                <label className="recruit-choice">
                  <input type="radio" name="Marital Status" value="UNMARRIED" required />
                  <span>Unmarried (अविवाहित)</span>
                </label>
              </div>
            </div>
            <label className="recruit-cell">
              <span>Place of Birth / जन्म स्थान *</span>
              <input name="Place of Birth" required onInput={forceUppercase} maxLength={100} />
            </label>

            <label className="recruit-cell">
              <span>10. Aadhaar No. / आधार नं. *</span>
              <input name="Aadhaar No" required inputMode="numeric" pattern="[0-9]{12}" maxLength={12} placeholder="12 DIGIT AADHAAR" />
            </label>
            <label className="recruit-cell">
              <span>PAN Card No. / पैन कार्ड नं.</span>
              <input name="PAN Card No" onInput={forceUppercase} maxLength={10} placeholder="ABCDE1234F" />
            </label>
          </div>
        </section>

        {/* BANK ACCOUNT DETAILS */}
        <section className="recruit-section" aria-labelledby="sec-bank-title">
          <h3 id="sec-bank-title" className="recruit-band">BANK ACCOUNT DETAILS (FOR SALARY) / बैंक खाते का विवरण (वेतन हेतु)</h3>
          <div className="recruit-grid-2">
            <label className="recruit-cell">
              <span>Account Holder Name / खाताधारक का नाम *</span>
              <input name="Account Holder Name" required onInput={forceUppercase} maxLength={120} />
            </label>
            <label className="recruit-cell">
              <span>Bank Name / बैंक का नाम *</span>
              <input name="Bank Name" required onInput={forceUppercase} maxLength={100} />
            </label>
            <label className="recruit-cell">
              <span>Account No. / खाता संख्या *</span>
              <input name="Account No" required inputMode="numeric" maxLength={30} />
            </label>
            <label className="recruit-cell">
              <span>IFSC Code / आईएफएससी कोड *</span>
              <input name="IFSC Code" required onInput={forceUppercase} maxLength={11} />
            </label>
            <label className="recruit-cell recruit-span-2">
              <span>Bank Branch Name / बैंक शाखा का नाम *</span>
              <input name="Bank Branch Name" required onInput={forceUppercase} maxLength={120} />
            </label>
          </div>
        </section>

        {/* SECTION (B) */}
        <section className="recruit-section" aria-labelledby="sec-b-title">
          <h3 id="sec-b-title" className="recruit-band">(B) PHYSICAL DETAILS / शारीरिक विवरण</h3>
          <div className="recruit-grid-2">
            <label className="recruit-cell">
              <span>1. Height / ऊंचाई (cm/ft) *</span>
              <input name="Height (cm/ft)" required onInput={forceUppercase} maxLength={30} />
            </label>
            <div className="recruit-cell recruit-split-2">
              <label>
                <span>2. Weight / वजन (kg) *</span>
                <input name="Weight (kg)" required onInput={forceUppercase} maxLength={20} />
              </label>
              <label>
                <span>3. Chest / सीना (cm)</span>
                <input name="Chest (cm)" onInput={forceUppercase} maxLength={20} />
              </label>
            </div>
            <label className="recruit-cell">
              <span>4. Diseases (If Any) / कोई बीमारी (यदि हो)</span>
              <input name="Diseases (If Any)" onInput={forceUppercase} maxLength={120} placeholder="NONE / NIL" />
            </label>
            <label className="recruit-cell">
              <span>5. (a) Colour of Eyes / आंखों का रंग</span>
              <input name="Colour of Eyes" onInput={forceUppercase} maxLength={40} />
            </label>
            <label className="recruit-cell">
              <span>5. (b) Colour of Hair / बालों का रंग</span>
              <input name="Colour of Hair" onInput={forceUppercase} maxLength={40} />
            </label>
            <label className="recruit-cell">
              <span>6. Mark of Identification / पहचान चिह्न</span>
              <input name="Mark of Identification" onInput={forceUppercase} maxLength={120} />
            </label>
          </div>
        </section>

        {/* SECTION (C) */}
        <section className="recruit-section" aria-labelledby="sec-c-title">
          <h3 id="sec-c-title" className="recruit-band">(C) EDUCATIONAL QUALIFICATIONS &amp; EX-SERVICEMAN / शैक्षणिक योग्यता एवं भूतपूर्व सैनिक</h3>
          <div className="recruit-table-scroll">
            <table className="recruit-table">
              <thead>
                <tr>
                  <th style={{ width: '4.5rem' }}>Sr. No.</th>
                  <th>School / College (स्कूल / कॉलेज)</th>
                  <th>Class (कक्षा)</th>
                  <th>Examination Passed (उत्तीर्ण परीक्षा)</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2].map((row) => (
                  <tr key={row}>
                    <td className="recruit-sr">{row}</td>
                    <td><input name={`Education ${row} School/College`} onInput={forceUppercase} maxLength={120} aria-label={`Education row ${row} school or college`} /></td>
                    <td><input name={`Education ${row} Class`} onInput={forceUppercase} maxLength={50} aria-label={`Education row ${row} class`} /></td>
                    <td><input name={`Education ${row} Exam Passed`} onInput={forceUppercase} maxLength={80} aria-label={`Education row ${row} examination passed`} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h4 className="recruit-subband">EX-SERVICEMAN / MILITARY SERVICE / भूतपूर्व सैनिक / सैन्य सेवा (यदि लागू हो)</h4>
          <div className="recruit-grid-2">
            <label className="recruit-cell">
              <span>Unit / यूनिट</span>
              <input name="Ex-Serviceman Unit" onInput={forceUppercase} maxLength={80} />
            </label>
            <div className="recruit-cell recruit-split-2">
              <label>
                <span>Service Period From / सेवा अवधि से</span>
                <input name="Service Period From" onInput={forceUppercase} maxLength={30} />
              </label>
              <label>
                <span>To / तक</span>
                <input name="Service Period To" onInput={forceUppercase} maxLength={30} />
              </label>
            </div>
            <label className="recruit-cell">
              <span>Rank at Discharge / सेवानिवृत्ति पद</span>
              <input name="Rank at Discharge" onInput={forceUppercase} maxLength={60} />
            </label>
            <label className="recruit-cell">
              <span>Army / Service No. / आर्मी नं.</span>
              <input name="Army / Service No" onInput={forceUppercase} maxLength={60} />
            </label>
            <label className="recruit-cell recruit-span-2">
              <span>If discharged other than honourable, explain / यदि सम्मानजनक के अलावा अन्य कारण से कार्यमुक्त हुए हों, तो स्पष्ट करें</span>
              <input name="Discharge Explanation" onInput={forceUppercase} maxLength={240} />
            </label>
          </div>
        </section>

        {/* SECTION (D) */}
        <section className="recruit-section" aria-labelledby="sec-d-title">
          <h3 id="sec-d-title" className="recruit-band">(D) PREVIOUS COMPANY EXPERIENCE / पिछली कंपनी का अनुभव</h3>
          <div className="recruit-table-scroll">
            <table className="recruit-table">
              <thead>
                <tr>
                  <th style={{ width: '4.5rem' }}>Sr. No.</th>
                  <th>Company Name (कंपनी का नाम)</th>
                  <th>Address (पता)</th>
                  <th>Contact No. (संपर्क नं.)</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2].map((row) => (
                  <tr key={row}>
                    <td className="recruit-sr">{row}</td>
                    <td><input name={`Experience ${row} Company Name`} onInput={forceUppercase} maxLength={120} aria-label={`Previous company ${row} name`} /></td>
                    <td><input name={`Experience ${row} Address`} onInput={forceUppercase} maxLength={160} aria-label={`Previous company ${row} address`} /></td>
                    <td><input name={`Experience ${row} Contact No`} type="tel" inputMode="numeric" maxLength={20} aria-label={`Previous company ${row} contact number`} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION (E) */}
        <section className="recruit-section" aria-labelledby="sec-e-title">
          <h3 id="sec-e-title" className="recruit-band">(E) FAMILY DETAILS / पारिवारिक विवरण</h3>
          <div className="recruit-table-scroll">
            <table className="recruit-table">
              <thead>
                <tr>
                  <th style={{ width: '4.5rem' }}>Sr. No.</th>
                  <th>Name (नाम)</th>
                  <th style={{ width: '6.5rem' }}>Age (आयु)</th>
                  <th>Relationship (आवेदक से संबंध)</th>
                  <th>Mobile No. (मोबाईल नं.)</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3].map((row) => (
                  <tr key={row}>
                    <td className="recruit-sr">{row}</td>
                    <td><input name={`Family ${row} Name`} onInput={forceUppercase} maxLength={100} aria-label={`Family member ${row} name`} /></td>
                    <td><input name={`Family ${row} Age`} type="number" min="0" max="120" aria-label={`Family member ${row} age`} /></td>
                    <td><input name={`Family ${row} Relationship`} onInput={forceUppercase} maxLength={60} aria-label={`Family member ${row} relationship`} /></td>
                    <td><input name={`Family ${row} Mobile No`} type="tel" inputMode="numeric" maxLength={15} aria-label={`Family member ${row} mobile number`} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION (F) */}
        <section className="recruit-section" aria-labelledby="sec-f-title">
          <h3 id="sec-f-title" className="recruit-band">(F) DOCUMENTS ATTACHED &amp; ESIC / PF DETAILS / संलग्न दस्तावेज एवं ईएसआईसी / पीएफ विवरण</h3>
          <div className="recruit-grid-2">
            {documentChecklist.map(({ id, label, hasDetail }) => (
              <div className="recruit-cell recruit-doc-item" key={id}>
                <label className="recruit-choice">
                  <input type="checkbox" name={`Document: ${label}`} value="YES" />
                  <span>{label}</span>
                </label>
                {hasDetail && (
                  <input
                    name="Other Certificate Details"
                    onInput={forceUppercase}
                    maxLength={100}
                    placeholder="SPECIFY CERTIFICATE"
                    aria-label="Any other certificate name"
                  />
                )}
              </div>
            ))}
            <label className="recruit-cell recruit-span-2">
              <span>Remarks / टिप्पणी</span>
              <input name="Documents Remarks" onInput={forceUppercase} maxLength={240} />
            </label>
          </div>

          <div className="recruit-declaration">
            <label className="recruit-choice recruit-choice-block">
              <input type="checkbox" name="Declaration Accepted" value="YES" required />
              <span>
                <strong>Declaration / घोषणा:</strong> The above information is true to the best of my knowledge. In case any information is found to be incorrect, my service may be terminated.
                <br />
                उपरोक्त जानकारी मेरी सर्वोत्तम जानकारी के अनुसार सत्य है। यदि कोई जानकारी गलत पाई जाती है, तो मेरी सेवा समाप्त की जा सकती है।
              </span>
            </label>
          </div>

          <div className="recruit-grid-2">
            <label className="recruit-cell">
              <span>1. ESIC No. (If any) / ईएसआईसी नं.</span>
              <input name="ESIC No" onInput={forceUppercase} maxLength={40} />
            </label>
            <label className="recruit-cell">
              <span>P.F. No. (If any) / पी.एफ. नं.</span>
              <input name="PF No" onInput={forceUppercase} maxLength={40} />
            </label>
            <label className="recruit-cell recruit-span-2">
              <span>2. Nominee under ESIC &amp; P.F. / ईएसआईसी और पी.एफ. के तहत नामांकित व्यक्ति *</span>
              <input name="Nominee under ESIC & PF" required onInput={forceUppercase} maxLength={120} />
            </label>
            <label className="recruit-cell recruit-span-2">
              <span>3. Nominee Address / नामांकित व्यक्ति का पता *</span>
              <input name="Nominee Address" required onInput={forceUppercase} maxLength={240} />
            </label>
          </div>
        </section>

        {/* SECTION (G) */}
        <section className="recruit-section" aria-labelledby="sec-g-title">
          <h3 id="sec-g-title" className="recruit-band">(G) UNDERTAKINGS / वचनबद्धता एवं शर्तें</h3>
          <ol className="recruit-undertakings">
            {undertakingsClauses.map(({ num, en, hi }) => (
              <li key={num}>
                <span className="recruit-clause-num">{num}.</span>
                <div>
                  <p>{en}</p>
                  <p className="recruit-hi">{hi}</p>
                </div>
              </li>
            ))}
            <li>
              <span className="recruit-clause-num">10.</span>
              <div>
                <p className="recruit-inline-clause">
                  Language Confirmation: I have been read out and explained the above facts in{' '}
                  <input
                    className="recruit-inline-input"
                    name="Language Explained In"
                    required
                    onInput={forceUppercase}
                    maxLength={40}
                    placeholder="LANGUAGE"
                    aria-label="Language explained in"
                  />{' '}
                  language, which I understand, by Shri{' '}
                  <input
                    className="recruit-inline-input"
                    name="Explained By Shri"
                    onInput={forceUppercase}
                    maxLength={80}
                    placeholder="NAME"
                    aria-label="Explained by Shri"
                  />
                  , and I agree to abide by the above terms, service rules, and standing orders applicable to me by the company.
                </p>
                <p className="recruit-hi">
                  उपरोक्त सभी तथ्य मुझे श्री द्वारा संबंधित भाषा में पढ़कर सुनाए और समझाए गए हैं, जिसे मैं समझता हूं, और मैं कंपनी द्वारा लागू उपरोक्त शर्तों, सेवा नियमों और स्थायी आदेशों का पालन करने के लिए सहमत हूं।
                </p>
              </div>
            </li>
            <li>
              <span className="recruit-clause-num">11.</span>
              <div className="recruit-full-width">
                <label className="recruit-inline-verification">
                  <span>Home Address Verification by HR / Admin / एचआर / एडमिन द्वारा घर के पते का सत्यापन:</span>
                  <input name="Home Address Verification by HR / Admin" onInput={forceUppercase} maxLength={160} placeholder="FOR HR / ADMIN USE" />
                </label>
              </div>
            </li>
          </ol>

          <div className="recruit-declaration">
            <label className="recruit-choice recruit-choice-block">
              <input type="checkbox" name="Undertakings Accepted" value="YES" required />
              <span>
                I have read and agree to all Undertakings (1&ndash;11) above / मैंने ऊपर दी गई सभी शर्तों (1&ndash;11) को पढ़ा और स्वीकार किया है। *
              </span>
            </label>
          </div>
        </section>

        {/* SIGNATURES & FINGERPRINTS */}
        <section className="recruit-section" aria-labelledby="sec-sign-title">
          <h3 id="sec-sign-title" className="recruit-band">SIGNATURES &amp; FINGERPRINTS / हस्ताक्षर एवं अंगूठे के निशान</h3>
          <div className="recruit-grid-2">
            <label className="recruit-cell recruit-span-2">
              <span>HR / Admin Name &amp; Signature (एचआर / एडमिन का नाम और हस्ताक्षर)</span>
              <input name="HR / Admin Name & Signature" onInput={forceUppercase} maxLength={120} placeholder="FOR OFFICE USE" />
            </label>

            <div className="recruit-cell recruit-sign-box">
              <h4>Signature of Witness / गवाह के हस्ताक्षर</h4>
              <label><span>Signature / हस्ताक्षर (Type Full Name) *</span><input name="Witness Signature" required onInput={forceUppercase} maxLength={100} /></label>
              <label><span>Name / नाम *</span><input name="Witness Signatory Name" required onInput={forceUppercase} maxLength={100} /></label>
              <label><span>Mobile No. / मोबाईल नं. *</span><input name="Witness Signatory Mobile" type="tel" required inputMode="numeric" maxLength={15} /></label>
            </div>

            <div className="recruit-cell recruit-sign-box">
              <h4>Signature of Applicant / आवेदक के हस्ताक्षर</h4>
              <label><span>Signature / हस्ताक्षर (Type Full Name) *</span><input name="Applicant Signature" required onInput={forceUppercase} maxLength={100} /></label>
              <label><span>Date / दिनांक *</span><input name="Application Date" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} /></label>
              <label><span>Place / स्थान *</span><input name="Application Place" required onInput={forceUppercase} defaultValue="PUNE / पुणे" maxLength={60} /></label>
            </div>

            <div className="recruit-cell recruit-fingerprint-box">
              <h4>LEFT HAND FINGERPRINTS / बाएं हाथ की उंगलियों के निशान</h4>
              {leftPrintPreview ? (
                <div className="recruit-print-preview">
                  <img src={leftPrintPreview} alt="Left hand fingerprints" />
                  <button type="button" onClick={() => setLeftPrintPreview('')}>Remove</button>
                </div>
              ) : (
                <label className="recruit-print-drop">
                  <span>Space for physical thumb/finger impressions on print, or click to upload scan</span>
                  <input type="file" accept="image/*" onChange={(e) => handleFingerprintChange('left', e)} />
                </label>
              )}
            </div>

            <div className="recruit-cell recruit-fingerprint-box">
              <h4>RIGHT HAND FINGERPRINTS / दाएं हाथ की उंगलियों के निशान</h4>
              {rightPrintPreview ? (
                <div className="recruit-print-preview">
                  <img src={rightPrintPreview} alt="Right hand fingerprints" />
                  <button type="button" onClick={() => setRightPrintPreview('')}>Remove</button>
                </div>
              ) : (
                <label className="recruit-print-drop">
                  <span>Space for physical thumb/finger impressions on print, or click to upload scan</span>
                  <input type="file" accept="image/*" onChange={(e) => handleFingerprintChange('right', e)} />
                </label>
              )}
            </div>
          </div>
        </section>

        {submissionError && (
          <div className="recruit-alert recruit-alert-error" role="alert">
            <span>{submissionError}</span>
          </div>
        )}

        {submittedSummary && (
          <div className="recruit-alert recruit-alert-success" role="status">
            <CheckCircle2 size={20} aria-hidden="true" />
            <div>
              <strong>Recruitment &amp; Enrolment Form prepared successfully!</strong>
              <p>
                {RECRUITMENT_MAIL_CONFIG.endpoint
                  ? 'Your application has been submitted to Iconic Security HR.'
                  : 'Email delivery is ready to be connected once the HR email is provided. You can download a copy or print/save this completed form as a PDF right now.'}
              </p>
              <div className="recruit-success-actions">
                <button type="button" className="button button-gold" onClick={downloadCopy}>
                  <Download size={16} aria-hidden="true" /> Download Application (.txt)
                </button>
                <button type="button" className="button" onClick={() => window.print()}>
                  <Printer size={16} aria-hidden="true" /> Print / Save PDF
                </button>
              </div>
            </div>
          </div>
        )}

        <footer className="recruit-submit-bar">
          <button type="submit" className="button button-gold" disabled={submitting}>
            <Mail size={17} aria-hidden="true" />
            {submitting ? 'Submitting Form...' : 'Submit Recruitment & Enrolment Form'}
          </button>
        </footer>
      </form>
    </section>
  );
}
