// Voice Answer Parser for Telugu, English, and Hybrid Telugu-English inputs

export interface ParsedAnswer {
  field: string;
  rawValue: string;
  parsedValue: string | number;
  isValid: boolean;
  confirmationMessage: {
    te: string;
    en: string;
  };
  errorMessage?: {
    te: string;
    en: string;
  };
}

// Convert word numbers in English and Telugu to numeric values
const TELUGU_NUMBER_WORDS: Record<string, number> = {
  'ఒకటి': 1, 'ఒక': 1, 'రెండు': 2, 'మూడు': 3, 'నాలుగు': 4, 'ఐదు': 5, 'అయిదు': 5,
  'ఆరు': 6, 'ఏడు': 7, 'ఎనిమిది': 8, 'తొమ్మిది': 9, 'పది': 10, 'పదకొండు': 11,
  'పన్నెండు': 12, 'పదమూడు': 13, 'పదునాలుగు': 14, 'పదిహేను': 15, 'పదహారు': 16,
  'పదిహేడు': 17, 'పద్దెనిమిది': 18, 'పంతొమ్మిది': 19, 'ఇరవై': 20, 'ముప్పై': 30,
  'నలభై': 40, 'యాభై': 50, 'అరవై': 60, 'దెబ్బై': 70, 'ఎనభై': 80, 'తొంబై': 90, 'వంద': 100
};

const ENGLISH_NUMBER_WORDS: Record<string, number> = {
  'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'seven': 7,
  'eight': 8, 'nine': 9, 'ten': 10, 'eleven': 11, 'twelve': 12, 'thirteen': 13,
  'fourteen': 14, 'fifteen': 15, 'sixteen': 16, 'seventeen': 17, 'eighteen': 18,
  'nineteen': 19, 'twenty': 20, 'thirty': 30, 'forty': 40, 'fifty': 50,
  'sixty': 60, 'seventy': 70, 'eighty': 80, 'ninety': 90, 'hundred': 100
};

// Parse Number (for Age and Income)
export const parseNumber = (text: string): number | null => {
  const clean = text.toLowerCase().trim();
  
  // 1. Check direct digits (e.g. "35", "250000", "2.5")
  const digits = clean.match(/\d+(\.\d+)?/g);
  if (digits && digits.length > 0) {
    let num = parseFloat(digits[0]);
    if (clean.includes('lakh') || clean.includes('లక్ష') || clean.includes('లక్షలు')) {
      num = num * 100000;
    } else if (clean.includes('thousand') || clean.includes('వేలు') || clean.includes('వేల') || clean.includes('k')) {
      num = num * 1000;
    }
    return Math.round(num);
  }

  // 2. Word parsing for Income (e.g., "రెండు లక్షలు" -> 200000)
  let lakhMultiplier = 0;
  let thousandMultiplier = 0;

  if (clean.includes('లక్షలు') || clean.includes('లక్ష') || clean.includes('lakh')) {
    if (clean.includes('ఒక') || clean.includes('one') || clean.includes('1')) lakhMultiplier = 1;
    else if (clean.includes('రెండు') || clean.includes('two') || clean.includes('2')) lakhMultiplier = 2;
    else if (clean.includes('మూడు') || clean.includes('three') || clean.includes('3')) lakhMultiplier = 3;
    else if (clean.includes('నాలుగు') || clean.includes('four') || clean.includes('4')) lakhMultiplier = 4;
    else if (clean.includes('ఐదు') || clean.includes('five') || clean.includes('5')) lakhMultiplier = 5;
    else lakhMultiplier = 1; // Default 1 lakh if just mentioned lakh
  }

  if (clean.includes('యాభై వేలు') || clean.includes('fifty thousand')) thousandMultiplier = 50;
  else if (clean.includes('వేలు') || clean.includes('thousand')) {
    if (clean.includes('యాభై')) thousandMultiplier = 50;
    else if (clean.includes('ముప్పై')) thousandMultiplier = 30;
    else thousandMultiplier = 10;
  }

  if (lakhMultiplier > 0 || thousandMultiplier > 0) {
    return (lakhMultiplier * 100000) + (thousandMultiplier * 1000);
  }

  // 3. Word parsing for Age (e.g., "twenty five")
  for (const [word, val] of Object.entries({ ...TELUGU_NUMBER_WORDS, ...ENGLISH_NUMBER_WORDS })) {
    if (clean.includes(word)) {
      return val;
    }
  }

  return null;
};

// Main Answer Parser Function
export const parseVoiceAnswer = (fieldKey: string, text: string): ParsedAnswer => {
  const raw = text.trim();
  const lower = raw.toLowerCase();

  switch (fieldKey) {
    case 'name': {
      // Strip common speech prefixes and suffixes in Telugu, Teluglish, and English
      let cleanName = raw
        .replace(/^(నా పేరు|నా పేరును|మా పేరు|నన్ను|నాది|మాది|నా నేమ్|నాపేరు|నా యొక్క పేరు|పేరు|my name is|my name|i am|this is|myself|naam|name is|naa peru|na peru|na name|naperu|naa name|mee name|naa pypu|name|my name's)/i, '')
        .replace(/(అని చెప్పండి|అండి|గాడు|అని ఉంది|కూడా|ఉంది|అని|పిలుస్తారు|అని పిలుస్తారు|నండి|రా|గారు|అండి|వచ్చి|వచ్చేసి)$/i, '')
        .trim();
      
      // Remove leading punctuation or colons if present
      cleanName = cleanName.replace(/^[::\-_\s]+/, '').trim();

      if (!cleanName || cleanName.length < 2) {
        cleanName = raw.trim();
      }

      // Capitalize each word nicely
      cleanName = cleanName.split(/\s+/).map(w => w.length > 0 ? w.charAt(0).toUpperCase() + w.slice(1) : '').join(' ');

      return {
        field: 'name',
        rawValue: raw,
        parsedValue: cleanName,
        isValid: cleanName.length >= 2,
        confirmationMessage: {
          te: `సరే, మీ పేరు ${cleanName} అని నమోదు చేశాను.`,
          en: `Okay, saved your name as ${cleanName}.`
        },
        errorMessage: {
          te: 'క్షమించండి, మీ పేరు నాకు స్పష్టంగా అర్థం కాలేదు. దయచేసి మీ పేరు స్పష్టంగా చెప్పండి.',
          en: 'Sorry, I could not understand your name clearly. Please repeat your name.'
        }
      };
    }

    case 'age': {
      const parsedAge = parseNumber(raw);
      const isValid = parsedAge !== null && parsedAge >= 1 && parsedAge <= 120;

      return {
        field: 'age',
        rawValue: raw,
        parsedValue: isValid ? parsedAge : '',
        isValid,
        confirmationMessage: {
          te: `సరే, మీ వయస్సు ${parsedAge} సంవత్సరాలుగా నమోదు చేశాను.`,
          en: `Okay, recorded your age as ${parsedAge} years.`
        },
        errorMessage: {
          te: 'క్షమించండి, మీ వయస్సు స్పష్టంగా అర్థం కాలేదు. దయచేసి మీ వయస్సును సంఖ్యలో చెప్పండి (ఉదాహరణకు 35).',
          en: 'Sorry, could not understand your age. Please state your age clearly in numbers.'
        }
      };
    }

    case 'gender': {
      let gender = 'Male';
      if (lower.includes('ఆడ') || lower.includes('స్త్రీ') || lower.includes('మహిళ') || lower.includes('female') || lower.includes('woman') || lower.includes('girl')) {
        gender = 'Female';
      } else if (lower.includes('మగ') || lower.includes('పురుషుడు') || lower.includes('male') || lower.includes('man') || lower.includes('boy')) {
        gender = 'Male';
      } else if (lower.includes('trans') || lower.includes('ట్రాన్స్')) {
        gender = 'Transgender';
      }

      const genderTel = gender === 'Male' ? 'పురుషుడు' : gender === 'Female' ? 'మహిళ' : 'ట్రాన్స్జెండర్';

      return {
        field: 'gender',
        rawValue: raw,
        parsedValue: gender,
        isValid: true,
        confirmationMessage: {
          te: `సరే, లింగం ${genderTel} అని నమోదు చేశాను.`,
          en: `Okay, recorded gender as ${gender}.`
        }
      };
    }

    case 'education': {
      let edu = 'Undergraduate (B.A / B.Sc / B.Com / B.Tech)';
      if (lower.includes('చదువుకోలేదు') || lower.includes('చదువు లేదు') || lower.includes('illiterate') || lower.includes('no education')) {
        edu = 'Illiterate / Formal Education N/A';
      } else if (lower.includes('10th') || lower.includes('10') || lower.includes('పదో') || lower.includes('tenth') || lower.includes('secondary')) {
        edu = 'Secondary (Class 10th)';
      } else if (lower.includes('12th') || lower.includes('12') || lower.includes('ఇంటర్') || lower.includes('inter') || lower.includes('higher secondary')) {
        edu = 'Higher Secondary (Class 12th)';
      } else if (lower.includes('diploma') || lower.includes('iti') || lower.includes('డిప్లొమా')) {
        edu = 'Diploma / ITI';
      } else if (lower.includes('degree') || lower.includes('డిగ్రీ') || lower.includes('btech') || lower.includes('graduation') || lower.includes('undergraduate')) {
        edu = 'Undergraduate (B.A / B.Sc / B.Com / B.Tech)';
      } else if (lower.includes('pg') || lower.includes('post') || lower.includes('master') || lower.includes('mtech') || lower.includes('mba')) {
        edu = 'Postgraduate (M.A / M.Sc / M.Tech / MBA)';
      } else if (lower.includes('phd') || lower.includes('doctorate')) {
        edu = 'Doctorate / PhD';
      } else if (lower.includes('8th') || lower.includes('బడి') || lower.includes('school')) {
        edu = 'Primary School (Up to 8th)';
      }

      return {
        field: 'education',
        rawValue: raw,
        parsedValue: edu,
        isValid: true,
        confirmationMessage: {
          te: `సరే, విద్యార్హత ${edu} అని నమోదు చేశాను.`,
          en: `Okay, recorded education level as ${edu}.`
        }
      };
    }

    case 'occupation': {
      let occ = 'Farmer / Agricultural Worker';
      if (lower.includes('farmer') || lower.includes('వ్యవసాయం') || lower.includes('రైతు') || lower.includes('చేను') || lower.includes('వ్యవసాయ')) {
        occ = 'Farmer / Agricultural Worker';
      } else if (lower.includes('student') || lower.includes('చదువుకుంటున్నాను') || lower.includes('విద్యార్థి') || lower.includes('కాలేజీ')) {
        occ = 'Student';
      } else if (lower.includes('private') || lower.includes('ఉద్యోగం') || lower.includes('job') || lower.includes('సాలరీ')) {
        occ = 'Salaried / Private Employee';
      } else if (lower.includes('government') || lower.includes('govt') || lower.includes('ప్రభుత్వ')) {
        occ = 'Government Employee';
      } else if (lower.includes('business') || lower.includes('వ్యాపారం') || lower.includes('షాపు') || lower.includes('సొంత')) {
        occ = 'Self-Employed / Business Owner';
      } else if (lower.includes('artisan') || lower.includes('చేతి') || lower.includes('వృత్తి') || lower.includes('కుటీర')) {
        occ = 'Artisan / Craftsperson / Vendor';
      } else if (lower.includes('unemployed') || lower.includes('ఖాళీ') || lower.includes('ఉద్యోగం లేదు')) {
        occ = 'Unemployed / Jobseeker';
      } else if (lower.includes('housewife') || lower.includes('homemaker') || lower.includes('గృహిణి') || lower.includes('ఇంటి')) {
        occ = 'Homemaker / Domestic Worker';
      } else if (lower.includes('senior') || lower.includes('retired') || lower.includes('పింఛన్')) {
        occ = 'Retired / Senior Citizen';
      }

      return {
        field: 'occupation',
        rawValue: raw,
        parsedValue: occ,
        isValid: true,
        confirmationMessage: {
          te: `సరే, వృత్తి ${occ} గా నమోదు చేశాను.`,
          en: `Okay, recorded occupation as ${occ}.`
        }
      };
    }

    case 'annualIncome': {
      const parsedIncome = parseNumber(raw);
      const isValid = parsedIncome !== null && parsedIncome >= 0;

      return {
        field: 'annualIncome',
        rawValue: raw,
        parsedValue: isValid ? parsedIncome : 180000,
        isValid: isValid,
        confirmationMessage: {
          te: `సరే, మీ వార్షిక ఆదాయం ₹${parsedIncome?.toLocaleString('en-IN')} గా నమోదు చేశాను.`,
          en: `Okay, recorded annual income as ₹${parsedIncome?.toLocaleString('en-IN')}.`
        },
        errorMessage: {
          te: 'క్షమించండి, వార్షిక ఆదాయం సరిగ్గా అర్థం కాలేదు. దయచేసి ఆదాయాన్ని సంఖ్యలో చెప్పండి (ఉదాహరణకు రెండు లక్షలు లేదా 200000).',
          en: 'Sorry, could not parse annual income. Please state in numbers or lakhs (e.g. 2 Lakhs).'
        }
      };
    }

    case 'state': {
      let stateName = 'Andhra Pradesh';
      if (lower.includes('ఆంధ్ర') || lower.includes('andhra') || lower.includes('ap')) {
        stateName = 'Andhra Pradesh';
      } else if (lower.includes('తెలంగాణ') || lower.includes('telangana') || lower.includes('ts')) {
        stateName = 'Telangana';
      } else if (lower.includes('తమిళనాడు') || lower.includes('tamil')) {
        stateName = 'Tamil Nadu';
      } else if (lower.includes('కర్ణాటక') || lower.includes('karnataka')) {
        stateName = 'Karnataka';
      } else if (lower.includes('మహారాష్ట్ర') || lower.includes('maharashtra')) {
        stateName = 'Maharashtra';
      } else {
        // Search in all Indian states
        const match = [
          'Andhra Pradesh', 'Telangana', 'Tamil Nadu', 'Karnataka', 'Kerala',
          'Maharashtra', 'Gujarat', 'Delhi', 'Uttar Pradesh', 'West Bengal', 'Odisha', 'Punjab'
        ].find(s => s.toLowerCase().includes(lower) || lower.includes(s.toLowerCase()));
        if (match) stateName = match;
      }

      return {
        field: 'state',
        rawValue: raw,
        parsedValue: stateName,
        isValid: true,
        confirmationMessage: {
          te: `సరే, రాష్ట్రం ${stateName} గా నమోదు చేశాను.`,
          en: `Okay, recorded state as ${stateName}.`
        }
      };
    }

    case 'district': {
      let cleanDistrict = raw
        .replace(/^(మా జిల్లా|జిల్లా|district|in|మాది|మా ఉన్న)/i, '')
        .replace(/(జిల్లా|district)$/i, '')
        .trim();

      if (!cleanDistrict) cleanDistrict = raw;
      cleanDistrict = cleanDistrict.charAt(0).toUpperCase() + cleanDistrict.slice(1);

      return {
        field: 'district',
        rawValue: raw,
        parsedValue: cleanDistrict,
        isValid: true,
        confirmationMessage: {
          te: `సరే, జిల్లా ${cleanDistrict} అని నమోదు చేశాను.`,
          en: `Okay, recorded district as ${cleanDistrict}.`
        }
      };
    }

    case 'category': {
      let category = 'General';
      if (lower.includes('sc') || lower.includes('ఎస్సీ') || lower.includes('ఎస్ సీ')) {
        category = 'SC';
      } else if (lower.includes('st') || lower.includes('ఎస్టీ') || lower.includes('ఎస్ టీ')) {
        category = 'ST';
      } else if (lower.includes('obc') || lower.includes('ఓబీసీ') || lower.includes('bc') || lower.includes('బీసీ')) {
        category = 'OBC';
      } else if (lower.includes('ews') || lower.includes('ఈడబ్ల్యూఎస్')) {
        category = 'EWS';
      } else if (lower.includes('minority') || lower.includes('మైనారిటీ')) {
        category = 'Minority';
      } else if (lower.includes('general') || lower.includes('ఓపెన్') || lower.includes('జనరల్')) {
        category = 'General';
      }

      return {
        field: 'category',
        rawValue: raw,
        parsedValue: category,
        isValid: true,
        confirmationMessage: {
          te: `సరే, సామాజిక వర్గం ${category} గా నమోదు చేశాను.`,
          en: `Okay, recorded category as ${category}.`
        }
      };
    }

    case 'disability': {
      let dis = 'None';
      if (lower.includes('no') || lower.includes('లేవు') || lower.includes('లేదు') || lower.includes('నార్మల్') || lower.includes('none') || lower.includes('ఏమీ లేదు')) {
        dis = 'None';
      } else if (lower.includes('yes') || lower.includes('ఉంది') || lower.includes('వైకల్యం') || lower.includes('దివ్యాంగుల')) {
        dis = 'Locomotor Disability';
      }

      const disTel = dis === 'None' ? 'ఏమీ లేదు (నార్మల్)' : 'శారీరక వైకల్యం ఉంది';

      return {
        field: 'disability',
        rawValue: raw,
        parsedValue: dis,
        isValid: true,
        confirmationMessage: {
          te: `సరే, వైకల్యం వివరం ${disTel} గా నమోదు చేశాను.`,
          en: `Okay, recorded disability status as ${dis}.`
        }
      };
    }

    default:
      return {
        field: fieldKey,
        rawValue: raw,
        parsedValue: raw,
        isValid: true,
        confirmationMessage: {
          te: `సేవ్ అయింది: ${raw}`,
          en: `Saved: ${raw}`
        }
      };
  }
};
