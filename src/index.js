const MORSE_TABLE = {
  '.-': 'a',
  '-...': 'b',
  '-.-.': 'c',
  '-..': 'd',
  '.': 'e',
  '..-.': 'f',
  '--.': 'g',
  '....': 'h',
  '..': 'i',
  '.---': 'j',
  '-.-': 'k',
  '.-..': 'l',
  '--': 'm',
  '-.': 'n',
  '---': 'o',
  '.--.': 'p',
  '--.-': 'q',
  '.-.': 'r',
  '...': 's',
  '-': 't',
  '..-': 'u',
  '...-': 'v',
  '.--': 'w',
  '-..-': 'x',
  '-.--': 'y',
  '--..': 'z',
  '.----': '1',
  '..---': '2',
  '...--': '3',
  '....-': '4',
  '.....': '5',
  '-....': '6',
  '--...': '7',
  '---..': '8',
  '----.': '9',
  '-----': '0',
};

function decode(expr) {
  const encodedWords = expr.split('**********');
  const decodedWords = encodedWords.map((encodedWord) => {
    if (encodedWord.length === 0) {
      return '';
    }
    const letterChunks = encodedWord.match(/.{10}/g);
    const decodedLetters = letterChunks.map((chunk) => {
      const morseBinary = chunk.replace(/^0+/, '');
      const morseCode = (morseBinary.match(/.{2}/g) || [])
        .map((pair) => {
          if (pair === '10') {
            return '.';
          }
          if (pair === '11') {
            return '-';
          }
          return '';
        })
        .join('');
      return MORSE_TABLE[morseCode.toLowerCase()];
    });
    return decodedLetters.join('');
  });
  return decodedWords.join(' ');
}
module.exports = decode;
