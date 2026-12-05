import { useState } from 'react';
import {
  Zap,
  Ear,
  Pencil,
  Check,
  Loader2,
  X,
  ChevronRight,
  PictureInPicture2,
} from 'lucide-react';
import { useDeviceStore } from '../store/useDeviceStore';
import budsInCase from '../assets/buds_in_case.png';
import {
  AncOffIcon,
  AncOnIcon,
  AncTransparencyIcon,
  CaseIcon,
  GesturesHandIcon,
  LeftBudIcon,
  MoreDotsIcon,
  RightBudIcon,
  SoundByBoseBadge,
  SoundWaveIcon,
} from './MotoIcons';

export const MainDashboard = () => {
  const {
    name,
    modelId,
    customName,
    setCustomName,
    battery,
    ancMode,
    setAncMode,
    physicallyInEarL,
    physicallyInEarR,
    currentView,
    setCurrentView,
    hiRes,
    gameMode,
    volBoost,
    reconnectStatus,
    minimizeToTray,
    setMinimizeToTray,
    setWidgetMode,
  } = useDeviceStore();

  const [hoveredMode, setHoveredMode] = useState<number | null>(null);
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(customName || name || 'Moto Buds');

  const displayName = customName || name || 'Moto Buds';
  const isBoseModel =
    modelId === 'XT2441-1' ||
    (name ? name.toLowerCase().includes('+') : false);

  const getBatteryClass = (level: number | null) => {
    if (level === null) return '';
    if (level < 10) return 'danger-extreme';
    if (level < 20) return 'danger';
    if (level < 35) return 'warning';
    return 'healthy';
  };

  const renderConnectionBadge = () => {
    switch (reconnectStatus) {
      case 'dropping':
        return (
          <div className="dash-status-pill" title="Connection dropping...">
            <span className="dash-status-dot danger" />
            <X size={13} color="var(--danger)" />
            <span>Dropping</span>
          </div>
        );
      case 'reconnecting':
        return (
          <div className="dash-status-pill" title="Trying to reconnect">
            <Loader2 size={13} color="var(--warning)" className="spinner" />
            <span>Reconnecting</span>
          </div>
        );
      case 'success':
        return (
          <div className="dash-status-pill blink-green" title="Reconnected">
            <span className="dash-status-dot" />
            <span>Reconnected</span>
          </div>
        );
      default:
        return (
          <div className="dash-status-pill" title="Connected via Bluetooth">
            <span className="dash-status-dot" />
            <span>Connected</span>
          </div>
        );
    }
  };

  const startEditingName = () => {
    setDraftName(displayName);
    setEditingName(true);
  };

  const commitName = () => {
    const cleaned = draftName.trim();
    if (!cleaned || cleaned === (name || 'Moto Buds')) {
      setCustomName('');
    } else {
      setCustomName(cleaned);
    }
    setEditingName(false);
  };

  const hasLeft = battery.left !== null;
  const hasRight = battery.right !== null;
  const isCaseVisible =
    battery.case !== null && (battery.inCaseL || battery.inCaseR);
  const visibleBatteryCount =
    (hasLeft ? 1 : 0) + (hasRight ? 1 : 0) + (isCaseVisible ? 1 : 0);
  const canControlAnc = physicallyInEarL && physicallyInEarR;
  const activeOrHoverMode = hoveredMode !== null ? hoveredMode : ancMode;

  const isSoundSectionActive =
    currentView === 'sound' || currentView === 'equalizer';
  const isMoreSectionActive =
    currentView === 'more' ||
    currentView === 'fit-test' ||
    currentView === 'ring-earbuds';

  return (
    <>
      {/* ─── Top Utility Bar ─── */}
      <div className="dash-topbar">
        {renderConnectionBadge()}
        <button
          className="dash-icon-btn"
          onClick={() => setWidgetMode(true)}
          title="Switch to Compact Widget"
        >
          <PictureInPicture2 size={16} />
        </button>
      </div>

      {/* ─── Brand Wordmark & Nickname (Matches Android Header) ─── */}
      <div className="dash-brand-block">
        <div className="moto-wordmark compact" aria-label="moto buds">
          <span className="moto-wordmark-moto">moto</span>
          <span className="moto-wordmark-buds">buds</span>
        </div>

        <div className="dash-nickname-row">
          {editingName ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                commitName();
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <input
                className="dash-nickname-input"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                onBlur={commitName}
                maxLength={24}
                autoFocus
              />
              <button
                type="submit"
                className="dash-icon-btn"
                style={{ width: 26, height: 26 }}
                title="Save nickname"
              >
                <Check size={13} />
              </button>
            </form>
          ) : (
            <button
              className="dash-nickname-btn"
              onClick={startEditingName}
              title="Rename display label"
            >
              <span>{displayName}</span>
              <Pencil size={12} style={{ opacity: 0.7 }} />
            </button>
          )}
        </div>
      </div>

      {/* ─── Hero Product Stage ─── */}
      <div className="hero-stage">
        {isBoseModel && <SoundByBoseBadge className="bose-badge" />}
        <img
          src={budsInCase}
          alt={displayName}
          className="hero-product-image"
        />
      </div>

      {/* ─── Battery Row (Flanking Circular Badges — Connected Only) ─── */}
      <div className={`battery-row ${visibleBatteryCount === 3 ? 'three-col' : ''}`}>
        {visibleBatteryCount === 0 && (
          <span className="battery-empty-note">Syncing battery levels…</span>
        )}

        {/* Left Earbud */}
        {hasLeft && (
          <div className="battery-item">
            <div className="battery-icon-circle">
              <LeftBudIcon size={20} />
              {battery.inCaseL || battery.chargingL ? (
                <span className="battery-sub-badge charging" title="Charging in case">
                  <Zap size={10} />
                </span>
              ) : (
                physicallyInEarL && (
                  <span className="battery-sub-badge" title="In ear">
                    <Ear size={10} />
                  </span>
                )
              )}
            </div>
            <span className="battery-pct-text">{battery.left}%</span>
            <div className="battery-mini-track">
              <div
                className={`battery-mini-fill ${getBatteryClass(battery.left)}`}
                style={{ width: `${battery.left}%` }}
              />
            </div>
            <span className="battery-side-caption">Left</span>
          </div>
        )}

        {/* Case (shown when connected & reporting battery) */}
        {isCaseVisible && (
          <div className="battery-item">
            <div className="battery-icon-circle">
              <CaseIcon size={20} />
              {battery.chargingCase && (
                <span className="battery-sub-badge charging" title="Case charging">
                  <Zap size={10} />
                </span>
              )}
            </div>
            <span className="battery-pct-text">{battery.case}%</span>
            <div className="battery-mini-track">
              <div
                className={`battery-mini-fill ${getBatteryClass(battery.case)}`}
                style={{ width: `${battery.case}%` }}
              />
            </div>
            <span className="battery-side-caption">Case</span>
          </div>
        )}

        {/* Right Earbud */}
        {hasRight && (
          <div className="battery-item">
            <div className="battery-icon-circle">
              <RightBudIcon size={20} />
              {battery.inCaseR || battery.chargingR ? (
                <span className="battery-sub-badge charging" title="Charging in case">
                  <Zap size={10} />
                </span>
              ) : (
                physicallyInEarR && (
                  <span className="battery-sub-badge" title="In ear">
                    <Ear size={10} />
                  </span>
                )
              )}
            </div>
            <span className="battery-pct-text">{battery.right}%</span>
            <div className="battery-mini-track">
              <div
                className={`battery-mini-fill ${getBatteryClass(battery.right)}`}
                style={{ width: `${battery.right}%` }}
              />
            </div>
            <span className="battery-side-caption">Right</span>
          </div>
        )}
      </div>

      {/* ─── ANC Pill Control ─── */}
      <div className="anc-section">
        <div className="anc-wrapper">
          {!canControlAnc && (
            <div className="anc-disabled-overlay">
              <Ear size={14} color="var(--text-2)" />
              <span className="anc-disabled-text">Insert both earbuds</span>
            </div>
          )}

          <div
            className="anc-pill-container"
            onMouseLeave={() => setHoveredMode(null)}
          >
            <div className={`anc-pill-indicator pos-${ancMode}`} />

            <button
              className={`anc-pill-btn ${ancMode === 0 ? 'active' : ''}`}
              onClick={() => setAncMode(0, 0)}
              onMouseEnter={() => setHoveredMode(0)}
              aria-label="Noise control off"
            >
              <AncOffIcon size={22} />
            </button>

            <button
              className={`anc-pill-btn ${ancMode === 2 ? 'active' : ''}`}
              onClick={() => setAncMode(2, 0)}
              onMouseEnter={() => setHoveredMode(2)}
              aria-label="Transparency"
            >
              <AncTransparencyIcon size={22} />
            </button>

            <button
              className={`anc-pill-btn ${ancMode === 1 ? 'active' : ''}`}
              onClick={() => setAncMode(1, 1)}
              onMouseEnter={() => setHoveredMode(1)}
              aria-label="Noise Cancellation"
            >
              <AncOnIcon size={22} />
            </button>
          </div>

          <div className="anc-labels-row">
            <span
              className={`anc-slot-label ${
                activeOrHoverMode === 0
                  ? hoveredMode === 0 && ancMode !== 0
                    ? 'preview'
                    : 'visible'
                  : ''
              }`}
            >
              Off
            </span>
            <span
              className={`anc-slot-label ${
                activeOrHoverMode === 2
                  ? hoveredMode === 2 && ancMode !== 2
                    ? 'preview'
                    : 'visible'
                  : ''
              }`}
            >
              Transparency
            </span>
            <span
              className={`anc-slot-label ${
                activeOrHoverMode === 1
                  ? hoveredMode === 1 && ancMode !== 1
                    ? 'preview'
                    : 'visible'
                  : ''
              }`}
            >
              Noise
              <br />
              Cancellation
            </span>
          </div>
        </div>
      </div>

      {/* ─── 3-Tile Feature Grid (Sound / Gestures / More) ─── */}
      <div className="feature-tiles-grid">
        <button
          className={`feature-tile ${isSoundSectionActive ? 'active' : ''}`}
          onClick={() => setCurrentView('sound')}
        >
          {isSoundSectionActive && <span className="feature-tile-dot" />}
          <SoundWaveIcon size={24} className="feature-tile-icon" />
          <span className="feature-tile-label">Sound</span>
        </button>

        <button
          className={`feature-tile ${currentView === 'gestures' ? 'active' : ''}`}
          onClick={() => setCurrentView('gestures')}
        >
          {currentView === 'gestures' && <span className="feature-tile-dot" />}
          <GesturesHandIcon size={24} className="feature-tile-icon" />
          <span className="feature-tile-label">Gestures</span>
        </button>

        <button
          className={`feature-tile ${isMoreSectionActive ? 'active' : ''}`}
          onClick={() => setCurrentView('more')}
        >
          {isMoreSectionActive && <span className="feature-tile-dot" />}
          <MoreDotsIcon size={24} className="feature-tile-icon" />
          <span className="feature-tile-label">More</span>
        </button>
      </div>

      {/* ─── Active Audio Mode Badges ─── */}
      {(hiRes || gameMode || volBoost) && (
        <div className="status-badges">
          {hiRes && (
            <div className="status-badge">
              <div className="badge-dot" />
              Hi-Res
            </div>
          )}
          {gameMode && (
            <div className="status-badge">
              <div className="badge-dot" />
              Game Mode
            </div>
          )}
          {volBoost && (
            <div className="status-badge">
              <div className="badge-dot" />
              Vol Boost
            </div>
          )}
        </div>
      )}

      {/* ─── Bottom Grouped Quick Card (Matches Android Bottom Card) ─── */}
      <div className="quick-card">
        <div className="quick-row">
          <div className="quick-row-text">
            <span className="quick-row-title">System tray</span>
            <span className="quick-row-desc">
              Keep running in background when closed
            </span>
          </div>
          <button
            className={`toggle ${minimizeToTray ? 'on' : 'off'}`}
            onClick={() => setMinimizeToTray(!minimizeToTray)}
            aria-label="Toggle minimize to system tray"
          >
            <div className="toggle-thumb" />
          </button>
        </div>

        <button
          className="quick-row interactive"
          onClick={() => setWidgetMode(true)}
        >
          <div className="quick-row-text">
            <span className="quick-row-title">Widget</span>
            <span className="quick-row-desc">
              Control your Moto Buds in a compact floating card
            </span>
          </div>
          <ChevronRight size={18} color="var(--text-3)" />
        </button>
      </div>
    </>
  );
};
