export interface WhiteHatChallenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  type: string;
  initialCode: string;
  testCases: { input?: string; key?: string; expected: string }[];
  hint: string;
}

export const whitehatChallenges: WhiteHatChallenge[] = [
  {
    id: 'password_strength',
    title: 'Password Strength Checker',
    description: 'Write a function that checks password strength. Rules: 8+ chars, must include uppercase, lowercase, digit, and special character.',
    difficulty: 'easy',
    type: 'whitehat',
    initialCode: `def check_password(password):
    # Return "weak", "medium", or "strong"
    # weak: fails any rule
    # medium: meets all rules but < 12 chars
    # strong: meets all rules and >= 12 chars
    pass`,
    testCases: [
      { input: 'pass', expected: 'weak' },
      { input: 'Password1!', expected: 'medium' },
      { input: 'SuperSecure123!', expected: 'strong' },
      { input: 'ONLYUPPER1!', expected: 'weak' },
      { input: 'lowercase1!', expected: 'weak' },
      { input: 'NoSpecialChar1', expected: 'weak' },
      { input: 'abcdefgh1!', expected: 'medium' },
      { input: 'Abcd1234!@#$', expected: 'strong' },
    ],
    hint: 'Use regex or character checks: any(c.isupper()), any(c.islower()), any(c.isdigit()), any(c in "!@#$%^&*()" for c in s)',
  },
  {
    id: 'caesar_cipher',
    title: 'Caesar Cipher',
    description: 'Implement a Caesar cipher that encodes and decodes a message by shifting letters by a given number.',
    difficulty: 'easy',
    type: 'whitehat',
    initialCode: `def caesar(text, shift, decode=False):
    # If decode is True, reverse the shift
    # Only shift letters a-z and A-Z, preserve case
    # Return the transformed string
    pass`,
    testCases: [
      { input: 'abc,shift=3', expected: 'def' },
      { input: 'xyz,shift=3', expected: 'abc' },
      { input: 'Hello,shift=5', expected: 'Mjqqt' },
      { input: 'Mjqqt,shift=5,decode=True', expected: 'Hello' },
      { input: 'ABC,shift=1', expected: 'BCD' },
      { input: 'Zoo,shift=1', expected: 'App' },
      { input: '123!@#,shift=5', expected: '123!@#' },
      { input: 'abc,shift=26', expected: 'abc' },
    ],
    hint: 'Use ord() and chr() with modulo 26. Wrap around: chr((ord(c) - 97 + shift) % 26 + 97) for lowercase.',
  },
  {
    id: 'xor_cipher',
    title: 'XOR Cipher',
    description: 'Implement XOR encryption/decryption. XOR each character with a key byte. XOR is symmetric so encode === decode.',
    difficulty: 'medium',
    type: 'whitehat',
    initialCode: `def xor_cipher(text, key):
    # XOR each character's ordinal value with the key (integer)
    # Return the resulting string
    pass`,
    testCases: [
      { input: 'hello,key=42', expected: '\\x06\\x2d\\x2c\\x2c\\x2f' },
      { input: '\\x06\\x2d\\x2c\\x2c\\x2f,key=42', expected: 'hello' },
      { input: 'test,key=255', expected: '\\x9b\\x9a\\x93\\x9a' },
      { input: 'ABC,key=0', expected: 'ABC' },
      { input: '', key: '123', expected: '' },
    ],
    hint: 'Use chr(ord(c) ^ key) for each character. Remember XOR is its own inverse.',
  },
  {
    id: 'log_parser',
    title: 'Log Parser',
    description: 'Parse a log file format where each line is "LEVEL: MESSAGE". Count occurrences of each level (INFO, WARN, ERROR, DEBUG).',
    difficulty: 'medium',
    type: 'whitehat',
    initialCode: `def parse_logs(log_text):
    # Return a dict with counts for each level
    # Lines without LEVEL: prefix should be ignored
    pass`,
    testCases: [
      { input: 'INFO: Started\\nERROR: Crash\\nINFO: Retry', expected: '{"INFO":2,"ERROR":1,"WARN":0,"DEBUG":0}' },
      { input: 'WARN: Low memory\\nDEBUG: var=42\\nERROR: OOM\\nERROR: Kill', expected: '{"INFO":0,"ERROR":2,"WARN":1,"DEBUG":1}' },
      { input: '', expected: '{"INFO":0,"ERROR":0,"WARN":0,"DEBUG":0}' },
      { input: 'INFO: OK\\nbad line\\nERROR: Fail', expected: '{"INFO":1,"ERROR":1,"WARN":0,"DEBUG":0}' },
    ],
    hint: 'Split by newlines, then for each line check if it matches "LEVEL:" pattern using line.startswith() or split(":").',
  },
  {
    id: 'hex_decoder',
    title: 'Hex Decoder',
    description: 'Decode a hex-encoded message. Each pair of hex characters represents a byte. Convert to ASCII string.',
    difficulty: 'easy',
    type: 'whitehat',
    initialCode: `def decode_hex(hex_string):
    # Convert hex string to ASCII
    # Ignore spaces, handle both upper and lowercase hex
    pass`,
    testCases: [
      { input: '48656c6c6f', expected: 'Hello' },
      { input: '776f726c64', expected: 'world' },
      { input: '48656c6c6f20776f726c64', expected: 'Hello world' },
      { input: '', expected: '' },
      { input: '616263', expected: 'abc' },
    ],
    hint: 'Use bytes.fromhex(hex_string).decode("ascii") or iterate pairs: chr(int(hex_string[i:i+2], 16)).',
  },
];
