// Story-only building blocks for the Foundations pages. Every visual value is a token
// (`var(--sys-…)`); token names come from `./tokens`, never typed by hand. Inline styles
// are used because Tailwind does not scan this folder.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

import { darkTokens, textStyles, type TokenGroup } from './tokens';

const mono: CSSProperties = {
  fontFamily: 'var(--sys-font-family-mono)',
  fontSize: 'var(--sys-font-size-xs)',
  color: 'var(--sys-color-muted-foreground)',
};
const outline = 'thin solid var(--sys-color-border)';
const cell: CSSProperties = { padding: 'var(--sys-space-2) var(--sys-space-3)', verticalAlign: 'middle', textAlign: 'left' };
const table: CSSProperties = { borderCollapse: 'collapse', width: '100%' };

/** The resolved value of a custom property (read from the page, not copied into the docs). */
function useResolved(token: string) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState('');
  useEffect(() => {
    if (ref.current) setValue(getComputedStyle(ref.current).getPropertyValue(token).trim());
  }, [token]);
  return [ref, value] as const;
}

function TokenName({ token, showValue = false }: { token: string; showValue?: boolean }) {
  const [ref, value] = useResolved(token);
  return (
    <span ref={ref} style={{ ...mono, display: 'inline-flex', flexDirection: 'column', gap: 'var(--sys-space-0-5)' }}>
      <span style={{ color: 'var(--sys-color-foreground)' }}>{token}</span>
      {showValue && value && <span>{value}</span>}
    </span>
  );
}

/** Renders the same content under the light and the dark theme, side by side. */
export function LightAndDark({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--sys-space-4)' }}>
      {(['light', 'dark'] as const).map((theme) => (
        <div
          key={theme}
          data-theme={theme}
          style={{
            background: 'var(--sys-color-background)',
            color: 'var(--sys-color-foreground)',
            padding: 'var(--sys-space-4)',
            borderRadius: 'var(--sys-radius-lg)',
            outline,
          }}
        >
          <div style={{ ...mono, marginBottom: 'var(--sys-space-3)', textTransform: 'capitalize' }}>{theme}</div>
          {children}
        </div>
      ))}
    </div>
  );
}

function Swatch({ token, theme }: { token: string; theme?: 'light' | 'dark' }) {
  return (
    <span data-theme={theme} style={{ display: 'inline-block' }}>
      <span
        style={{
          display: 'block',
          width: 'var(--sys-space-16)',
          height: 'var(--sys-space-8)',
          borderRadius: 'var(--sys-radius-sm)',
          background: `var(${token})`,
          outline,
        }}
      />
    </span>
  );
}

/** Theme-dependent colours: one row per token with its light and dark value. */
export function ThemeColorTable({ group }: { group: TokenGroup }) {
  return (
    <table style={table}>
      <thead>
        <tr>
          <th style={cell}>Token</th>
          <th style={cell}>Light</th>
          <th style={cell}>Dark</th>
        </tr>
      </thead>
      <tbody>
        {group.tokens.map((token) => (
          <tr key={token} style={{ borderTop: outline }}>
            <td style={cell}>
              <TokenName token={token} />
              {!darkTokens.has(token) && <div style={mono}>same in both themes</div>}
            </td>
            <td style={cell}>
              <Swatch token={token} theme="light" />
            </td>
            <td style={cell}>
              <Swatch token={token} theme="dark" />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** A scale shown as bars whose length is the token (spacing). */
export function SpacingScale({ tokens }: { tokens: string[] }) {
  return (
    <table style={table}>
      <tbody>
        {tokens.map((token) => (
          <tr key={token} style={{ borderTop: outline }}>
            <td style={{ ...cell, width: '40%' }}>
              <TokenName token={token} showValue />
            </td>
            <td style={cell}>
              <span style={{ display: 'block', width: `var(${token})`, height: 'var(--sys-space-4)', background: 'var(--sys-color-accent)', borderRadius: 'var(--sys-radius-xxs)' }} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Tiles that take each token as their corner radius or shadow. */
export function TokenTiles({ tokens, property }: { tokens: string[]; property: 'borderRadius' | 'boxShadow' }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sys-space-6)' }}>
      {tokens.map((token) => (
        <div key={token} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sys-space-2)' }}>
          <div
            style={{
              width: 'var(--sys-space-24)',
              height: 'var(--sys-space-16)',
              background: 'var(--sys-color-card)',
              outline: property === 'borderRadius' ? outline : undefined,
              borderRadius: property === 'borderRadius' ? `var(${token})` : 'var(--sys-radius-md)',
              boxShadow: property === 'boxShadow' ? `var(${token})` : undefined,
            }}
          />
          <TokenName token={token} showValue={property === 'borderRadius'} />
        </div>
      ))}
    </div>
  );
}

/** Every composite text style (`--sys-text-*`) rendered with its own tokens. */
export function TextStyles({ sample = 'The quick brown fox jumps over the lazy dog' }: { sample?: string }) {
  return (
    <table style={table}>
      <tbody>
        {textStyles.map((name) => (
          <tr key={name} style={{ borderTop: outline }}>
            <td style={{ ...cell, width: '30%' }}>
              <span style={mono}>
                <span style={{ color: 'var(--sys-color-foreground)' }}>{`text-${name}`}</span>
                <br />
                <ResolvedSize name={name} />
              </span>
            </td>
            <td
              style={{
                ...cell,
                fontFamily: `var(--sys-text-${name}-font-family)`,
                fontWeight: `var(--sys-text-${name}-font-weight)`,
                fontSize: `var(--sys-text-${name}-font-size)`,
                lineHeight: `var(--sys-text-${name}-line-height)`,
                letterSpacing: `var(--sys-text-${name}-letter-spacing)`,
                textTransform: name === 'ui-overline' ? 'uppercase' : undefined,
              }}
            >
              {sample}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ResolvedSize({ name }: { name: string }) {
  const [sizeRef, size] = useResolved(`--sys-text-${name}-font-size`);
  const [, lineHeight] = useResolved(`--sys-text-${name}-line-height`);
  const [, weight] = useResolved(`--sys-text-${name}-font-weight`);
  return <span ref={sizeRef}>{[size, lineHeight, weight].filter(Boolean).join(' / ')}</span>;
}

/** Plain token table with resolved values (font families, weights, motion…). */
export function TokenTable({ tokens, preview }: { tokens: string[]; preview?: (token: string) => ReactNode }) {
  return (
    <table style={table}>
      <tbody>
        {tokens.map((token) => (
          <tr key={token} style={{ borderTop: outline }}>
            <td style={{ ...cell, width: '45%' }}>
              <TokenName token={token} showValue />
            </td>
            {preview && <td style={cell}>{preview(token)}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** A dot that slides across on hover using one duration and one easing token. */
export function MotionDemo({ duration, easing }: { duration: string; easing: string }) {
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
      aria-label={`Motion preview: ${duration} with ${easing}`}
      style={{
        width: 'var(--sys-space-24)',
        height: 'var(--sys-space-6)',
        padding: 'var(--sys-space-1)',
        background: 'var(--sys-color-muted)',
        borderRadius: 'var(--sys-radius-full)',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
      }}
    >
      <span
        style={{
          width: 'var(--sys-space-4)',
          height: 'var(--sys-space-4)',
          borderRadius: 'var(--sys-radius-full)',
          background: 'var(--sys-color-accent)',
          transform: on ? 'translateX(var(--sys-space-16))' : 'none',
          transition: `transform var(${duration}) var(${easing})`,
        }}
      />
    </button>
  );
}
