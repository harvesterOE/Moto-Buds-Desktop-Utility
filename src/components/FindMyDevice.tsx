import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeviceStore } from '../store/useDeviceStore';
import {
  Volume2,
  VolumeX,
  BellRing,
  ArrowLeft,
  AlertTriangle,
} from 'lucide-react';
import leftBud from '../assets/left_bud.png';
import rightBud from '../assets/right_bud.png';

export const FindMyDevice = () => {
  const {
    fmdLeft,
    fmdRight,
    setFmd,
    battery,
    physicallyInEarL,
    physicallyInEarR,
    setCurrentView,
  } = useDeviceStore();

  const [showWarning, setShowWarning] = useState<'left' | 'right' | null>(null);

  const handleRingLeft = () => {
    if (fmdLeft) {
      setFmd(false, fmdRight);
    } else if (physicallyInEarL) {
      setShowWarning('left');
    } else {
      setFmd(true, fmdRight);
    }
  };

  const handleRingRight = () => {
    if (fmdRight) {
      setFmd(fmdLeft, false);
    } else if (physicallyInEarR) {
      setShowWarning('right');
    } else {
      setFmd(fmdLeft, true);
    }
  };

  const confirmRing = () => {
    if (showWarning === 'left') {
      setFmd(true, fmdRight);
    } else if (showWarning === 'right') {
      setFmd(fmdLeft, true);
    }
    setShowWarning(null);
  };

  const handleStopAll = () => {
    setFmd(false, false);
  };

  return (
    <motion.div
      className="right-content panel-container"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.22 }}
    >
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div className="page-header-row">
          <button
            className="back-btn"
            onClick={() => setCurrentView('more')}
            title="Back to More"
          >
            <ArrowLeft size={17} />
          </button>
          <h1 className="page-title">Find My Device</h1>
        </div>
        <p className="page-subtitle">
          Locate misplaced earbuds by playing a high-pitched chime
        </p>
      </div>

      {/* Warning banner */}
      <div className="fmd-warning-banner">
        <span className="fmd-warning-title">Hearing safety warning</span>
        <span className="fmd-warning-desc">
          The earbuds will play a very loud sound. Do not trigger this feature
          while wearing them.
        </span>
      </div>

      {/* Earbud Grid */}
      <div className="fmd-grid">
        {/* Left Earbud */}
        <div className="fmd-card">
          {fmdLeft && (
            <motion.div
              style={{
                position: 'absolute',
                inset: 0,
                border: '2px solid rgba(255, 255, 255, 0.45)',
                borderRadius: '26px',
                pointerEvents: 'none',
                zIndex: 1,
              }}
              animate={{ scale: [1, 1.03, 1], opacity: [0.6, 0.1, 0.6] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
          )}
          <div className="fmd-bud-stage">
            <img src={leftBud} alt="Left Earbud" className="fmd-bud-img" />
          </div>
          <h3 className="fmd-card-title">Left Earbud</h3>
          <span className="fmd-status-tag">
            {battery.inCaseL ? 'In Case' : 'Out of Case'}
          </span>

          <button
            onClick={handleRingLeft}
            disabled={battery.inCaseL}
            className={`fmd-ring-btn ${fmdLeft ? 'ringing' : ''}`}
          >
            {fmdLeft ? <VolumeX size={16} /> : <Volume2 size={16} />}
            <span>{fmdLeft ? 'Stop ringing' : 'Ring Left'}</span>
          </button>
        </div>

        {/* Right Earbud */}
        <div className="fmd-card">
          {fmdRight && (
            <motion.div
              style={{
                position: 'absolute',
                inset: 0,
                border: '2px solid rgba(255, 255, 255, 0.45)',
                borderRadius: '26px',
                pointerEvents: 'none',
                zIndex: 1,
              }}
              animate={{ scale: [1, 1.03, 1], opacity: [0.6, 0.1, 0.6] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
          )}
          <div className="fmd-bud-stage">
            <img src={rightBud} alt="Right Earbud" className="fmd-bud-img" />
          </div>
          <h3 className="fmd-card-title">Right Earbud</h3>
          <span className="fmd-status-tag">
            {battery.inCaseR ? 'In Case' : 'Out of Case'}
          </span>

          <button
            onClick={handleRingRight}
            disabled={battery.inCaseR}
            className={`fmd-ring-btn ${fmdRight ? 'ringing' : ''}`}
          >
            {fmdRight ? <VolumeX size={16} /> : <Volume2 size={16} />}
            <span>{fmdRight ? 'Stop ringing' : 'Ring Right'}</span>
          </button>
        </div>
      </div>

      {/* Global Stop Button */}
      {(fmdLeft || fmdRight) && (
        <button onClick={handleStopAll} className="fmd-stop-all-btn">
          <BellRing size={17} />
          <span>Stop all ringing</span>
        </button>
      )}

      {/* In-Ear Confirmation Modal */}
      <AnimatePresence>
        {showWarning && (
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
                <div className="dialog-icon danger">
                  <AlertTriangle size={20} />
                </div>
                <span className="dialog-title">Earbud in ear</span>
              </div>
              <p className="dialog-body">
                The {showWarning} earbud is currently detected in your ear. Are
                you sure you want to ring it?
              </p>
              <div className="dialog-actions">
                <button
                  className="dialog-btn dialog-btn-secondary"
                  onClick={() => setShowWarning(null)}
                >
                  Cancel
                </button>
                <button
                  className="dialog-btn dialog-btn-danger"
                  onClick={confirmRing}
                >
                  Ring anyway
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
