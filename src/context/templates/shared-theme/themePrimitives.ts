import { createTheme, alpha, PaletteMode, Shadows } from '@mui/material/styles';

declare module '@mui/material/Paper' {
  interface PaperPropsVariantOverrides {
    highlighted: true;
  }
}
declare module '@mui/material/styles' {
  interface ColorRange {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  }

  interface PaletteColor extends ColorRange {}

  interface Palette {
    baseShadow: string;
  }
}

const defaultTheme = createTheme();

const customShadows: Shadows = [...defaultTheme.shadows];

// Work 브랜드 연보라 램프(2026-12-11 확정 팔레트). 300 = 연보라 #8FAEFF(남색 바탕 위 주 강조색),
// 500 = 짙은 연보라 #4F63D8(밝은 바탕 위 글자·링크 — #8FAEFF 는 밝은 바탕에서 대비 1.99:1 이라 글자로 쓰지 않는다).
// 나머지 단계는 두 값 사이·바깥을 보간한 파생값이다.
export const brand = {
  50: '#EEF1FF',
  100: '#DDE4FF',
  200: '#BFCEFF',
  300: '#8FAEFF',
  400: '#7088EE',
  500: '#4F63D8',
  600: '#4152B8',
  700: '#344194',
  800: '#283270',
  900: '#1C2350',
};

// 남색 계열 회색(2026-12-12 승인 — 누런 웜 그레이 대체). 밝은 쪽은 브랜드 paper 스케일 그대로:
// 흰색 #F8F9FB(50)·두 번째 밝은 바탕 #F0F2F6(100)·선 #D3D8E1(200)·#B7BECB(300)·#636B7B(500).
// 400 #9A9FA9 는 다크 보조 글자(#121826 위 6.68:1)라 유지, 600~900 은 잉크(본문 #4A5363·남색 #121826).
// 순백(#fff) 대신 50 이 가장 밝은 바탕이다.
export const gray = {
  50: '#F8F9FB',
  100: '#F0F2F6',
  200: '#D3D8E1',
  300: '#B7BECB',
  400: '#9A9FA9',
  500: '#636B7B',
  600: '#4A5363',
  700: '#343C4C',
  800: '#222A3A',
  900: '#121826',
};

// 노랑 포인트 #F2A24C(배지·작은 강조·보조 CTA). 그 위 글자는 남색(gray[900]) — 8.48:1.
export const yellow = {
  light: '#F7C48A',
  main: '#F2A24C',
  dark: '#C77F2E',
  contrastText: '#121826',
};

// success — 디자인 시스템 green 계열(다크 400 #4CB782). 50·200·800 은 램프 보간.
// 500 은 DS 값 #17824F 에서 명도만 낮춘 #167B4B — #F8F9FB 5.02 · #F0F2F6 4.72 · 선택된 표 행(#EBEDF8) 4.54:1.
export const green = {
  50: '#EAF7F0',
  100: '#DFF2E8',
  200: '#A8DEC0',
  300: '#63C68F',
  400: '#4CB782',
  500: '#167B4B',
  600: '#12693F',
  700: '#0E5232',
  800: '#0E4429',
  900: '#143A28',
};

// warning — 노랑 #F2A24C(400) 계열. 밝은 바탕 위 글자로 쓰는 500 은 대비 4.5:1 을 넘기게
// 짙게 파생(#9B5D0F — #F8F9FB 5.03 · #F0F2F6 4.72 · 선택된 표 행(#EBEDF8) 4.54:1).
export const orange = {
  50: '#FDF4E9',
  100: '#FBE8D2',
  200: '#F7D2A6',
  300: '#F5BA79',
  400: '#F2A24C',
  500: '#9B5D0F',
  600: '#83500E',
  700: '#66400D',
  800: '#4E3111',
  900: '#3E2A10',
};

// danger — 디자인 시스템 red 계열(500 #C9372C / 다크 400 #EF6E62). 50·800 은 램프 보간.
export const red = {
  50: '#FEF3F2',
  100: '#FCE9E7',
  200: '#F7B6B0',
  300: '#F2938B',
  400: '#EF6E62',
  500: '#C9372C',
  600: '#A22B22',
  700: '#82231C',
  800: '#5E211B',
  900: '#46201D',
};

export const getDesignTokens = (mode: PaletteMode) => {
  customShadows[1] =
    mode === 'dark'
      ? 'hsla(220, 30%, 5%, 0.7) 0px 4px 16px 0px, hsla(220, 25%, 10%, 0.8) 0px 8px 16px -5px'
      : 'hsla(220, 30%, 5%, 0.07) 0px 4px 16px 0px, hsla(220, 25%, 10%, 0.07) 0px 8px 16px -5px';

  return {
    palette: {
      mode,
      primary: {
        light: brand[300],
        main: brand[500], // 라이트: 짙은 연보라 #4F63D8 (#F8F9FB 위 4.85:1)
        dark: brand[700],
        contrastText: gray[50],
        ...(mode === 'dark' && {
          contrastText: gray[900],
          light: brand[200],
          main: brand[300], // 다크: 연보라 #8FAEFF (#121826 위 8.16:1)
          dark: brand[400],
        }),
      },
      secondary: { ...yellow },
      info: {
        light: brand[100],
        main: brand[500],
        dark: brand[700],
        contrastText: gray[50],
        ...(mode === 'dark' && {
          contrastText: gray[900],
          light: brand[200],
          main: brand[300],
          dark: brand[400],
        }),
      },
      warning: {
        light: orange[300],
        main: orange[500], // 라이트: #9B5D0F
        dark: orange[800],
        ...(mode === 'dark' && {
          light: orange[300],
          main: orange[400], // 다크: 노랑 #F2A24C
          dark: orange[700],
        }),
      },
      error: {
        light: red[300],
        main: red[500], // 라이트: #C9372C
        dark: red[800],
        ...(mode === 'dark' && {
          light: red[300],
          main: red[400], // 다크: #EF6E62
          dark: red[700],
        }),
      },
      success: {
        light: green[300],
        main: green[500], // 라이트: #167B4B
        dark: green[800],
        ...(mode === 'dark' && {
          light: green[300],
          main: green[400], // 다크: #4CB782
          dark: green[700],
        }),
      },
      grey: {
        ...gray,
      },
      divider: mode === 'dark' ? alpha(gray[700], 0.8) : gray[200],
      background: {
        default: gray[50],
        paper: gray[50],
        ...(mode === 'dark' && { default: gray[900], paper: '#1A2130' }),
      },
      text: {
        primary: gray[900],
        secondary: gray[600],
        warning: orange[500],
        accent: brand[600],
        ...(mode === 'dark' && {
          primary: gray[50],
          secondary: gray[400],
          warning: orange[400],
          accent: brand[200],
        }),
      },
      action: {
        hover: alpha(gray[200], 0.35),
        selected: `${alpha(gray[200], 0.5)}`,
        ...(mode === 'dark' && {
          hover: alpha(gray[600], 0.2),
          selected: alpha(gray[600], 0.3),
          selectedOpacity: 0.1,
          hoverOpacity: 0.04,
        }),
      },
    },
    typography: {
      fontFamily:
      "'Pretendard Variable', Pretendard, 'Noto Sans KR', -apple-system, BlinkMacSystemFont, system-ui, Roboto, 'Helvetica Neue', 'Segoe UI', 'Apple SD Gothic Neo', sans-serif",
      h1: {
        fontSize: defaultTheme.typography.pxToRem(48),
        fontWeight: 600,
        lineHeight: 1.2,
        letterSpacing: -0.5,
      },
      h2: {
        fontSize: defaultTheme.typography.pxToRem(36),
        fontWeight: 600,
        lineHeight: 1.2,
      },
      h3: {
        fontSize: defaultTheme.typography.pxToRem(30),
        lineHeight: 1.2,
      },
      h4: {
        fontSize: defaultTheme.typography.pxToRem(24),
        fontWeight: 600,
        lineHeight: 1.5,
      },
      h5: {
        fontSize: defaultTheme.typography.pxToRem(20),
        fontWeight: 600,
      },
      h6: {
        fontSize: defaultTheme.typography.pxToRem(18),
        fontWeight: 600,
      },
      subtitle1: {
        fontSize: defaultTheme.typography.pxToRem(18),
      },
      subtitle2: {
        fontSize: defaultTheme.typography.pxToRem(14),
        fontWeight: 500,
      },
      body1: {
        fontSize: defaultTheme.typography.pxToRem(14),
      },
      body2: {
        fontSize: defaultTheme.typography.pxToRem(14),
        fontWeight: 400,
      },
      caption: {
        fontSize: defaultTheme.typography.pxToRem(12),
        fontWeight: 400,
      },
    },
    shape: {
      borderRadius: 8,
    },
    shadows: customShadows,
  };
};

// 남색 #121826 · 연보라 #8FAEFF(다크 강조)/#4F63D8(라이트 글자·링크) · 노랑 #F2A24C(포인트) · 흰색 #F8F9FB (2026-12-11 확정, 바탕 회색은 12-12 남색 계열로 승인).
// 성공·오류(초록·빨강)는 앱의 폼 검증·상태 표시처럼 상태를 꼭 나타내야 하는 곳의 기능색으로만 남긴다 — 공개 사이트 장식에는 쓰지 않는다.
export const colorSchemes = {
  light: {
    palette: {
      primary: {
        light: brand[300],
        main: brand[500], // 짙은 연보라 #4F63D8 — #F8F9FB 위 4.85:1, #F0F2F6 위 4.56:1
        dark: brand[700],
        contrastText: gray[50],
      },
      secondary: { ...yellow },
      info: {
        light: brand[100],
        main: brand[500],
        dark: brand[700],
        contrastText: gray[50],
      },
      warning: {
        light: orange[300],
        main: orange[500], // #9B5D0F
        dark: orange[800],
      },
      error: {
        light: red[300],
        main: red[500], // #C9372C
        dark: red[800],
      },
      success: {
        light: green[300],
        main: green[500], // #167B4B
        dark: green[800],
      },
      grey: {
        ...gray,
      },
      divider: gray[200], // 선 #D3D8E1
      background: {
        default: gray[50], // 흰색 #F8F9FB (순백 대신)
        paper: gray[50],
      },
      text: {
        primary: gray[900], // 남색 #121826
        secondary: gray[600], // 본문 회색 #4A5363 — #F8F9FB 위 7.36:1
        warning: orange[500],
        // 옅은 연보라 칩·상자(primary 6~16% 바탕) 위의 강조 글자. #4F63D8 은 그 위에서 4.37:1 이라 한 단계 짙은 600 을 쓴다.
        accent: brand[600],
      },
      action: {
        hover: alpha(gray[200], 0.35),
        selected: `${alpha(gray[200], 0.5)}`,
      },
      // 글자 아바타 기본 바탕(MUI 기본은 gray[400], 2.52:1) — 흰 글자와 5.09:1. 컴포넌트 override 로 두면 화면의 sx 를 이긴다.
      Avatar: { defaultBg: gray[500] },
      baseShadow:
        'hsla(222, 36%, 11%, 0.07) 0px 4px 16px 0px, hsla(222, 36%, 11%, 0.07) 0px 8px 16px -5px',
    },
  },
  dark: {
    palette: {
      primary: {
        contrastText: gray[900], // 연보라 위 글자는 남색
        light: brand[200],
        main: brand[300], // 연보라 #8FAEFF — #121826 위 8.16:1
        dark: brand[400], // 아바타 바탕 등 — 남색 글자(contrastText)와 5.44:1 (500 은 3.47:1 미달)
      },
      secondary: { ...yellow },
      info: {
        contrastText: gray[900],
        light: brand[200],
        main: brand[300],
        dark: brand[400],
      },
      warning: {
        light: orange[300],
        main: orange[400], // 노랑 #F2A24C
        dark: orange[700],
      },
      error: {
        light: red[300],
        main: red[400], // #EF6E62
        dark: red[700],
      },
      success: {
        light: green[300],
        main: green[400], // #4CB782
        dark: green[700],
      },
      grey: {
        ...gray,
      },
      divider: alpha(gray[700], 0.8),
      background: {
        default: gray[900], // 남색 #121826
        paper: '#1A2130', // 남색 한 단계 위 표면(그림자 대신 레이어 밝기)
      },
      text: {
        primary: gray[50],
        secondary: gray[400], // #9A9FA9 — #121826 위 6.68:1
        accent: brand[200],
      },
      action: {
        hover: alpha(gray[600], 0.2),
        selected: alpha(gray[600], 0.3),
        // 선택된 표 행의 연보라 농도. 기본 0.16 이면 보조 글자(#9A9FA9)가 4.40:1 로 떨어진다.
        selectedOpacity: 0.1,
        hoverOpacity: 0.04,
      },
      Avatar: { defaultBg: gray[400] }, // MUI 기본은 gray[600], 2.29:1 — 남색 글자와 6.68:1
      baseShadow:
        'hsla(222, 36%, 5%, 0.7) 0px 4px 16px 0px, hsla(222, 36%, 8%, 0.8) 0px 8px 16px -5px',
    },
  },
};

export const typography = {
  fontFamily: 'Inter, sans-serif',
  h1: {
    fontSize: defaultTheme.typography.pxToRem(48),
    fontWeight: 600,
    lineHeight: 1.2,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: defaultTheme.typography.pxToRem(36),
    fontWeight: 600,
    lineHeight: 1.2,
  },
  h3: {
    fontSize: defaultTheme.typography.pxToRem(30),
    lineHeight: 1.2,
  },
  h4: {
    fontSize: defaultTheme.typography.pxToRem(24),
    fontWeight: 600,
    lineHeight: 1.5,
  },
  h5: {
    fontSize: defaultTheme.typography.pxToRem(20),
    fontWeight: 600,
  },
  h6: {
    fontSize: defaultTheme.typography.pxToRem(18),
    fontWeight: 600,
  },
  subtitle1: {
    fontSize: defaultTheme.typography.pxToRem(18),
  },
  subtitle2: {
    fontSize: defaultTheme.typography.pxToRem(14),
    fontWeight: 500,
  },
  body1: {
    fontSize: defaultTheme.typography.pxToRem(14),
  },
  body2: {
    fontSize: defaultTheme.typography.pxToRem(14),
    fontWeight: 400,
  },
  caption: {
    fontSize: defaultTheme.typography.pxToRem(12),
    fontWeight: 400,
  },
};

export const shape = {
  borderRadius: 8,
};

// @ts-ignore
const defaultShadows: Shadows = [
  'none',
  'var(--template-palette-baseShadow)',
  ...defaultTheme.shadows.slice(2),
];
export const shadows = defaultShadows;
