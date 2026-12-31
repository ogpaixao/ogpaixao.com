'use client';
import { useState } from 'react';
import { sfx } from '@/lib/sfx';

export default function SoundToggle() {
  const [on, setOn] = useState(false);
  return (
    <button type="button" className="sound" aria-label="Efeitos sonoros" aria-pressed={on}
      onClick={() => { sfx.enable(!on); setOn(!on); }}>
      Som {on ? 'on' : 'off'}
    </button>
  );
}
