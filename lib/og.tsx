import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { ReactElement } from 'react';
import type { Phone } from '../types/phone';
import { formatDisplayHeadline, formatPrice } from './specs';
import { computeCompareVerdict } from './verdict';

const COLORS = {
  paper: '#f6f5f1',
  cardInk: '#0a0a0a',
  ink: '#171717',
  muted: '#737373',
  subtle: '#525252',
  line: '#dedcd5',
  emerald: '#059669',
  white: '#ffffff',
} as const;

type OgFontWeight = 400 | 500 | 600 | 700;

interface OgFont {
  name: string;
  data: ArrayBuffer;
  weight: OgFontWeight;
  style: 'normal';
}

function readFont(name: string, fileName: string, weight: OgFontWeight): Promise<OgFont> {
  return readFile(path.join(process.cwd(), 'assets', 'fonts', fileName)).then((buffer) => ({
    name,
    data: buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer,
    weight,
    style: 'normal' as const,
  }));
}

let fontsPromise: Promise<OgFont[]> | null = null;

/** Loads the local Geist files once per process for every OG image. */
export function loadOgFonts(): Promise<OgFont[]> {
  if (!fontsPromise) {
    fontsPromise = Promise.all([
      readFont('Geist', 'Geist-Regular.ttf', 400),
      readFont('Geist', 'Geist-Medium.ttf', 500),
      readFont('Geist', 'Geist-SemiBold.ttf', 600),
      readFont('Geist', 'Geist-Bold.ttf', 700),
      readFont('Geist Mono', 'GeistMono-Regular.ttf', 400),
      readFont('Geist Mono', 'GeistMono-Medium.ttf', 500),
    ]);
  }
  return fontsPromise;
}

function parseHex(hex: string): [number, number, number] {
  const raw = hex.replace('#', '');
  const normalized =
    raw.length === 3
      ? raw
          .split('')
          .map((char) => char + char)
          .join('')
      : raw.padEnd(6, '0').slice(0, 6);
  const value = Number.parseInt(normalized, 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

/** Mixes two hex colours; `amount` is how much of `target` ends up in the result. */
function mixColor(base: string, target: string, amount: number): string {
  const [br, bg, bb] = parseHex(base);
  const [tr, tg, tb] = parseHex(target);
  const channel = (start: number, end: number) => Math.round(start + (end - start) * amount);
  return `rgb(${channel(br, tr)}, ${channel(bg, tg)}, ${channel(bb, tb)})`;
}

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}

function Tone({ phone }: { phone: Phone }) {
  const color = phone.finishes[0]?.hex ?? '#2a2a2a';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 7,
      }}
    >
      <div
        style={{
          display: 'flex',
          width: 8,
          height: 8,
          borderRadius: 999,
          backgroundColor: color,
          border: '1px solid rgba(10,10,10,0.18)',
        }}
      />
      <span
        style={{
          fontFamily: 'Geist Mono',
          fontSize: 13,
          letterSpacing: 2.6,
          textTransform: 'uppercase',
          color: COLORS.subtle,
        }}
      >
        {phone.brand}
      </span>
    </div>
  );
}

/** CSS-only device render that mirrors the finish-aware PhoneVisual on the site. */
function OgPhone({ phone, width }: { phone: Phone; width: number }) {
  const height = Math.round(width * 2.1);
  const scale = width / 170;
  const px = (value: number) => Math.round(value * scale * 10) / 10;
  const compact = width < 120;
  const color = phone.finishes[0]?.hex ?? '#2a2a2a';
  const isApple = phone.brand === 'Apple';

  const frameBackground = `linear-gradient(145deg, ${mixColor(color, '#ffffff', 0.3)} 0%, ${mixColor(
    color,
    '#000000',
    0
  )} 46%, ${mixColor(color, '#000000', 0.28)} 100%)`;
  const screenBackground = `linear-gradient(165deg, ${mixColor(color, '#34343a', 0.66)} 0%, #0b0b0d 56%, #060607 100%)`;
  const rowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as const;

  return (
    <div
      style={{
        display: 'flex',
        width,
        height,
        padding: px(5),
        borderRadius: px(28),
        backgroundImage: frameBackground,
        border: '1px solid rgba(0,0,0,0.16)',
        boxShadow: `0 ${px(22)}px ${px(38)}px rgba(20,19,16,0.34)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
          borderRadius: px(23),
          padding: compact
            ? `${px(13)}px ${px(8)}px ${px(10)}px`
            : `${px(18)}px ${px(14)}px ${px(14)}px`,
          border: '1px solid rgba(255,255,255,0.12)',
          backgroundImage: screenBackground,
        }}
      >
        {compact ? (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {isApple ? (
              <div
                style={{
                  display: 'flex',
                  width: px(24),
                  height: px(7),
                  borderRadius: 999,
                  backgroundColor: '#000000',
                }}
              />
            ) : (
              <div
                style={{
                  display: 'flex',
                  width: px(5),
                  height: px(5),
                  borderRadius: 999,
                  backgroundColor: '#000000',
                }}
              />
            )}
          </div>
        ) : (
          <div style={rowStyle}>
            <span style={{ fontFamily: 'Geist Mono', fontSize: px(9), color: 'rgba(255,255,255,0.65)' }}>
              9:41
            </span>
            {isApple ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  width: px(44),
                  height: px(12),
                  borderRadius: 999,
                  backgroundColor: '#000000',
                  padding: `0 ${px(3)}px`,
                }}
              >
                <div style={{ display: 'flex', width: px(3), height: px(3), borderRadius: 999, backgroundColor: '#1c2c4a' }} />
              </div>
            ) : (
              <div
                style={{
                  display: 'flex',
                  width: px(8),
                  height: px(8),
                  borderRadius: 999,
                  backgroundColor: '#000000',
                }}
              />
            )}
            <span style={{ fontFamily: 'Geist Mono', fontSize: px(8), color: 'rgba(255,255,255,0.55)' }}>
              5G
            </span>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? px(5) : px(8) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: px(4) }}>
            <div
              style={{
                display: 'flex',
                width: px(5),
                height: px(5),
                borderRadius: 999,
                backgroundColor: color,
                border: '1px solid rgba(255,255,255,0.25)',
              }}
            />
            <span
              style={{
                fontFamily: 'Geist Mono',
                fontSize: compact ? px(6.5) : px(8),
                letterSpacing: px(1.4),
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.55)',
              }}
            >
              {phone.brand}
            </span>
          </div>

          <div
            style={{
              fontFamily: 'Geist',
              fontWeight: 600,
              fontSize: compact ? px(10) : px(16),
              lineHeight: 1.15,
              letterSpacing: compact ? -0.1 : -0.4,
              color: COLORS.white,
            }}
          >
            {phone.name}
          </div>

          {!compact && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: px(7) }}>
              <div style={{ display: 'flex', height: 1, backgroundColor: 'rgba(255,255,255,0.12)' }} />
              <div style={rowStyle}>
                <span
                  style={{
                    fontFamily: 'Geist Mono',
                    fontSize: px(7),
                    letterSpacing: px(1.2),
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.42)',
                  }}
                >
                  Display
                </span>
                <span
                  style={{
                    fontFamily: 'Geist',
                    fontWeight: 500,
                    fontSize: px(8.5),
                    color: 'rgba(255,255,255,0.86)',
                  }}
                >
                  {truncate(phone.displayResolution, 18)}
                </span>
              </div>
              <div style={rowStyle}>
                <span
                  style={{
                    fontFamily: 'Geist Mono',
                    fontSize: px(7),
                    letterSpacing: px(1.2),
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.42)',
                  }}
                >
                  Battery
                </span>
                <span style={{ fontFamily: 'Geist', fontWeight: 500, fontSize: px(8.5), color: 'rgba(255,255,255,0.86)' }}>
                  {phone.batteryCapacity} mAh
                </span>
              </div>
              <div style={rowStyle}>
                <span
                  style={{
                    fontFamily: 'Geist Mono',
                    fontSize: px(7),
                    letterSpacing: px(1.2),
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.42)',
                  }}
                >
                  Memory
                </span>
                <span style={{ fontFamily: 'Geist', fontWeight: 500, fontSize: px(8.5), color: 'rgba(255,255,255,0.86)' }}>
                  {phone.baseRam} RAM
                </span>
              </div>
            </div>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            alignSelf: 'center',
            width: compact ? px(28) : px(64),
            height: px(3),
            borderRadius: 999,
            backgroundColor: 'rgba(255,255,255,0.25)',
          }}
        />
      </div>
    </div>
  );
}

function Wordmark({ dark = false }: { dark?: boolean }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        fontFamily: 'Geist',
        fontSize: 27,
        fontWeight: 700,
        letterSpacing: -1.1,
        color: dark ? COLORS.white : COLORS.cardInk,
      }}
    >
      <span>TechDB</span>
      <span style={{ color: COLORS.emerald }}>.</span>
    </div>
  );
}

function InfoTile({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: 350,
        padding: '11px 15px',
        borderRadius: 13,
        border: '1px solid rgba(10,10,10,0.08)',
        backgroundColor: 'rgba(255,255,255,0.62)',
      }}
    >
      <span
        style={{
          fontFamily: 'Geist Mono',
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: 1.8,
          textTransform: 'uppercase',
          color: COLORS.muted,
        }}
      >
        {label}
      </span>
      <div
        style={{
          display: 'flex',
          marginTop: 5,
          width: '100%',
          fontFamily: 'Geist',
          fontSize: 16,
          fontWeight: 500,
          color: COLORS.ink,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {value}
      </div>
    </div>
  );
}

/** 1200x630 share card for a single device page. */
export function renderPhoneOg(phone: Phone): ReactElement {
  const displayValue = `${formatDisplayHeadline(phone)} · ${phone.displayRefresh.split(' ')[0]}`;
  const cameraValue = `${phone.cameraMegapixels} MP · ${phone.cameraOpticalZoom.split('(')[0].trim()}`;
  const batteryValue = `${phone.batteryCapacity} mAh · ${phone.chargingSpeedShort}`;
  const nameSize = phone.name.length > 14 ? 62 : 70;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: 1200,
        height: 630,
        padding: '40px 64px 32px',
        backgroundColor: COLORS.paper,
        color: COLORS.cardInk,
        fontFamily: 'Geist',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          top: -190,
          right: -130,
          width: 440,
          height: 440,
          borderRadius: 999,
          backgroundColor: COLORS.emerald,
          opacity: 0.07,
        }}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 34 }}>
        <Wordmark />
        <span
          style={{
            fontFamily: 'Geist Mono',
            fontSize: 12,
            letterSpacing: 2.4,
            textTransform: 'uppercase',
            color: COLORS.muted,
          }}
        >
          Device File · {phone.releaseDate}
        </span>
      </div>

      <div style={{ display: 'flex', height: 1, backgroundColor: COLORS.line, marginTop: 16 }} />

      <div style={{ display: 'flex', flex: 1, gap: 44, alignItems: 'center', paddingTop: 20, paddingBottom: 18 }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Tone phone={phone} />
            <span style={{ color: '#b8b5ad', fontSize: 12 }}>/</span>
            <span
              style={{
                fontFamily: 'Geist Mono',
                fontSize: 12,
                letterSpacing: 1.7,
                textTransform: 'uppercase',
                color: COLORS.muted,
              }}
            >
              {phone.releaseYear} Flagship
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              marginTop: 12,
              fontSize: nameSize,
              fontWeight: 600,
              letterSpacing: -2.6,
              lineHeight: 1.04,
              color: COLORS.cardInk,
            }}
          >
            {phone.name}
          </div>

          <div
            style={{
              display: 'flex',
              marginTop: 12,
              maxWidth: 680,
              fontSize: 18,
              lineHeight: 1.48,
              color: COLORS.subtle,
            }}
          >
            {truncate(phone.tagline, 126)}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
            <InfoTile label="Silicon" value={phone.chipset} />
            <InfoTile label="Display" value={displayValue} />
            <InfoTile label="Optics" value={cameraValue} />
            <InfoTile label="Battery" value={batteryValue} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 18 }}>
            <div
              style={{
                display: 'flex',
                fontSize: 30,
                fontWeight: 600,
                letterSpacing: -1.2,
                color: COLORS.cardInk,
              }}
            >
              {formatPrice(phone.price)}
            </div>
            <span
              style={{
                fontFamily: 'Geist Mono',
                fontSize: 10,
                letterSpacing: 1.8,
                textTransform: 'uppercase',
                color: COLORS.muted,
              }}
            >
              Reference price
            </span>
            {phone.statusTag && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginLeft: 4,
                  padding: '5px 10px',
                  borderRadius: 999,
                  border: '1px solid #d6d3cb',
                  backgroundColor: 'rgba(255,255,255,0.55)',
                  fontFamily: 'Geist Mono',
                  fontSize: 10,
                  fontWeight: 500,
                  letterSpacing: 1.5,
                  color: COLORS.subtle,
                }}
              >
                {phone.statusTag}
              </div>
            )}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            width: 316,
            height: 430,
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 26,
            border: '1px solid #e3e0d8',
            backgroundImage: 'linear-gradient(160deg, #ffffff 0%, #ebe8e0 100%)',
          }}
        >
          <div
            style={{
              display: 'flex',
              position: 'absolute',
              top: 54,
              right: 34,
              width: 250,
              height: 250,
              borderRadius: 999,
              backgroundColor: phone.finishes[0]?.hex ?? '#2a2a2a',
              opacity: 0.16,
            }}
          />
          <OgPhone phone={phone} width={154} />
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: `1px solid ${COLORS.line}`,
          paddingTop: 12,
        }}
      >
        <span
          style={{
            fontFamily: 'Geist Mono',
            fontSize: 10,
            letterSpacing: 2,
            textTransform: 'uppercase',
            color: COLORS.muted,
          }}
        >
          Full specifications · PhoneInsight
        </span>
        <span
          style={{
            fontFamily: 'Geist Mono',
            fontSize: 10,
            letterSpacing: 1.6,
            textTransform: 'uppercase',
            color: COLORS.subtle,
          }}
        >
          TechDB / {phone.brand}
        </span>
      </div>
    </div>
  );
}

function CompareCard({ phone, score }: { phone: Phone; score: number }) {
  const displayLine = `${formatDisplayHeadline(phone)} · ${phone.baseRam}`;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minWidth: 0,
        padding: 24,
        borderRadius: 22,
        backgroundColor: COLORS.paper,
        color: COLORS.cardInk,
        border: '1px solid rgba(255,255,255,0.14)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Tone phone={phone} />
        <span
          style={{
            fontFamily: 'Geist Mono',
            fontSize: 11,
            letterSpacing: 1.4,
            textTransform: 'uppercase',
            color: COLORS.muted,
          }}
        >
          {phone.releaseDate}
        </span>
      </div>

      <div style={{ display: 'flex', flex: 1, alignItems: 'center', gap: 18, marginTop: 14, minWidth: 0 }}>
        <div
          style={{
            display: 'flex',
            width: 98,
            height: 206,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 16,
            border: '1px solid #e3e0d8',
            backgroundImage: 'linear-gradient(160deg, #ffffff 0%, #e9e6dd 100%)',
            overflow: 'hidden',
          }}
        >
          <OgPhone phone={phone} width={80} />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            minWidth: 0,
            alignSelf: 'stretch',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: -1.1,
              lineHeight: 1.08,
              color: COLORS.cardInk,
            }}
          >
            {phone.name}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 10,
              fontSize: 14,
              lineHeight: 1.35,
              color: COLORS.subtle,
            }}
          >
            {truncate(phone.chipset, 32)}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 6,
              fontSize: 13,
              lineHeight: 1.35,
              color: COLORS.muted,
            }}
          >
            {displayLine}
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          borderTop: `1px solid ${COLORS.line}`,
          paddingTop: 13,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span
            style={{
              fontFamily: 'Geist',
              fontSize: 40,
              fontWeight: 600,
              letterSpacing: -1.4,
              lineHeight: 1,
              color: COLORS.cardInk,
            }}
          >
            {score}
          </span>
          <span
            style={{
              fontFamily: 'Geist Mono',
              fontSize: 10,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              color: COLORS.muted,
            }}
          >
            Weighted score
          </span>
        </div>
        <span style={{ fontFamily: 'Geist', fontSize: 19, fontWeight: 500, color: COLORS.ink }}>
          {formatPrice(phone.price)}
        </span>
      </div>
    </div>
  );
}

/** 1200x630 share card for a head-to-head Arena matchup. */
export function renderCompareOg(phoneA: Phone, phoneB: Phone): ReactElement {
  const verdict = computeCompareVerdict(phoneA, phoneB);
  const { scoreA, scoreB, ties } = verdict;
  const leaderPhone = verdict.leader === 'a' ? phoneA : verdict.leader === 'b' ? phoneB : null;
  const highScore = Math.max(scoreA, scoreB);
  const lowScore = Math.min(scoreA, scoreB);
  const verdictText = leaderPhone
    ? `${leaderPhone.name} leads ${highScore}–${lowScore} on weighted specs${ties > 0 ? ` (${ties} tied)` : ''}.`
    : `Dead heat at ${scoreA}–${scoreB} across the weighted specs${ties > 0 ? ` (${ties} tied)` : ''}.`;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: 1200,
        height: 630,
        padding: '40px 56px 34px',
        backgroundColor: COLORS.cardInk,
        color: COLORS.white,
        fontFamily: 'Geist',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          top: -220,
          right: -150,
          width: 520,
          height: 520,
          borderRadius: 999,
          backgroundColor: COLORS.emerald,
          opacity: 0.16,
        }}
      />
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          bottom: -280,
          left: -170,
          width: 480,
          height: 480,
          borderRadius: 999,
          backgroundColor: '#10b981',
          opacity: 0.08,
        }}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 34 }}>
        <Wordmark dark />
        <span
          style={{
            fontFamily: 'Geist Mono',
            fontSize: 12,
            letterSpacing: 2.6,
            textTransform: 'uppercase',
            color: '#a3a3a3',
          }}
        >
          The Arena · Head-to-head
        </span>
      </div>

      <div style={{ display: 'flex', flex: 1, alignItems: 'stretch', gap: 22, marginTop: 24 }}>
        <CompareCard phone={phoneA} score={scoreA} />

        <div
          style={{
            display: 'flex',
            width: 96,
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', width: 1, height: 54, backgroundColor: '#2a2a2a' }} />
          <div
            style={{
              display: 'flex',
              width: 62,
              height: 62,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 999,
              backgroundColor: COLORS.paper,
              color: COLORS.cardInk,
              fontFamily: 'Geist',
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: 1.2,
            }}
          >
            VS
          </div>
          <span
            style={{
              fontFamily: 'Geist Mono',
              fontSize: 9,
              letterSpacing: 1.6,
              textTransform: 'uppercase',
              color: COLORS.muted,
            }}
          >
            {verdict.results.length} specs
          </span>
          <div style={{ display: 'flex', width: 1, height: 54, backgroundColor: '#2a2a2a' }} />
        </div>

        <CompareCard phone={phoneB} score={scoreB} />
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 58,
          marginTop: 18,
          padding: '0 22px',
          borderRadius: 16,
          backgroundColor: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
          <div
            style={{
              display: 'flex',
              width: 8,
              height: 8,
              borderRadius: 999,
              backgroundColor: '#10b981',
            }}
          />
          <span
            style={{
              fontFamily: 'Geist Mono',
              fontSize: 11,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#a3a3a3',
            }}
          >
            Verdict
          </span>
          <span style={{ fontFamily: 'Geist', fontSize: 18, fontWeight: 500, color: '#fafafa' }}>
            {verdictText}
          </span>
        </div>
        <span
          style={{
            fontFamily: 'Geist Mono',
            fontSize: 10,
            letterSpacing: 1.8,
            textTransform: 'uppercase',
            color: COLORS.muted,
            whiteSpace: 'nowrap',
            marginLeft: 18,
          }}
        >
          Powered by TechDB
        </span>
      </div>
    </div>
  );
}
