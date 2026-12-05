import type { ReactNode } from 'react';
import { Maximize2, Pin, PinOff, X, Zap } from 'lucide-react';
import { useDeviceStore } from '../store/useDeviceStore';
import budsInCase from '../assets/buds_in_case.png';
import {
  AncOffIcon,
  AncOnIcon,
  AncTransparencyIcon,
  CaseIcon,
  LeftBudIcon,
  RightBudIcon,
} from './MotoIcons';

const getBatteryClass = (level: number) => {
  if (level < 10) return 'danger-extreme';
  if (level < 20) return 'danger';
  if (level < 35) return 'warning';
  return 'healthy';
};

export const WidgetView = () => {
  const {
    name,
    customName,
    battery,
    ancMode,
    setAncMode,
    physicallyInEarL,
    physicallyInEarR,
    widgetPinned,
    setWidgetMode,
    setWidgetPinned,
  } = useDeviceStore();

  const displayName = customName || name || 'Moto Buds';
  const ancLabel =
    ancMode === 1 ? 'Noise Cancellation' : ancMode === 2 ? 'Transparency' : 'Off';

  const hasLeft = battery.left !== null;
  const hasRight = battery.right !== null;
  const hasCase =
    battery.case !== null && (battery.inCaseL || battery.inCaseR);

  const batteryUnits = [
    hasLeft && {
      key: 'left',
      label: 'Left',
      level: battery.left as number,
      charging: battery.chargingL || battery.inCaseL,
      icon: <LeftBudIcon size={14} />,
    },
    hasCase && {
      key: 'case',
      label: 'Case',
      level: battery.case as number,
      charging: battery.chargingCase,
      icon: <CaseIcon size={14} />,
    },
    hasRight && {
      key: 'right',
      label: 'Right',
      level: battery.right as number,
      charging: battery.chargingR || battery.inCaseR,
      icon: <RightBudIcon size={14} />,
    },
  ].filter(Boolean) as Array<{
    key: string;
    label: string;
    level: number;
    charging: boolean;
    icon: ReactNode;
  }>;

  const canControlAnc = physicallyInEarL && physicallyInEarR;

  return (
    <div className="widget-shell">
      {/* Top Row: Thumbnail + Name/ANC on left, subtle pill chrome on far top-right */}
      <div className="widget-header">
        <div className="widget-left">
          <img src={budsInCase} alt={displayName} className="widget-thumb" />
          <div className="widget-identity">
            <div className="widget-title-row">
              <span className="widget-title">{displayName}</span>
            </div>
            <span className="widget-mode">
              {canControlAnc ? ancLabel : 'Insert both earbuds'}
            </span>
          </div>
        </div>

        <div className="widget-window-actions">
          <button
            className={`widget-ghost-btn ${widgetPinned ? 'active' : ''}`}
            onClick={() => setWidgetPinned(!widgetPinned)}
            title={widgetPinned ? 'Unpin from top' : 'Keep on top'}
            aria-label={widgetPinned ? 'Unpin from top' : 'Keep on top'}
          >
            {widgetPinned ? <Pin size={13} /> : <PinOff size={13} />}
          </button>
          <button
            className="widget-ghost-btn"
            onClick={() => setWidgetMode(false)}
            title="Expand full window"
            aria-label="Expand full window"
          >
            <Maximize2 size={13} />
          </button>
          <button
            className="widget-ghost-btn close"
            onClick={() => window.api?.windowClose?.()}
            title="Close"
            aria-label="Close"
          >
            <X size={13} />
          </button>
        </div>
      </div>

      {/* Middle Row: Individual Battery Bars (only for connected components) */}
      {batteryUnits.length > 0 && (
        <div className="widget-batteries">
          {batteryUnits.map((unit) => (
            <div key={unit.key} className="widget-bat-card">
              <div className="widget-bat-top">
                <span className="widget-bat-label">
                  {unit.icon}
                  <span>{unit.label}</span>
                </span>
                <span className="widget-bat-pct">
                  {unit.charging && <Zap size={11} color="var(--success)" />}
                  <span>{unit.level}%</span>
                </span>
              </div>
              <div className="widget-bat-track">
                <div
                  className={`widget-bat-fill ${getBatteryClass(unit.level)}`}
                  style={{ width: `${unit.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bottom Row: Translucent Motorola ANC Pill Control */}
      <div className="widget-anc-bar" style={{ opacity: canControlAnc ? 1 : 0.45 }}>
        <div className={`anc-pill-indicator pos-${ancMode}`} />
        <button
          className={`anc-pill-btn ${ancMode === 0 ? 'active' : ''}`}
          onClick={() => canControlAnc && setAncMode(0, 0)}
          disabled={!canControlAnc}
          title="Off"
          aria-label="Noise control off"
        >
          <AncOffIcon size={20} />
        </button>
        <button
          className={`anc-pill-btn ${ancMode === 2 ? 'active' : ''}`}
          onClick={() => canControlAnc && setAncMode(2, 0)}
          disabled={!canControlAnc}
          title="Transparency"
          aria-label="Transparency"
        >
          <AncTransparencyIcon size={20} />
        </button>
        <button
          className={`anc-pill-btn ${ancMode === 1 ? 'active' : ''}`}
          onClick={() => canControlAnc && setAncMode(1, 1)}
          disabled={!canControlAnc}
          title="Noise Cancellation"
          aria-label="Noise Cancellation"
        >
          <AncOnIcon size={20} />
        </button>
      </div>
    </div>
  );
};
