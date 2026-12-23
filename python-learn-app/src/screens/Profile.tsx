import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { CHAPTERS, BADGES } from '../data/chapters';
import MatrixBg from '../components/MatrixBg';
import GlassCard from '../components/GlassCard';
import ProgressBar from '../components/ProgressBar';
import { generateCertificate, downloadCertificate } from '../utils/certificate';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
};

const mockXpGrowth = [120, 95, 180, 150, 210, 85, 200];

export function Profile() {
  const navigate = useNavigate();
  const { progress, bossLevel } = useAppStore();

  const maxBar = Math.max(...mockXpGrowth, 1);
  const allChaptersDone = CHAPTERS.every((ch) => progress.completedChapters.includes(ch.id));
  const bossDone = bossLevel.currentBossLevel > 10;

  const earnedBadges = BADGES.filter((b) => progress.badges.includes(b.id));

  const streakDays = 30;
  const activeDays = Math.min(progress.streak, streakDays);

  const handleCert = (type: 'core' | 'boss') => {
    const canvas = generateCertificate({
      name: 'Player',
      type,
      totalXP: progress.totalXP,
      date: new Date().toLocaleDateString(),
    });
    downloadCertificate(canvas, `pyquest-${type}-certificate`);
  };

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
          fontSize: 24,
          fontWeight: 700,
          color: '#00ff9c',
          textShadow: '0 0 20px #00ff9c66',
          marginBottom: 16,
        }}
      >
        👤 Profile
      </h1>

      <GlassCard style={{ marginBottom: 16 }} glowColor="#00ff9c">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              border: '2px solid #00ff9c',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
              fontWeight: 700,
              color: '#00ff9c',
              backgroundColor: '#00ff9c18',
              flexShrink: 0,
            }}
          >
            {progress.level}
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 14, color: '#ffffff', fontWeight: 600 }}>
              Level {progress.level} Pythonista
            </p>
            <ProgressBar value={progress.totalXP} max={progress.level * 500} thin />
            <p style={{ fontSize: 11, color: '#ffffff66', marginTop: 4 }}>
              {progress.totalXP} / {progress.level * 500} XP to next level
            </p>
          </div>
        </div>
      </GlassCard>

      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <GlassCard style={{ flex: 1 }} glowColor="#39d6ff">
          <p style={{ fontSize: 11, color: '#ffffff66', marginBottom: 4 }}>Code Runs</p>
          <p style={{ fontSize: 24, fontWeight: 700, color: '#39d6ff' }}>
            {progress.lastResults.length}
          </p>
        </GlassCard>
        <GlassCard style={{ flex: 1 }} glowColor="#ffd700">
          <p style={{ fontSize: 11, color: '#ffffff66', marginBottom: 4 }}>Streak</p>
          <p style={{ fontSize: 24, fontWeight: 700, color: '#ffd700' }}>{progress.streak}🔥</p>
        </GlassCard>
      </div>

      <GlassCard style={{ marginBottom: 16 }} glowColor="#ffd700">
        <p style={{ fontSize: 12, color: '#ffffff88', marginBottom: 12 }}>XP Growth (Last 7 Days)</p>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80 }}>
          {mockXpGrowth.map((val, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(val / maxBar) * 100}%` }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  width: '100%',
                  borderRadius: '4px 4px 0 0',
                  background: 'linear-gradient(180deg, #00ff9c, #39d6ff)',
                  minHeight: 4,
                }}
              />
              <p style={{ fontSize: 9, color: '#ffffff55', marginTop: 4 }}>
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
              </p>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard style={{ marginBottom: 16 }} glowColor="#a855f7">
        <p style={{ fontSize: 12, color: '#ffffff88', marginBottom: 12 }}>Badges</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {BADGES.map((b) => {
            const earned = earnedBadges.some((eb) => eb.id === b.id);
            return (
              <div
                key={b.id}
                style={{
                  textAlign: 'center',
                  padding: '8px 4px',
                  borderRadius: 10,
                  backgroundColor: earned ? '#a855f718' : '#ffffff08',
                  border: '1px solid',
                  borderColor: earned ? '#a855f744' : '#ffffff11',
                  opacity: earned ? 1 : 0.35,
                }}
              >
                <p style={{ fontSize: 20, marginBottom: 2 }}>
                  {earned ? b.icon : '🔒'}
                </p>
                <p
                  style={{
                    fontSize: 9,
                    color: earned ? '#a855f7' : '#ffffff66',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {b.name}
                </p>
              </div>
            );
          })}
        </div>
      </GlassCard>

      <GlassCard style={{ marginBottom: 16 }} glowColor="#39d6ff">
        <p style={{ fontSize: 12, color: '#ffffff88', marginBottom: 12 }}>Chapter Mastery</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
          {CHAPTERS.map((ch) => {
            const done = progress.completedChapters.includes(ch.id);
            const cp = progress.chapterProgress[ch.id];
            const pct = cp
              ? [cp.theoryDone, cp.challengesCompleted.length > 0, (cp.quizScore ?? 0) > 3, cp.funTaskDone]
                  .filter(Boolean).length * 25
              : 0;
            return (
              <div
                key={ch.id}
                style={{
                  textAlign: 'center',
                  padding: 6,
                  borderRadius: 8,
                  backgroundColor: done ? '#00ff9c18' : '#ffffff08',
                  border: '1px solid',
                  borderColor: done ? '#00ff9c44' : '#ffffff11',
                }}
              >
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: done ? '#00ff9c' : '#ffffff44',
                  }}
                >
                  {done ? '✓' : pct > 0 ? `${pct}%` : ch.index + 1}
                </p>
              </div>
            );
          })}
        </div>
      </GlassCard>

      <GlassCard style={{ marginBottom: 16 }} glowColor="#ffd700">
        <p style={{ fontSize: 12, color: '#ffffff88', marginBottom: 12 }}>Streak Calendar</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
          {Array.from({ length: streakDays }, (_, i) => {
            const isActive = i < activeDays;
            return (
              <div
                key={i}
                style={{
                  aspectRatio: '1',
                  borderRadius: 4,
                  backgroundColor: isActive ? '#00ff9c' : '#ffffff11',
                  boxShadow: isActive ? '0 0 6px #00ff9c' : 'none',
                }}
              />
            );
          })}
        </div>
      </GlassCard>

      {bossLevel.unlocked && (
        <GlassCard
          onClick={() => navigate('/boss')}
          hoverable
          glowColor="#ff4444"
          style={{ marginBottom: 16, cursor: 'pointer' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 24 }}>👾</span>
            <div>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#ff4444' }}>Boss Project</p>
              <p style={{ fontSize: 11, color: '#ffffff88' }}>
                Level {bossLevel.currentBossLevel}/10
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      <GlassCard style={{ marginBottom: 16 }} glowColor="#ffd700">
        <p style={{ fontSize: 12, color: '#ffffff88', marginBottom: 12 }}>Certificates</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => handleCert('core')}
            disabled={!allChaptersDone}
            style={{
              flex: 1,
              padding: '10px 0',
              borderRadius: 10,
              border: '1px solid',
              borderColor: allChaptersDone ? '#00ff9c44' : '#ffffff22',
              backgroundColor: allChaptersDone ? '#00ff9c18' : '#ffffff08',
              color: allChaptersDone ? '#00ff9c' : '#ffffff44',
              fontFamily: "'Fira Code', monospace",
              fontSize: 11,
              cursor: allChaptersDone ? 'pointer' : 'not-allowed',
            }}
          >
            📜 Core Curriculum
          </button>
          <button
            onClick={() => handleCert('boss')}
            disabled={!bossDone}
            style={{
              flex: 1,
              padding: '10px 0',
              borderRadius: 10,
              border: '1px solid',
              borderColor: bossDone ? '#ff444444' : '#ffffff22',
              backgroundColor: bossDone ? '#ff444418' : '#ffffff08',
              color: bossDone ? '#ff4444' : '#ffffff44',
              fontFamily: "'Fira Code', monospace",
              fontSize: 11,
              cursor: bossDone ? 'pointer' : 'not-allowed',
            }}
          >
            👾 Boss Conqueror
          </button>
        </div>
      </GlassCard>
    </motion.div>
  );
}
