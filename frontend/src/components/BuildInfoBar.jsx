import React from 'react';

const meta = typeof __BUILD_META__ !== 'undefined' ? __BUILD_META__ : {
  version: '0.1.0',
  sha: 'dev',
  builtAt: '',
};

/** Dev/checkpoint: version, git SHA, build timestamp (footer). */
export default function BuildInfoBar() {
  const builtLabel = meta.builtAt
    ? new Date(meta.builtAt).toLocaleString()
    : 'dev';

  return (
    <footer
      className="pointer-events-none fixed bottom-0 right-0 z-40 max-w-full px-2 py-1 text-[10px] sm:text-xs text-white/40"
      aria-label="Build information"
    >
      <span className="font-mono">
        v{meta.version} · {meta.sha} · {builtLabel}
      </span>
    </footer>
  );
}