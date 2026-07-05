// Morse Code Dictionary Matrix
const MORSE_CODE = {
  'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
  'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
  'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
  'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
  'Y': '-.--', 'Z': '--..', '0': '-----', '1': '.----', '2': '..---', 
  '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...', 
  '8': '---..', '9': '----.'
};

const REVERSE_MORSE = Object.fromEntries(
  Object.entries(MORSE_CODE).map(([letter, morse]) => [morse, letter])
);

// Punctuation token mapping array to safely isolate grammar rules from Morse parsing
const PUNCTUATION_MAP = {
  '.': 'ptPERIODpt',
  ',': 'ptCOMMApt',
  '?': 'ptQUESTIONpt',
  ';': 'ptSEMICOLONpt',
  ':': 'ptCOLONpt',
  '"': 'ptDQUOTEpt',
  "'": 'ptSQUOTEpt',
  '(': 'ptLPARENpt',
  ')': 'ptRPARENpt'
};

const REVERSE_PUNCTUATION_MAP = Object.fromEntries(
  Object.entries(PUNCTUATION_MAP).map(([symbol, token]) => [token, symbol])
);

function decodePreciseMorse(morseStr, caseMap) {
  const words = morseStr.split('//');
  let caseIndex = 0;

  const decodedWords = words.map(word => {
    const letters = word.split('/');
    return letters
      .map(letter => {
        // Intercept custom punctuation labels before decoding via standard map tables
        if (REVERSE_PUNCTUATION_MAP[letter]) {
          return REVERSE_PUNCTUATION_MAP[letter];
        }

        const decodedChar = REVERSE_MORSE[letter] || '';
        if (!decodedChar) return '';
        if (/[0-9]/.test(decodedChar)) return decodedChar;

        const isUpperCase = caseMap[caseIndex] === '1';
        caseIndex++;
        return isUpperCase ? decodedChar.toUpperCase() : decodedChar.toLowerCase();
      })
      .join('');
  });
  
  return decodedWords.join(' ').trim();
}

/**
 * Encodes plain text into Umer's Paradox cipher bitstream matrix
 * @param {string} input 
 * @returns {{output: string}}
 */
export function encodeParadox(input) {
  // Sanitize input to completely permit alphanumerics, spaces, and tracked punctuation markers
  const allowedCharsRegex = /[A-Za-z0-9 \.,\?;:""'\(\)]/g;
  const matches = input.match(allowedCharsRegex);
  const sanitizedInput = matches ? matches.join('') : '';

  if (!sanitizedInput.trim()) {
    throw new Error("Input string must contain valid transportable characters.");
  }

  let caseMap = '';
  for (let char of sanitizedInput) {
    if (char !== ' ' && !PUNCTUATION_MAP[char]) {
      caseMap += (char === char.toUpperCase() && char !== char.toLowerCase()) ? '1' : '0';
    }
  }

  const wordUnits = sanitizedInput.split(/\s+/);
  const morseWords = wordUnits.map(word => {
    return word.split('').map(char => {
      if (PUNCTUATION_MAP[char]) {
        return PUNCTUATION_MAP[char];
      }
      return MORSE_CODE[char.toUpperCase()] || '';
    }).join('/');
  });

  let morseStr = morseWords.join('//');
  const streamWithCase = `${morseStr}|${caseMap}`;

  let bracketStr = streamWithCase.replace(/\./g, '[]').replace(/-/g, '{}');

  const fillers = ['$', '#', '@', '%', '*', '&'];
  let bracketArray = bracketStr.split('');
  const numFillers = Math.floor(Math.random() * 3) + 3; 
  
  for (let k = 0; k < numFillers; k++) {
    if (bracketArray.length === 0) break;
    const randPos = Math.floor(Math.random() * bracketArray.length);
    const randFiller = fillers[Math.floor(Math.random() * fillers.length)];
    bracketArray.splice(randPos, 0, randFiller);
  }
  const filledStr = bracketArray.join('');

  let binaryStr = '';
  for (let i = 0; i < filledStr.length; i++) {
    binaryStr += filledStr.charCodeAt(i).toString(2).padStart(8, '0');
  }

  return {
    output: binaryStr
  };
}

/**
 * Decodes Umer's Paradox cipher bitstream matrix back to text
 * @param {string} input 
 * @returns {{output: string}}
 */
export function decodeParadox(input) {
  const cleanBinary = input.replace(/[^01]/g, '');
  if (cleanBinary.length % 8 !== 0) {
    throw new Error("Bitstream Fragmentation Error! String length must strictly form complete 8-bit octet structures.");
  }

  let asciiStr = '';
  for (let i = 0; i < cleanBinary.length; i += 8) {
    asciiStr += String.fromCharCode(parseInt(cleanBinary.substring(i, i + 8), 2));
  }

  // Include alpha tracking letters to extract structural custom punctuation keywords unharmed
  const targetTokens = asciiStr.replace(/[^\[\]\{\}\/\|01a-zA-Z]/g, '');
  const parts = targetTokens.split('|');
  const bracketPart = parts[0] || '';
  const caseMapPart = parts[1] || '';

  let convertedMorse = '';
  let matrixIdx = 0;
  while (matrixIdx < bracketPart.length) {
    if (bracketPart[matrixIdx] === '/') {
      convertedMorse += '/';
      matrixIdx++;
    } else if (bracketPart.substring(matrixIdx, matrixIdx + 2) === '[]') {
      convertedMorse += '.';
      matrixIdx += 2;
    } else if (bracketPart.substring(matrixIdx, matrixIdx + 2) === '{}') {
      convertedMorse += '-';
      matrixIdx += 2;
    } else {
      // Assemble standard alphabetic string tokens representing grammar identifiers
      let textToken = '';
      while (matrixIdx < bracketPart.length && /[a-zA-Z]/.test(bracketPart[matrixIdx])) {
        textToken += bracketPart[matrixIdx];
        matrixIdx++;
      }
      convertedMorse += textToken;
    }
  }

  const plainTextOutput = decodePreciseMorse(convertedMorse, caseMapPart);
  
  return {
    output: plainTextOutput
  };
}