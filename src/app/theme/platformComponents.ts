import { alpha, type Components, type CSSObject, type Theme } from '@mui/material/styles';
import { chipClasses } from '@mui/material/Chip';
import { dataDisplayCustomizations } from '../../context/templates/shared-theme/customizations/dataDisplay';
import { inputsCustomizations } from '../../context/templates/shared-theme/customizations/inputs';
import { surfacesCustomizations } from '../../context/templates/shared-theme/customizations/surfaces';
import { navigationCustomizations } from '../../context/templates/shared-theme/customizations/navigation';
import { brand, gray, green, yellow } from '../../context/templates/shared-theme/themePrimitives';

/**
 * MUI 원본 템플릿(context/templates, 수정 금지) 위에 얹는 이 앱의 컴포넌트 보정.
 *
 * 원본 Chip 은 라이트에서 기본(회색) 라벨이 gray[500] on gray[100] = 3.8:1,
 * 성공(초록) 라벨이 green[500] on green[50] = 4.4:1 이라 WCAG AA(4.5:1)에 못 미친다.
 * 다크의 primary 라벨(brand[400] on 어두운 배경)도 4.2:1 이라 한 단계 밝힌다.
 * 원본 스타일을 그대로 두고 라벨·아이콘 색만 한 단계씩 조정한다.
 *
 * `themeComponents` 는 키 단위로 덮어쓰기라 MuiChip 을 통째로 바꾸면 원본 테두리·배경이 사라진다 —
 * 그래서 원본 root 스타일을 먼저 계산하고 variants 끝에 보정 규칙을 덧붙인다(뒤 규칙이 이긴다).
 */
type RootStyle = CSSObject & { variants?: unknown[] };
type RootFn = (props: { theme: Theme }) => RootStyle;

const baseChip = dataDisplayCustomizations.MuiChip ?? {};
const baseChipRoot = baseChip.styleOverrides?.root as unknown as RootFn | undefined;
const baseButton = inputsCustomizations.MuiButton ?? {};
const baseButtonRoot = baseButton.styleOverrides?.root as unknown as RootFn | undefined;
const baseLink = navigationCustomizations.MuiLink ?? {};
const baseLinkRoot = baseLink.styleOverrides?.root as unknown as RootFn | undefined;
const baseCard = surfacesCustomizations.MuiCard ?? {};
const baseCardRoot = baseCard.styleOverrides?.root as unknown as RootFn | undefined;

const labelColor = (light: string, dark: string, theme: Theme): CSSObject => ({
  [`& .${chipClasses.label}`]: { color: light },
  [`& .${chipClasses.icon}`]: { color: light },
  ...theme.applyStyles('dark', {
    [`& .${chipClasses.label}`]: { color: dark },
    [`& .${chipClasses.icon}`]: { color: dark },
  }),
});

export const platformComponents: Components<Theme> = {
  /*
    아웃라인 카드 바탕. 원본은 라이트에서 순백(hsl 0 0% 100%)인데, Work 팔레트는 순백 대신 흰색 #F8F9FB 을
    가장 밝은 바탕으로 쓴다 — 페이지와 같은 바탕에 선(#D3D8E1)으로만 나눈다. 다크는 원본 그대로.
    두 번째 밝은 바탕 #F0F2F6(12-12 승인값) 위에서는 짙은 연보라 글자(#4F63D8)가 4.56:1 로 AA 를 넘어
    이제 카드 바탕으로 쓸 수 있다(옛 #ECEAE3 은 4.25:1 이라 못 썼다). 다만 경고 글자(#A0600F 4.49:1)·
    성공 초록(#17824F 4.31:1)은 그 위에서 여전히 AA 미달이라, 상태 글자를 담는 카드는 #F8F9FB 를 지킨다.
  */
  MuiCard: {
    ...baseCard,
    styleOverrides: {
      ...baseCard.styleOverrides,
      root: (props) => {
        const theme = props.theme as Theme;
        const base: RootStyle = baseCardRoot ? baseCardRoot({ theme }) : {};
        return {
          ...base,
          variants: [
            ...(base.variants ?? []),
            { props: { variant: 'outlined' }, style: { background: gray[50], ...theme.applyStyles('dark', { background: alpha(gray[900], 0.4) }) } },
          ],
        } as CSSObject;
      },
    },
  },
  /*
    포커스 링. 원본은 `theme.palette.primary.main`(CSS 변수가 아닌 라이트 값)에 50% 투명도를 씌워
    다크(남색 바탕)에서 링이 거의 안 보인다(WCAG 2.4.7·포커스 인디케이터 3:1). 현재 스킴의 primary 를
    불투명으로 쓴다 — 라이트 #4F63D8(#F8F9FB 위 4.85:1), 다크 #8FAEFF(8.16:1). 원본 root 의 나머지 두 규칙은 그대로 옮긴다.
  */
  MuiButtonBase: {
    ...inputsCustomizations.MuiButtonBase,
    styleOverrides: {
      root: ({ theme }) => ({
        boxSizing: 'border-box',
        transition: 'all 100ms ease-in',
        '&:focus-visible': {
          outline: `3px solid ${(theme.vars || theme).palette.primary.main}`,
          outlineOffset: '2px',
        },
      }),
    },
  },
  /* 링크 포커스 링도 버튼과 같은 이유(원본은 라이트 고정값 50%)로 현재 스킴의 primary 불투명으로 바꾼다. */
  MuiLink: {
    ...baseLink,
    styleOverrides: {
      ...baseLink.styleOverrides,
      root: (props) => {
        const theme = props.theme as Theme;
        const base: RootStyle = baseLinkRoot ? baseLinkRoot({ theme }) : {};
        return {
          ...base,
          '&:focus-visible': {
            outline: `3px solid ${(theme.vars || theme).palette.primary.main}`,
            outlineOffset: '4px',
            borderRadius: '2px',
          },
        } as CSSObject;
      },
    },
  },
  /*
    다크의 주 버튼(contained primary). 원본은 다크에서 밝은 회색 버튼이 되는데, Work 팔레트는
    "남색 바탕 + 연보라 주 강조"다 — 연보라 바탕에 남색 글자(8.16:1)로 바꾼다. 라이트(남색 버튼)는 원본 그대로.
  */
  MuiButton: {
    ...baseButton,
    styleOverrides: {
      ...baseButton.styleOverrides,
      root: (props) => {
        const theme = props.theme as Theme;
        const base: RootStyle = baseButtonRoot ? baseButtonRoot({ theme }) : {};
        return {
          ...base,
          variants: [
            ...(base.variants ?? []),
            {
              props: { color: 'primary', variant: 'contained' },
              style: theme.applyStyles('dark', {
                color: gray[900],
                backgroundColor: brand[300],
                backgroundImage: 'none',
                boxShadow: 'none',
                border: `1px solid ${brand[300]}`,
                '&:hover': { backgroundImage: 'none', backgroundColor: brand[200], boxShadow: 'none' },
                '&:active': { backgroundColor: brand[200] },
              }),
            },
            /*
              보조 버튼(contained secondary)은 노랑 포인트 + 남색 글자(8.48:1). 원본은 브랜드 램프 그라데이션에
              흰 글자라, 연보라 램프로 바뀐 지금은 대비가 2:1 대로 떨어진다.
            */
            {
              props: { color: 'secondary', variant: 'contained' },
              style: {
                color: gray[900],
                backgroundColor: yellow.main,
                backgroundImage: 'none',
                boxShadow: 'none',
                border: `1px solid ${yellow.main}`,
                '&:hover': { backgroundColor: yellow.light, boxShadow: 'none' },
                '&:active': { backgroundColor: yellow.light, backgroundImage: 'none' },
              },
            },
          ],
        } as CSSObject;
      },
    },
  },
  MuiChip: {
    ...baseChip,
    styleOverrides: {
      ...baseChip.styleOverrides,
      root: (props) => {
        const theme = props.theme as Theme;
        const base: RootStyle = baseChipRoot ? baseChipRoot({ theme }) : {};
        return {
          ...base,
          variants: [
            ...(base.variants ?? []),
            { props: { color: 'default' }, style: labelColor(gray[600], gray[300], theme) },
            { props: { color: 'success' }, style: labelColor(green[600], green[300], theme) },
            { props: { color: 'primary', variant: 'outlined' }, style: labelColor(brand[500], brand[300], theme) },
          ],
        } as CSSObject;
      },
    },
  },
};
