/**
 * A square result picture for sharing (web): course, lesson, score and the
 * GrammarBay name, drawn on a canvas. Returns null where canvases or file
 * sharing are not available; callers then share text instead.
 */
import { Platform } from 'react-native';

import { brand } from '@/constants/brand';

type Card = { flag: string; course: string; title: string; score: number };

function wrap(context: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (context.measureText(next).width > width && line) { lines.push(line); line = word; } else line = next;
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

export async function resultImage(card: Card): Promise<File | null> {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return null;
  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  if (!context) return null;
  const work = brand.professional;
  const gradient = context.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, work ? '#000000' : '#0F7B5C');
  gradient.addColorStop(1, work ? '#1C1C1E' : '#4B3FB8');
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  context.fillStyle = '#FFFFFF';
  context.textAlign = 'center';
  const font = (weight: number, px: number) => `${weight} ${px}px -apple-system, "Segoe UI", Roboto, Inter, sans-serif`;
  context.font = font(800, 56);
  context.fillText(work ? 'GrammarBay Professional' : 'GrammarBay 🏴‍☠️', size / 2, 140);
  context.font = font(400, 150);
  context.fillText(card.flag || '🌍', size / 2, 360);
  context.font = font(700, 54);
  context.fillText(card.course, size / 2, 460);
  context.font = font(600, 46);
  wrap(context, card.title, size - 200).forEach((line, index) => context.fillText(line, size / 2, 560 + index * 60));
  context.font = font(900, 220);
  context.fillText(`${card.score}%`, size / 2, 880);
  context.font = font(500, 40);
  context.globalAlpha = 0.85;
  context.fillText('grammarbay.com', size / 2, 1000);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  return blob ? new File([blob], 'grammarbay-result.png', { type: 'image/png' }) : null;
}
