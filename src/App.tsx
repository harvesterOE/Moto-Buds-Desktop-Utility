import { useState, useEffect } from 'react';
import { useDeviceStore } from './store/useDeviceStore';
import { Loader2, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { MainDashboard } from './components/MainDashboard';
import { WidgetView } from './components/WidgetView';
import { WindowControls } from './components/WindowControls';
import { SoundMenu } from './components/SoundMenu';
import { MoreMenu } from './components/MoreMenu';
import { FitTest } from './components/FitTest';
import { Equalizer } from './components/Equalizer';
import { FindMyDevice } from './components/FindMyDevice';
import { Gestures } from './components/Gestures';

import budsWithCase from './assets/buds_with_case.png';

declare global {
  interface Window {
    api: {
      isWindows?: boolean;
      motoCommand: (args: any) => Promise<{ status: string; message?: string; data?: any; raw?: string }>;
      startDaemon: (devMode?: boolean) => Promise<{ status: string; message?: string }>;
      onMotoEvent: (callback: any) => void;
      removeMotoEventListener: (callback: any) => void;
      setMinimizeToTray?: (enabled: boolean) => void;
      updateTrayTooltip?: (text: string) => void;
      updateTrayMenu?: (data: any) => void;
      setWidgetMode?: (enabled: boolean, pinned?: boolean) => void;
      setAlwaysOnTop?: (enabled: boolean) => void;
      windowMinimize?: () => void;
      windowToggleMaximize?: () => void;
      windowClose?: () => void;
      windowIsMaximized?: () => Promise<boolean>;
      onWindowMaximizedChange?: (callback: (isMaximized: boolean) => void) => () => void;
    };
  }
}

function App() {
  const {
    connected,
    setConnected,
    setDevice,
    updateStateFromPdu,
    disconnect,
    currentView,
    widgetMode,
  } = useDeviceStore();

  const [isInitializing, setIsInitializing] = useState(false);
  const [connectionSuccess, setConnectionSuccess] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [statusMsg, setStatusMsg] = useState('Connect your earbuds to begin');

  const parseAndInjectPDU = (hexStr: string) => {
    try {
      if (!hexStr || hexStr.length < 16) return;
      const bytes = new Uint8Array(
        hexStr.match(/.{1,2}/g)!.map((byte) => parseInt(byte, 16))
      );

      let offset = 0;
      while (offset + 22 <= bytes.length) {
        if (
          bytes[offset] !== 0x48 ||
          bytes[offset + 1] !== 0x45 ||
          bytes[offset + 2] !== 0x41 ||
          bytes[offset + 3] !== 0x44
        ) {
          offset++;
          continue;
        }
        const opcode = (bytes[offset + 6] << 8) | bytes[offset + 7];
        const actualPayloadLen = bytes[offset + 10] | (bytes[offset + 11] << 8);
        if (offset + 22 + actualPayloadLen > bytes.length) break;
        const payload = Array.from(
          bytes.slice(offset + 14, offset + 14 + actualPayloadLen)
        );
        updateStateFromPdu({ opcode, payload });
        offset += 22 + actualPayloadLen;
      }
    } catch (e) {
      console.error('Failed to parse PDU:', e);
    }
  };

  const connectDevice = async () => {
    if (!window.api || !window.api.startDaemon) {
      setStatusMsg('Electron API missing. Please restart the app.');
      return;
    }
    setIsInitializing(true);
    setStatusMsg('Connecting...');

    try {
      const daemonRes = await window.api.startDaemon();
      if (daemonRes.status === 'success') {
        setConnectionSuccess(true);
        setStatusMsg('Syncing device state...');

        setDevice({
          name: 'Moto Buds',
          modelId: 'XT-SPP',
          features: [104, 109, 110, 113, 116],
          battery: {
            left: null,
            right: null,
            case: null,
            chargingL: false,
            chargingR: false,
            chargingCase: false,
            inCaseL: false,
            inCaseR: false,
          },
        });

        await window.api.motoCommand({ op: 'info' });
        await window.api.motoCommand({ op: 'sync' });
        await window.api.motoCommand({ op: 'battery' });

        setTimeout(() => {
          setIsInitializing(false);
          setConnected(true);
        }, 1200);
      } else {
        setStatusMsg(`Failed: ${daemonRes.message}`);
        disconnect();
        setIsInitializing(false);
      }
    } catch (err: any) {
      setStatusMsg(`Connection error: ${err.message}`);
      disconnect();
      setIsInitializing(false);
    }
  };

  useEffect(() => {
    // Sync initial settings with main process
    if (window.api && window.api.setMinimizeToTray) {
      window.api.setMinimizeToTray(useDeviceStore.getState().minimizeToTray);
    }

    const handleMotoEvent = (_event: any, payload: any) => {
      if (!payload) return;

      try {
        if (payload.type === 'log') {
          setLogs((prev) => [...prev.slice(-4), payload.message]);
        } else if (
          payload.type === 'event' ||
          payload.type === 'battery' ||
          payload.type === 'info'
        ) {
          if (payload.data) parseAndInjectPDU(payload.data);
        } else if (payload.type === 'sync') {
          const data = payload.data;
          if (data.anc_raw) parseAndInjectPDU(data.anc_raw);
          if (data.hires_raw) parseAndInjectPDU(data.hires_raw);
          if (data.game_raw) parseAndInjectPDU(data.game_raw);
          if (data.inear_raw) parseAndInjectPDU(data.inear_raw);
          if (data.gestures_raw)
            console.log('RAW_GESTURE_PAYLOAD=' + data.gestures_raw);
        } else if (payload.type === 'status') {
          if (
            payload.status === 'connected' &&
            useDeviceStore.getState().reconnectStatus !== 'idle'
          ) {
            useDeviceStore.getState().setReconnectStatus('success');
            setTimeout(
              () => useDeviceStore.getState().setReconnectStatus('idle'),
              2000
            );
            window.api.motoCommand({ op: 'sync' });
          }
        } else if (payload.type === 'error') {
          console.error('Daemon error:', payload.message);
          if (payload.message && payload.message.includes('Connection dropped')) {
            useDeviceStore.getState().setReconnectStatus('dropping');
            setTimeout(() => {
              if (useDeviceStore.getState().reconnectStatus !== 'success') {
                useDeviceStore.getState().setReconnectStatus('reconnecting');
              }
            }, 500);
            console.warn(
              'Daemon reported a connection drop. Waiting for background reconnect...'
            );
            setStatusMsg('Device rebooting to switch codecs. Please wait...');
          } else {
            setStatusMsg(`Connection error: ${payload.message}`);
            disconnect();
          }
        }
      } catch (e) {
        console.error('Failed to parse incoming event:', e);
      }
    };

    if (window.api && window.api.onMotoEvent) {
      window.api.onMotoEvent(handleMotoEvent);
    }

    (window as any).sendOpcodeToDevice = async (
      opcode: number,
      payload: number[]
    ) => {
      if (opcode === 513)
        await window.api.motoCommand({ op: 'anc', mode: payload[0] });
      else if (opcode === 783)
        await window.api.motoCommand({ op: 'game', enabled: payload[0] });
      else if (opcode === 1027)
        await window.api.motoCommand({ op: 'inear', enabled: payload[0] });
      else if (opcode === 788)
        await window.api.motoCommand({ op: 'volboost', enabled: payload[0] });
      else if (opcode === 781)
        await window.api.motoCommand({ op: 'hires', enabled: payload[0] });
      else if (opcode === 771)
        await window.api.motoCommand({ op: 'eq', preset: payload[0] });
    };

    return () => {
      if (window.api && window.api.removeMotoEventListener) {
        window.api.removeMotoEventListener(handleMotoEvent);
      }
    };
  }, []);

  /* ─── Connection Screen ─── */
  if (!connected) {
    return (
      <div className="connect-screen">
        <div className="window-drag-strip" />
        <WindowControls />

        <div className="connect-brand">
          <div className="moto-wordmark" aria-label="moto buds">
            <span className="moto-wordmark-moto">moto</span>
            <span className="moto-wordmark-buds">buds</span>
          </div>
        </div>

        <div className="connect-hero-wrap">
          <img
            src={budsWithCase}
            alt="Moto Buds"
            className="connect-hero-image"
          />
        </div>

        <p className="connect-subtitle">{statusMsg}</p>

        <button
          className={`connect-btn ${connectionSuccess ? 'success' : ''}`}
          onClick={connectDevice}
          disabled={isInitializing || connectionSuccess}
        >
          {isInitializing && !connectionSuccess ? (
            <Loader2 size={18} className="spinner" />
          ) : null}
          {connectionSuccess ? <Check size={18} /> : null}
          <span>
            {connectionSuccess
              ? 'Connected'
              : isInitializing
                ? 'Connecting'
                : 'Connect'}
          </span>
        </button>

        {logs.length > 0 && (
          <div className="terminal-logs">
            {logs.map((log, i) => (
              <div key={i}>{log}</div>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* ─── Compact Floating Widget Mode ─── */
  if (widgetMode) {
    return <WidgetView />;
  }

  /* ─── Connected: Two-Column Desktop Layout ─── */
  const rightPanelContent = () => {
    switch (currentView) {
      case 'sound':
        return <SoundMenu key="sound" />;
      case 'equalizer':
        return <Equalizer key="equalizer" />;
      case 'fit-test':
        return <FitTest key="fit-test" />;
      case 'ring-earbuds':
        return <FindMyDevice key="ring-earbuds" />;
      case 'gestures':
        return <Gestures key="gestures" />;
      case 'more':
        return <MoreMenu key="more" />;
      default:
        return <WelcomePanel key="welcome" />;
    }
  };

  return (
    <div className="app-layout">
      <div className="window-drag-strip" />
      <WindowControls />
      <div className="left-panel">
        <MainDashboard />
      </div>
      <div className="right-panel">
        <AnimatePresence mode="wait">{rightPanelContent()}</AnimatePresence>
      </div>
    </div>
  );
}

/* ─── Welcome / Overview Right Panel ─── */
function WelcomePanel() {
  const {
    name,
    customName,
    ancMode,
    eqPreset,
    gameMode,
    volBoost,
    inEarFeatureEnabled,
    setCurrentView,
    setWidgetMode,
  } = useDeviceStore();

  const displayName = customName || name || 'Moto Buds';
  const ancLabel =
    ancMode === 1
      ? 'Noise Cancellation'
      : ancMode === 2
        ? 'Transparency'
        : 'Off';

  return (
    <motion.div
      className="welcome-panel"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.22 }}
    >
      <div className="welcome-hero-card">
        <img
          src={budsWithCase}
          alt={displayName}
          className="welcome-image"
        />
        <div className="welcome-hero-copy">
          <h2 className="welcome-title">{displayName} ready</h2>
          <p className="welcome-subtitle">
            Control noise cancellation, customize your 10-band equalizer,
            remap earbud gestures, or switch to a floating compact widget.
          </p>
          <div className="welcome-cta-row">
            <button
              className="welcome-pill-cta primary"
              onClick={() => setCurrentView('equalizer')}
            >
              Open Equalizer
            </button>
            <button
              className="welcome-pill-cta"
              onClick={() => setCurrentView('gestures')}
            >
              Customize Gestures
            </button>
            <button
              className="welcome-pill-cta"
              onClick={() => setWidgetMode(true)}
            >
              Compact Widget
            </button>
          </div>
        </div>
      </div>

      <div className="welcome-stats-grid">
        <button
          className="welcome-stat-card interactive"
          onClick={() => setCurrentView('sound')}
        >
          <span className="welcome-stat-label">Noise Control</span>
          <span className="welcome-stat-value">{ancLabel}</span>
          <span className="welcome-stat-hint">Active listening mode</span>
        </button>

        <button
          className="welcome-stat-card interactive"
          onClick={() => setCurrentView('equalizer')}
        >
          <span className="welcome-stat-label">Equalizer</span>
          <span className="welcome-stat-value">{eqPreset}</span>
          <span className="welcome-stat-hint">10-band sound tuning</span>
        </button>

        <button
          className="welcome-stat-card interactive"
          onClick={() => setCurrentView('sound')}
        >
          <span className="welcome-stat-label">Enhancements</span>
          <span className="welcome-stat-value">
            {gameMode
              ? 'Game Mode'
              : volBoost
                ? 'Volume Boost'
                : 'Standard'}
          </span>
          <span className="welcome-stat-hint">Latency & output gain</span>
        </button>

        <button
          className="welcome-stat-card interactive"
          onClick={() => setCurrentView('more')}
        >
          <span className="welcome-stat-label">In-Ear Detection</span>
          <span className="welcome-stat-value">
            {inEarFeatureEnabled ? 'Enabled' : 'Disabled'}
          </span>
          <span className="welcome-stat-hint">Auto-pause on removal</span>
        </button>
      </div>
    </motion.div>
  );
}

export default App;
