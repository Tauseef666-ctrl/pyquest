import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import MatrixBg from '../components/MatrixBg';
import TerminalText from '../components/TerminalText';

const bootLines = [
  'Loading Python kernel...',
  'Initializing modules...',
  'Setting environment...',
  'Ready.',
];

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0, y: -24 },
};

export function Splash() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (step < bootLines.length - 1) {
      const t = setTimeout(() => setStep((s) => s + 1), 700);
      return () => clearTimeout(t);
    } else if (step === bootLines.length - 1) {
      const t = setTimeout(() => setDone(true), 600);
      return () => clearTimeout(t);
    }
  }, [step]);

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => navigate('/home', { replace: true }), 800);
      return () => clearTimeout(t);
    }
  }, [done, navigate]);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.5 }}
      style={{
        minHeight: '100vh',
        backgroundColor: '#0a0e14',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <MatrixBg opacity={0.04} />

      <h1
        style={{
          fontFamily: "'Fira Code', monospace",
          fontSize: 48,
          fontWeight: 700,
          color: '#00ff9c',
          textShadow: '0 0 40px #00ff9c, 0 0 80px #00ff9c44',
          marginBottom: 48,
          letterSpacing: 2,
        }}
      >
        PyQuest
      </h1>

      <div
        style={{
          fontFamily: "'Fira Code', monospace",
          fontSize: 14,
          color: '#00ff9c',
          maxWidth: 400,
          width: '100%',
        }}
      >
        {bootLines.slice(0, step + 1).map((line, i) => (
          <div key={i} style={{ marginBottom: 8, minHeight: 22 }}>
            {i < step ? (
              <span style={{ color: '#39d6ff' }}>{line}</span>
            ) : (
              <TerminalText text={line} speed={25} />
            )}
          </div>
        ))}
        {done && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ color: '#00ff9c', marginTop: 24, fontSize: 16 }}
          >
            ✓ System ready. Launching...
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
