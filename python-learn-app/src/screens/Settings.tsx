import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import { themes } from '../data/themes';
import MatrixBg from '../components/MatrixBg';
import GlassCard from '../components/GlassCard';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
};

export function Settings() {
  const {
    settings,
    progress,
    setFreeRoam,
    setFontSize,
    setSoundEnabled,
    setHapticsEnabled,
    setActiveTheme,
    setCodeGolfEnabled,
    resetProgress,
  } = useAppStore();

  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const themeKeys = Object.keys(themes);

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
          marginBottom: 20,
        }}
      >
        ⚙️ Settings
      </h1>

      <GlassCard style={{ marginBottom: 16 }} glowColor="#39d6ff">
        <p style={{ fontSize: 13, color: '#39d6ff', fontWeight: 600, marginBottom: 12 }}>
          Learning Mode
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: 13, color: '#ffffffcc' }}>Free Roam</p>
          <button
            onClick={() => setFreeRoam(!settings.freeRoam)}
            style={{
              width: 48,
              height: 26,
              borderRadius: 13,
              border: 'none',
              backgroundColor: settings.freeRoam ? '#00ff9c' : '#ffffff22',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                backgroundColor: '#ffffff',
                position: 'absolute',
                top: 3,
                left: settings.freeRoam ? 25 : 3,
                transition: 'left 0.2s',
                boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
              }}
            />
          </button>
        </div>
      </GlassCard>

      <GlassCard style={{ marginBottom: 16 }} glowColor="#39d6ff">
        <p style={{ fontSize: 13, color: '#39d6ff', fontWeight: 600, marginBottom: 12 }}>
          Display
        </p>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <p style={{ fontSize: 13, color: '#ffffffcc' }}>Font Size</p>
            <p style={{ fontSize: 13, color: '#00ff9c' }}>{settings.fontSize}px</p>
          </div>
          <input
            type="range"
            min={12}
            max={24}
            value={settings.fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            style={{
              width: '100%',
              accentColor: '#00ff9c',
              height: 4,
              cursor: 'pointer',
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#ffffff44', marginTop: 4 }}>
            <span>12px</span>
            <span>24px</span>
          </div>
        </div>
      </GlassCard>

      <GlassCard style={{ marginBottom: 16 }} glowColor="#39d6ff">
        <p style={{ fontSize: 13, color: '#39d6ff', fontWeight: 600, marginBottom: 12 }}>
          Terminal Skin
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {themeKeys.map((key) => {
            const theme = themes[key];
            const unlocked = progress.totalXP >= theme.xpRequired;
            const active = settings.activeTheme === key;
            return (
              <button
                key={key}
                onClick={() => unlocked && setActiveTheme(key)}
                disabled={!unlocked}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 14px',
                  borderRadius: 10,
                  border: `1px solid ${active ? theme.accent : '#ffffff15'}`,
                  backgroundColor: active ? `${theme.accent}18` : '#ffffff08',
                  cursor: unlocked ? 'pointer' : 'not-allowed',
                  opacity: unlocked ? 1 : 0.45,
                  textAlign: 'left',
                  width: '100%',
                  fontFamily: "'Fira Code', monospace",
                }}
              >
                <div
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: 8,
                    backgroundColor: theme.accent,
                    boxShadow: `0 0 8px ${theme.accent}`,
                    flexShrink: 0,
                  }}
                />
                <span style={{ flex: 1, fontSize: 13, color: active ? theme.accent : '#ffffffcc' }}>
                  {theme.name}
                </span>
                {!unlocked && (
                  <span style={{ fontSize: 11, color: '#ffd700' }}>
                    🔒 {theme.xpRequired} XP
                  </span>
                )}
                {active && (
                  <span style={{ fontSize: 11, color: '#00ff9c' }}>✓ Active</span>
                )}
              </button>
            );
          })}
        </div>
      </GlassCard>

      <GlassCard style={{ marginBottom: 16 }} glowColor="#39d6ff">
        <p style={{ fontSize: 13, color: '#39d6ff', fontWeight: 600, marginBottom: 12 }}>
          Challenges
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: 13, color: '#ffffffcc' }}>Code Golf Mode</p>
          <button
            onClick={() => setCodeGolfEnabled(!settings.codeGolfEnabled)}
            style={{
              width: 48,
              height: 26,
              borderRadius: 13,
              border: 'none',
              backgroundColor: settings.codeGolfEnabled ? '#00ff9c' : '#ffffff22',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                backgroundColor: '#ffffff',
                position: 'absolute',
                top: 3,
                left: settings.codeGolfEnabled ? 25 : 3,
                transition: 'left 0.2s',
                boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
              }}
            />
          </button>
        </div>
      </GlassCard>

      <GlassCard style={{ marginBottom: 16 }} glowColor="#39d6ff">
        <p style={{ fontSize: 13, color: '#39d6ff', fontWeight: 600, marginBottom: 12 }}>
          Sound & Haptics
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontSize: 13, color: '#ffffffcc' }}>Sound</p>
            <button
              onClick={() => setSoundEnabled(!settings.soundEnabled)}
              style={{
                width: 48,
                height: 26,
                borderRadius: 13,
                border: 'none',
                backgroundColor: settings.soundEnabled ? '#00ff9c' : '#ffffff22',
                position: 'relative',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: '#ffffff',
                  position: 'absolute',
                  top: 3,
                  left: settings.soundEnabled ? 25 : 3,
                  transition: 'left 0.2s',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                }}
              />
            </button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontSize: 13, color: '#ffffffcc' }}>Haptics</p>
            <button
              onClick={() => setHapticsEnabled(!settings.hapticsEnabled)}
              style={{
                width: 48,
                height: 26,
                borderRadius: 13,
                border: 'none',
                backgroundColor: settings.hapticsEnabled ? '#00ff9c' : '#ffffff22',
                position: 'relative',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: '#ffffff',
                  position: 'absolute',
                  top: 3,
                  left: settings.hapticsEnabled ? 25 : 3,
                  transition: 'left 0.2s',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                }}
              />
            </button>
          </div>
        </div>
      </GlassCard>

      <GlassCard style={{ marginBottom: 16 }} glowColor="#ff4444">
        <p style={{ fontSize: 13, color: '#ff4444', fontWeight: 600, marginBottom: 12 }}>
          Danger Zone
        </p>
        {!showResetConfirm ? (
          <button
            onClick={() => setShowResetConfirm(true)}
            style={{
              width: '100%',
              padding: '12px 0',
              borderRadius: 10,
              border: '1px solid #ff444444',
              backgroundColor: '#ff444418',
              color: '#ff4444',
              fontFamily: "'Fira Code', monospace",
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            🗑 Reset All Progress
          </button>
        ) : (
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              onClick={() => {
                resetProgress();
                setShowResetConfirm(false);
              }}
              style={{
                flex: 1,
                padding: '10px 0',
                borderRadius: 10,
                border: '1px solid #ff444444',
                backgroundColor: '#ff4444',
                color: '#ffffff',
                fontFamily: "'Fira Code', monospace",
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              Confirm Reset
            </button>
            <button
              onClick={() => setShowResetConfirm(false)}
              style={{
                flex: 1,
                padding: '10px 0',
                borderRadius: 10,
                border: '1px solid #ffffff22',
                backgroundColor: '#ffffff08',
                color: '#ffffff88',
                fontFamily: "'Fira Code', monospace",
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
          </div>
        )}
      </GlassCard>

      <p style={{ textAlign: 'center', fontSize: 11, color: '#ffffff44', marginTop: 24 }}>
        PyQuest v1.0.0
      </p>
    </motion.div>
  );
}
