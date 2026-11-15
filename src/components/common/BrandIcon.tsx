import React, { useState, useEffect } from 'react';
import { DocumentType } from '@/types';

const variantUrl = (filename: string) =>
  new URL(`../../assets/brand/variants/${filename}`, import.meta.url).href;

// Dark theme display derivatives (calibrated ~92% visible artwork, gold on charcoal)
const logoHorizontalDark = variantUrl('logo-horizontal-dark-165w.png');
const appIconSquareDark = variantUrl('app-icon-square-dark-88.png');
const studioPoetryDark = variantUrl('studio-poetry-dark-80.png');
const studioPhilosophyDark = variantUrl('studio-philosophy-dark-80.png');
const studioLorebookDark = variantUrl('studio-lorebook-dark-80.png');

// Light theme display derivatives (calibrated ~92% visible artwork, gold on ivory)
const logoHorizontalLight = variantUrl('logo-horizontal-light-74w.png');
const appIconSquareLight = variantUrl('app-icon-square-light-88.png');
const studioPoetryLight = variantUrl('studio-poetry-light-80.png');
const studioPhilosophyLight = variantUrl('studio-philosophy-light-80.png');
const studioLorebookLight = variantUrl('studio-lorebook-light-80.png');

const vaultDark = variantUrl('vault-dark-64.png');
const vaultLight = variantUrl('vault-light-64.png');
import { vaultAsset } from '@/utils/theme';
import { cn } from '@/utils/cn';

const STUDIO_WIDTHS = [36, 48, 80, 96, 144, 160, 240] as const;
const APP_SQUARE_WIDTHS = [36, 48, 88, 128, 256, 384] as const;
const VAULT_WIDTHS = [64, 128, 192] as const;

const buildSrcSet = (prefix: string, widths: readonly number[]): string =>
  widths.map(w => `${variantUrl(`${prefix}-${w}.png`)} ${w}w`).join(', ');

const buildWidthSrcSet = (prefix: string, widths: readonly number[]): string =>
  widths.map(w => `${variantUrl(`${prefix}-${w}w.png`)} ${w}w`).join(', ');

export const BRAND_SRCSETS = {
  dark: {
    logoHorizontal: buildWidthSrcSet('logo-horizontal-dark', [165, 330, 495]),
    appIcon: buildSrcSet('app-icon-square-dark', APP_SQUARE_WIDTHS),
    studioPoetry: buildSrcSet('studio-poetry-dark', STUDIO_WIDTHS),
    studioPhilosophy: buildSrcSet('studio-philosophy-dark', STUDIO_WIDTHS),
    studioLorebook: buildSrcSet('studio-lorebook-dark', STUDIO_WIDTHS),
    vault: buildSrcSet('vault-dark', VAULT_WIDTHS),
  },
  light: {
    logoHorizontal: buildWidthSrcSet('logo-horizontal-light', [74, 149, 223]),
    appIcon: buildSrcSet('app-icon-square-light', APP_SQUARE_WIDTHS),
    studioPoetry: buildSrcSet('studio-poetry-light', STUDIO_WIDTHS),
    studioPhilosophy: buildSrcSet('studio-philosophy-light', STUDIO_WIDTHS),
    studioLorebook: buildSrcSet('studio-lorebook-light', STUDIO_WIDTHS),
    vault: buildSrcSet('vault-light', VAULT_WIDTHS),
  },
} as const;

/** Maps Tailwind `w-*` utility classes to CSS pixel widths for accurate `sizes` hints. */
export function inferDisplaySizePx(className: string | undefined, fallbackPx: number): number {
  if (!className) return fallbackPx;
  const match = className.match(/\bw-(\d+(?:\.\d+)?)\b/);
  if (!match) return fallbackPx;
  const scale = Number(match[1]);
  return Number.isFinite(scale) && scale > 0 ? Math.round(scale * 4) : fallbackPx;
}

/**
 * Hook to observe active application theme mode ('dark' vs 'light').
 * Listens to document.documentElement.classList for instantaneous updates
 * when theme changes anywhere in the app, without requiring a page refresh.
 */
export function useIsDarkTheme(): boolean {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const update = () => setIsDark(root.classList.contains('dark'));
    update();

    const observer = new MutationObserver(mutations => {
      for (const m of mutations) {
        if (m.attributeName === 'class') {
          update();
        }
      }
    });

    observer.observe(root, { attributes: true, attributeFilter: ['class'] });

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMedia = () => update();
    media.addEventListener('change', handleMedia);

    return () => {
      observer.disconnect();
      media.removeEventListener('change', handleMedia);
    };
  }, []);

  return isDark;
}

export const BRAND_ASSETS = {
  dark: {
    logoHorizontal: logoHorizontalDark,
    appIcon: appIconSquareDark,
    studioPoetry: studioPoetryDark,
    studioPhilosophy: studioPhilosophyDark,
    studioLorebook: studioLorebookDark,
  },
  light: {
    logoHorizontal: logoHorizontalLight,
    appIcon: appIconSquareLight,
    studioPoetry: studioPoetryLight,
    studioPhilosophy: studioPhilosophyLight,
    studioLorebook: studioLorebookLight,
  },
  // Backwards compatibility defaults
  logoHorizontal: logoHorizontalDark,
  appIcon: appIconSquareDark,
  studioPoetry: studioPoetryDark,
  studioPhilosophy: studioPhilosophyDark,
  studioLorebook: studioLorebookDark,
} as const;

interface BrandLogoProps {
  className?: string;
  alt?: string;
  theme?: 'dark' | 'light';
}

/**
 * MetaCognition Notebook horizontal wordmark + monogram logo.
 * Automatically switches between gold-on-charcoal (dark) and gold-on-ivory (light).
 */
export const BrandHorizontalLogo: React.FC<BrandLogoProps> = ({
  className = 'h-10 w-auto',
  alt = 'MetaCognition Notebook',
  theme: forcedTheme,
}) => {
  const activeIsDark = useIsDarkTheme();
  const isDark = forcedTheme ? forcedTheme === 'dark' : activeIsDark;
  const src = isDark ? logoHorizontalDark : logoHorizontalLight;
  const srcSet = isDark ? BRAND_SRCSETS.dark.logoHorizontal : BRAND_SRCSETS.light.logoHorizontal;
  const widthHint = isDark ? 165 : 74;

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={`${widthHint}px`}
      alt={alt}
      className={cn('object-contain select-none pointer-events-none rounded brand-asset-frame', className)}
      loading="eager"
    />
  );
};

/**
 * MetaCognition Notebook square application emblem.
 * Uses exact 1:1 square master asset with centered open book monogram.
 * Automatically switches between gold-on-charcoal (dark) and gold-on-ivory (light).
 */
export const BrandSquareIcon: React.FC<BrandLogoProps> = ({
  className = 'w-11 h-11',
  alt = 'MetaCognition Notebook Icon',
  theme: forcedTheme,
}) => {
  const activeIsDark = useIsDarkTheme();
  const isDark = forcedTheme ? forcedTheme === 'dark' : activeIsDark;
  const src = isDark ? appIconSquareDark : appIconSquareLight;
  const srcSet = isDark ? BRAND_SRCSETS.dark.appIcon : BRAND_SRCSETS.light.appIcon;
  const sizePx = inferDisplaySizePx(className, 44);

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={`${sizePx}px`}
      alt={alt}
      className={cn('object-contain select-none pointer-events-none shrink-0 rounded-md brand-asset-frame', className)}
      loading="eager"
    />
  );
};

export interface StudioIconProps {
  type: DocumentType;
  className?: string;
  alt?: string;
  isActive?: boolean;
  theme?: 'dark' | 'light';
}

const STUDIO_DARK_MAP: Record<DocumentType, { src: string; srcSet: string; label: string }> = {
  poetry: {
    src: studioPoetryDark,
    srcSet: BRAND_SRCSETS.dark.studioPoetry,
    label: 'Poetry Studio Icon',
  },
  philosophy: {
    src: studioPhilosophyDark,
    srcSet: BRAND_SRCSETS.dark.studioPhilosophy,
    label: 'Philosophy Studio Icon',
  },
  lorebook: {
    src: studioLorebookDark,
    srcSet: BRAND_SRCSETS.dark.studioLorebook,
    label: 'Lorebook Studio Icon',
  },
  manuscript: {
    src: appIconSquareDark,
    srcSet: BRAND_SRCSETS.dark.appIcon,
    label: 'Manuscript Assembler Icon',
  },
};

const STUDIO_LIGHT_MAP: Record<DocumentType, { src: string; srcSet: string; label: string }> = {
  poetry: {
    src: studioPoetryLight,
    srcSet: BRAND_SRCSETS.light.studioPoetry,
    label: 'Poetry Studio Icon',
  },
  philosophy: {
    src: studioPhilosophyLight,
    srcSet: BRAND_SRCSETS.light.studioPhilosophy,
    label: 'Philosophy Studio Icon',
  },
  lorebook: {
    src: studioLorebookLight,
    srcSet: BRAND_SRCSETS.light.studioLorebook,
    label: 'Lorebook Studio Icon',
  },
  manuscript: {
    src: appIconSquareLight,
    srcSet: BRAND_SRCSETS.light.appIcon,
    label: 'Manuscript Assembler Icon',
  },
};

/**
 * Official Studio Icons (Poetry, Philosophy, Lorebook).
 * Automatically switches between dark gold-on-charcoal and light gold-on-ivory artwork,
 * preserving original artwork and proportions across all UI elements.
 */
export const StudioIcon: React.FC<StudioIconProps> = ({
  type,
  className = 'w-9 h-9',
  alt,
  isActive = false,
  theme: forcedTheme,
}) => {
  const activeIsDark = useIsDarkTheme();
  const isDark = forcedTheme ? forcedTheme === 'dark' : activeIsDark;
  const asset = (isDark ? STUDIO_DARK_MAP : STUDIO_LIGHT_MAP)[type];
  if (!asset) return null;
  const sizePx = inferDisplaySizePx(className, 36);

  return (
    <img
      src={asset.src}
      srcSet={asset.srcSet}
      sizes={`${sizePx}px`}
      alt={alt || asset.label}
      className={cn(
        'object-contain select-none pointer-events-none shrink-0 rounded-md brand-asset-frame',
        isActive ? 'studio-icon-gold-active' : 'studio-icon-gold',
        className
      )}
      loading="eager"
    />
  );
};

/** Official Lanczos-downscaled Vault emblem variants (1x/2x/3x for 64px frame). */
export const VaultEmblem: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => {
  const isDark = useIsDarkTheme();
  const sizePx = inferDisplaySizePx(className, 64);
  return (
    <img
      src={vaultAsset(isDark, vaultDark, vaultLight)}
      srcSet={vaultAsset(isDark, BRAND_SRCSETS.dark.vault, BRAND_SRCSETS.light.vault)}
      sizes={`${sizePx}px`}
      alt="The Vault emblem"
      className={cn('object-contain shrink-0 select-none pointer-events-none rounded-md', className)}
      loading="eager"
    />
  );
};
