import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { CHAPTERS } from '../data/chapters';
import MatrixBg from '../components/MatrixBg';
import GlassCard from '../components/GlassCard';
import ProgressBar from '../components/ProgressBar';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
};

const KONAMI_SEQ = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a',
];

export function Home() {
  const navigate = useNavigate();
  const { progress, bossLevel, setEasterEggUnlocked, updateStreak } = useAppStore();
  const [showEasterNotif, setShowEasterNotif] = useState(false);
  const seqRef = useRef<string[]>([]);

  useEffect(() => {
    updateStreak();
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      seqRef.current = [...seqRef.current.slice(-9), e.key];
      if (seqRef.current.length === 10 && seqRef.current.every((k, i) => k === KONAMI_SEQ[i])) {
        setEasterEggUnlocked();
        setShowEasterNotif(true);
        seqRef.current = [];
        setTimeout(() => setShowEasterNotif(false), 4000);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const currentChapter = CHAPTERS.find((c) => c.id === progress.currentChapter) || CHAPTERS[0];
  const cp = progress.chapterProgress[currentChapter.id];
  const chPct = cp
    ? [cp.theoryDone, cp.challengesCompleted.length > 0, (cp.quizScore ?? 0) > 0, cp.funTaskDone]
        .filter(Boolean).length * 25
    : 0;

  const dailyGoalDone = progress.lastActiveDate === new Date().toISOString().split('T')[0];

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3 }}
      style={{
        minHeight: '100vh',
        backgroundColor: '#0a0e14',
        padding: '24px 16px 100px',
        position: 'relative',
        fontFamily: "'Fira Code', monospace",
      }}
    >
      <MatrixBg opacity={0.03} />

      <h1
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: '#00ff9c',
          textShadow: '0 0 20px #00ff9c66',
          marginBottom: 24,
        }}
      >
        PyQuest
      </h1>

      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <GlassCard style={{ flex: 1 }} glowColor="#00ff9c">
          <p style={{ fontSize: 11, color: '#ffffff88', marginBottom: 4 }}>Level</p>
          <p style={{ fontSize: 24, fontWeight: 700, color: '#00ff9c' }}>{progress.level}</p>
          <ProgressBar value={progress.totalXP} max={progress.level * 500} thin />
        </GlassCard>
        <GlassCard style={{ flex: 1 }} glowColor="#39d6ff">
          <p style={{ fontSize: 11, color: '#ffffff88', marginBottom: 4 }}>Streak</p>
          <p style={{ fontSize: 24, fontWeight: 700, color: '#39d6ff' }}>{progress.streak}🔥</p>
        </GlassCard>
        <GlassCard style={{ flex: 1 }} glowColor="#ffd700">
          <p style={{ fontSize: 11, color: '#ffffff88', marginBottom: 4 }}>Total XP</p>
          <p style={{ fontSize: 24, fontWeight: 700, color: '#ffd700' }}>{progress.totalXP}</p>
        </GlassCard>
      </div>

      <GlassCard style={{ marginBottom: 16 }} glowColor="#00ff9c">
        <p style={{ fontSize: 12, color: '#ffffff99', marginBottom: 8 }}>Continue Learning</p>
        <p style={{ fontSize: 16, fontWeight: 600, color: '#ffffff', marginBottom: 8 }}>
          {currentChapter.title}
        </p>
        <ProgressBar value={chPct} label="Chapter Progress" />
        <button
          onClick={() => navigate(`/chapter/${currentChapter.id}`)}
          style={{
            marginTop: 12,
            width: '100%',
            padding: '10px 0',
            borderRadius: 12,
            border: '1px solid #00ff9c44',
            backgroundColor: '#00ff9c18',
            color: '#00ff9c',
            fontFamily: "'Fira Code', monospace",
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          ▶ Resume Chapter
        </button>
      </GlassCard>

      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        <GlassCard
          onClick={() => navigate('/practice')}
          hoverable
          style={{ flex: 1, textAlign: 'center', cursor: 'pointer' }}
          glowColor="#39d6ff"
        >
          <p style={{ fontSize: 13, color: '#39d6ff', fontWeight: 600 }}>⚔️ Practice Arena</p>
        </GlassCard>
        {bossLevel.unlocked && (
          <GlassCard
            onClick={() => navigate('/boss')}
            hoverable
            style={{ flex: 1, textAlign: 'center', cursor: 'pointer' }}
            glowColor="#ff4444"
          >
            <p style={{ fontSize: 13, color: '#ff4444', fontWeight: 600 }}>👾 Boss Level</p>
          </GlassCard>
        )}
        <GlassCard
          onClick={() => navigate('/skilltree')}
          hoverable
          style={{ flex: 1, textAlign: 'center', cursor: 'pointer' }}
          glowColor="#ffd700"
        >
          <p style={{ fontSize: 13, color: '#ffd700', fontWeight: 600 }}>🌳 Skill Tree</p>
        </GlassCard>
      </div>

      <GlassCard glowColor="#ffd700" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 20 }}>🎯</span>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 13, color: '#ffffffcc' }}>Daily Goal</p>
            <p style={{ fontSize: 12, color: dailyGoalDone ? '#00ff9c' : '#ffffff88' }}>
              Complete 1 challenge today {dailyGoalDone ? '✓' : ''}
            </p>
          </div>
        </div>
      </GlassCard>

      {showEasterNotif && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            bottom: 120,
            left: 16,
            right: 16,
            zIndex: 50,
          }}
        >
          <GlassCard
            onClick={() => navigate('/chapter/easter-egg')}
            glowColor="#a855f7"
            style={{ cursor: 'pointer', border: '1px solid #a855f766' }}
          >
            <p style={{ fontSize: 18, color: '#a855f7', fontWeight: 700, marginBottom: 4 }}>
              🥚 Secret Chapter Unlocked!
            </p>
            <p style={{ fontSize: 12, color: '#ffffffaa' }}>Tap to begin the hidden quest</p>
          </GlassCard>
        </motion.div>
      )}
    </motion.div>
  );
}
