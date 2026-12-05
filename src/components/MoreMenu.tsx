import { useDeviceStore } from '../store/useDeviceStore';
import {
  Ear,
  Headphones,
  BellRing,
  ChevronRight,
  PanelBottom,
  PictureInPicture2,
  Radio,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export const MoreMenu = () => {
  const {
    modelId,
    inEarFeatureEnabled,
    setInEarFeature,
    setCurrentView,
    minimizeToTray,
    setMinimizeToTray,
    setWidgetMode,
  } = useDeviceStore();
  const [showTrayPrompt, setShowTrayPrompt] = useState(false);

  const handleTrayToggle = () => {
    const newState = !minimizeToTray;
    setMinimizeToTray(newState);
    if (newState) {
      if (localStorage.getItem('hideTrayPrompt') !== 'true') {
        setShowTrayPrompt(true);
      }
    } else {
      setShowTrayPrompt(false);
    }
  };

  return (
    <motion.div
      className="right-content"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.22 }}
    >
      <div className="page-header">
        <h1 className="page-title">More</h1>
        <p className="page-subtitle">Device preferences, tools, and diagnostics</p>
      </div>

      <div className="widescreen-grid">
        {/* Column 1: Behavior & Desktop Controls */}
        <div className="widescreen-col">
          <span className="section-kicker">Preferences</span>
          <div className="settings-group">
            <div className="setting-row">
              <div className="setting-info">
                <div
                  className={`setting-icon ${inEarFeatureEnabled ? 'accent' : ''}`}
                >
                  <Ear size={18} />
                </div>
                <div className="setting-text">
                  <span className="setting-title">In-Ear Detection</span>
                  <span className="setting-desc">
                    Auto-pause audio when earbuds are removed
                  </span>
                </div>
              </div>
              <button
                className={`toggle ${inEarFeatureEnabled ? 'on' : 'off'}`}
                onClick={() => setInEarFeature(!inEarFeatureEnabled)}
                aria-label="Toggle In-Ear Detection"
              >
                <div className="toggle-thumb" />
              </button>
            </div>

            <div className="setting-row-wrap">
              <div className="setting-row">
                <div className="setting-info">
                  <div className={`setting-icon ${minimizeToTray ? 'accent' : ''}`}>
                    <PanelBottom size={18} />
                  </div>
                  <div className="setting-text">
                    <span className="setting-title">Minimize to System Tray</span>
                    <span className="setting-desc">
                      Keep running in background when closed
                    </span>
                  </div>
                </div>
                <button
                  className={`toggle ${minimizeToTray ? 'on' : 'off'}`}
                  onClick={handleTrayToggle}
                  aria-label="Toggle Minimize to System Tray"
                >
                  <div className="toggle-thumb" />
                </button>
              </div>

              {showTrayPrompt && (
                <motion.div
                  className="inline-tip-card"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                >
                  <div className="inline-tip-title">Pin Moto Buds</div>
                  <p className="inline-tip-body">
                    Pin the Moto Buds icon in your Windows taskbar overflow menu
                    so you can always reach quick noise control and battery
                    status.
                  </p>
                  <div className="inline-tip-actions">
                    <button
                      className="dialog-btn dialog-btn-secondary"
                      onClick={() => setShowTrayPrompt(false)}
                    >
                      Close
                    </button>
                    <button
                      className="dialog-btn dialog-btn-primary"
                      onClick={() => {
                        localStorage.setItem('hideTrayPrompt', 'true');
                        setShowTrayPrompt(false);
                      }}
                    >
                      Don&apos;t remind me
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            <div
              className="setting-row interactive"
              onClick={() => setWidgetMode(true)}
            >
              <div className="setting-info">
                <div className="setting-icon">
                  <PictureInPicture2 size={18} />
                </div>
                <div className="setting-text">
                  <span className="setting-title">Compact Widget</span>
                  <span className="setting-desc">
                    Switch to a compact floating desktop controller
                  </span>
                </div>
              </div>
              <ChevronRight size={18} color="var(--text-3)" />
            </div>
          </div>
        </div>

        {/* Column 2: Diagnostics & Utilities */}
        <div className="widescreen-col">
          <span className="section-kicker">Tools & diagnostics</span>
          <div className="settings-group">
            <div
              className="setting-row interactive"
              onClick={() => setCurrentView('fit-test')}
            >
              <div className="setting-info">
                <div className="setting-icon">
                  <Headphones size={18} />
                </div>
                <div className="setting-text">
                  <span className="setting-title">Fit Test</span>
                  <span className="setting-desc">
                    Check ear tip seal for optimal noise cancellation
                  </span>
                </div>
              </div>
              <ChevronRight size={18} color="var(--text-3)" />
            </div>

            <div
              className="setting-row interactive"
              onClick={() => setCurrentView('ring-earbuds')}
            >
              <div className="setting-info">
                <div className="setting-icon">
                  <BellRing size={18} />
                </div>
                <div className="setting-text">
                  <span className="setting-title">Find My Device</span>
                  <span className="setting-desc">Ring misplaced earbuds</span>
                </div>
              </div>
              <ChevronRight size={18} color="var(--text-3)" />
            </div>

            {modelId === 'XT2441-1' && (
              <div className="setting-row">
                <div className="setting-info">
                  <div className="setting-icon">
                    <Radio size={18} />
                  </div>
                  <div className="setting-text">
                    <span className="setting-title">Spatial Audio</span>
                    <span className="setting-desc">
                      Available on Moto Buds+ only
                    </span>
                  </div>
                </div>
                <span className="setting-pill-note">Sound by Bose</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="more-footer">
        <p>
          Originally by{' '}
          <a
            href="https://github.com/ThisWasAryan"
            target="_blank"
            rel="noreferrer"
          >
            ThisWasAryan
          </a>{' '}
          · Windows fork by{' '}
          <a
            href="https://github.com/harvesterOE/Moto-Buds-Desktop-Utility"
            target="_blank"
            rel="noreferrer"
          >
            harvesterOE
          </a>
        </p>
      </div>
    </motion.div>
  );
};
