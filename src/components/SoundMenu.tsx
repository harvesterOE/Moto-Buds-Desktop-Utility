import { useState } from 'react';
import { useDeviceStore } from '../store/useDeviceStore';
import {
  Gamepad2,
  Volume2,
  Activity,
  Radio,
  AlertTriangle,
  ChevronRight,
  SlidersHorizontal,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SoundMenu = () => {
  const {
    name,
    gameMode,
    setGameMode,
    volBoost,
    setVolBoost,
    hiRes,
    setHiRes,
    eqBands,
    eqPreset,
    setCurrentView,
  } = useDeviceStore();

  const [conflictDialog, setConflictDialog] = useState<'game' | 'hires' | null>(
    null
  );

  const isWindows = window.api?.isWindows;

  const handleToggleHiRes = () => {
    if (isWindows) return;
    if (!hiRes && gameMode) {
      setConflictDialog('hires');
    } else {
      setHiRes(!hiRes);
    }
  };

  const handleToggleGameMode = () => {
    if (!gameMode && hiRes) {
      setConflictDialog('game');
    } else {
      setGameMode(!gameMode);
    }
  };

  const confirmConflict = () => {
    if (conflictDialog === 'hires') {
      setGameMode(false);
      setTimeout(() => setHiRes(true), 300);
    } else if (conflictDialog === 'game') {
      setHiRes(false);
      setTimeout(() => setGameMode(true), 300);
    }
    setConflictDialog(null);
  };

  return (
    <>
      <motion.div
        className="right-content"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.22 }}
      >
        <div className="page-header">
          <h1 className="page-title">Sound</h1>
          <p className="page-subtitle">Audio modes, equalizer, and enhancements</p>
        </div>

        <div className="widescreen-grid sound-grid">
          {/* Left Column: Audio Modes & Codecs */}
          <div className="widescreen-col">
            <span className="section-kicker">Audio enhancements</span>
            <div className="settings-group">
              {/* Spatial Audio — Only for Moto Buds+ */}
              {name === 'Moto Buds+' && (
                <div className="setting-row">
                  <div className="setting-info">
                    <div className="setting-icon">
                      <Radio size={18} />
                    </div>
                    <div className="setting-text">
                      <span className="setting-title">Spatial Audio</span>
                      <span className="setting-desc">
                        Immersive three-dimensional soundstage
                      </span>
                    </div>
                  </div>
                  <span className="setting-pill-note">Moto Buds+</span>
                </div>
              )}

              {/* Gaming Mode */}
              <div className="setting-row">
                <div className="setting-info">
                  <div className={`setting-icon ${gameMode ? 'accent' : ''}`}>
                    <Gamepad2 size={18} />
                  </div>
                  <div className="setting-text">
                    <span className="setting-title">Game Mode</span>
                    <span className="setting-desc">
                      Minimize Bluetooth audio latency
                    </span>
                  </div>
                </div>
                <button
                  className={`toggle ${gameMode ? 'on' : 'off'}`}
                  onClick={handleToggleGameMode}
                  aria-label="Toggle Game Mode"
                >
                  <div className="toggle-thumb" />
                </button>
              </div>

              {/* Volume Booster */}
              <div className="setting-row">
                <div className="setting-info">
                  <div className={`setting-icon ${volBoost ? 'accent' : ''}`}>
                    <Volume2 size={18} />
                  </div>
                  <div className="setting-text">
                    <span className="setting-title">Volume Boost</span>
                    <span className="setting-desc">
                      Increase maximum output volume
                    </span>
                  </div>
                </div>
                <button
                  className={`toggle ${volBoost ? 'on' : 'off'}`}
                  onClick={() => setVolBoost(!volBoost)}
                  aria-label="Toggle Volume Boost"
                >
                  <div className="toggle-thumb" />
                </button>
              </div>

              {/* Hi-Res Mode */}
              <div
                className="setting-row-wrap"
                title={
                  isWindows
                    ? 'Windows Bluetooth audio stacks generally do not support application-controlled codec switching. This feature is currently unavailable on Windows.'
                    : undefined
                }
              >
                <div
                  className="setting-row"
                  style={{
                    opacity: isWindows ? 0.5 : 1,
                    pointerEvents: isWindows ? 'none' : 'auto',
                  }}
                >
                  <div className="setting-info">
                    <div className={`setting-icon ${hiRes ? 'accent' : ''}`}>
                      <Activity size={18} />
                    </div>
                    <div className="setting-text">
                      <span className="setting-title">Hi-Res Audio</span>
                      <span className="setting-desc">
                        LDAC high-resolution codec
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {isWindows && (
                      <span className="setting-pill-note">Linux only</span>
                    )}
                    <button
                      className={`toggle ${hiRes ? 'on' : 'off'}`}
                      onClick={handleToggleHiRes}
                      disabled={isWindows}
                      aria-label="Toggle Hi-Res Audio"
                    >
                      <div className="toggle-thumb" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Featured Equalizer Card */}
          <div className="widescreen-col">
            <span className="section-kicker">Equalizer</span>
            <div
              className="sound-eq-card"
              onClick={() => setCurrentView('equalizer')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setCurrentView('equalizer');
                }
              }}
            >
              <div className="sound-eq-card-top">
                <div className="setting-info">
                  <div className="setting-icon">
                    <SlidersHorizontal size={18} />
                  </div>
                  <div className="setting-text">
                    <span className="setting-title">10-Band Equalizer</span>
                    <span className="setting-desc">Active profile: {eqPreset}</span>
                  </div>
                </div>
                <ChevronRight size={18} color="var(--text-3)" />
              </div>

              <div className="sound-eq-bars" aria-hidden="true">
                {eqBands.map((gain, idx) => {
                  const pct = Math.max(0, Math.min(100, ((gain + 3) / 6) * 100));
                  return (
                    <div key={idx} className="sound-eq-mini-col">
                      <div className="sound-eq-mini-track">
                        <div
                          className="sound-eq-mini-dot"
                          style={{ bottom: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="sound-eq-card-foot">
                <span>Tap to adjust frequencies and Bass / Treble</span>
                <span className="setting-pill-note">{eqPreset}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─── Conflict Dialog ─── */}
      <AnimatePresence>
        {conflictDialog && (
          <motion.div
            className="dialog-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="dialog-card"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="dialog-header">
                <div className="dialog-icon">
                  <AlertTriangle size={20} />
                </div>
                <span className="dialog-title">Mode Conflict</span>
              </div>
              <p className="dialog-body">
                Hi-Res Audio and Game Mode cannot be active simultaneously.
                Enabling {conflictDialog === 'hires' ? 'Hi-Res Audio' : 'Game Mode'} will
                disable {conflictDialog === 'hires' ? 'Game Mode' : 'Hi-Res Audio'}.
              </p>
              <div className="dialog-actions">
                <button
                  className="dialog-btn dialog-btn-secondary"
                  onClick={() => setConflictDialog(null)}
                >
                  Cancel
                </button>
                <button
                  className="dialog-btn dialog-btn-primary"
                  onClick={confirmConflict}
                >
                  Proceed
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
