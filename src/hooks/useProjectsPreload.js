import { useEffect, useState } from 'react';
import * as portfolioData from '../data/portfolioData';

const MAX_WAIT_MS = 8000;
const VIDEO = /\.(mp4|webm|mov)(\?.*)?$/i;
const IMAGE = /\.(png|jpe?g|webp|gif|avif|svg)(\?.*)?$/i;

// Picks every image and video path out of the data file
function collectMedia(value, key = '', found = new Set()) {
  if (typeof value === 'string') {
    const looksLikeMedia = /img|image|video|cover|src/i.test(key) && /^(\/|https?:)/.test(value);
    if (IMAGE.test(value) || VIDEO.test(value) || looksLikeMedia) found.add(value);
  } else if (value && typeof value === 'object') {
    Object.entries(value).forEach(([k, v]) => collectMedia(v, `${key}.${k}`, found));
  }
  return found;
}

function loadOne(src) {
  return new Promise((resolve) => {
    const isVideo = VIDEO.test(src);
    const el = isVideo ? document.createElement('video') : new Image();
    el[isVideo ? 'onloadeddata' : 'onload'] = resolve;
    el.onerror = resolve;
    if (isVideo) {
      el.preload = 'auto';
      el.muted = true;
    }
    el.src = src;
  });
}

let job;
let finished = false;
let progress = 0;
const listeners = new Set();

function startPreload() {
  if (job) return job;
  const sources = [...collectMedia(portfolioData)];
  let done = 0;
  const all = Promise.all(
    sources.map((src) =>
      loadOne(src).then(() => {
        progress = Math.round((++done / sources.length) * 100);
        listeners.forEach((fn) => fn(progress));
      })
    )
  );
  const timeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS));
  job = Promise.race([all, timeout]).then(() => {
    finished = true;
  });
  return job;
}

export function useProjectsPreload(pathname) {
  const [ready, setReady] = useState(finished);
  const [percent, setPercent] = useState(progress);
  const onProjects = pathname === '/projects';

  useEffect(() => {
    listeners.add(setPercent);
    // On Projects start at once; elsewhere wait so the current page loads first
    const timer = setTimeout(() => startPreload().then(() => setReady(true)), onProjects ? 0 : 1500);
    return () => {
      clearTimeout(timer);
      listeners.delete(setPercent);
    };
  }, [onProjects]);

  return { loading: onProjects && !ready && !finished, percent };
}