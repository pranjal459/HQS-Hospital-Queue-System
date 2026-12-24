import React, { useEffect } from 'react';

export default function CallModal({ open, token, counter, onConfirm, onClose }) {
  useEffect(() => {
    if (!open) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.setValueAtTime(660, ctx.currentTime);
      g.gain.setValueAtTime(0.3, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      o.start(); o.stop(ctx.currentTime + 0.6);
    } catch {}
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-7 text-center">
        <div className="text-4xl mb-2">📢</div>
        <h3 className="text-lg font-bold text-primary mb-1">Token Called!</h3>
        <p className="text-sm text-gray-500 mb-4">The following token has been called.</p>
        <div className="text-7xl font-extrabold text-primary mb-3">{token}</div>
        {counter && (
          <div className="bg-accent text-white px-5 py-2 rounded-full inline-block font-semibold mb-5">
            {counter}
          </div>
        )}
        <div className="flex justify-center">
          <button
            onClick={onConfirm}
            className="px-6 py-2 rounded-lg bg-primary text-white font-medium"
          >OK</button>
        </div>
      </div>
    </div>
  );
}
