import Box from '@mui/material/Box';
import { MARK_NAME } from '../content';

/**
 * Work 브랜드 로고(2026-12-11 확정, 12-12 개선판). 원본은 `public/brand/*.svg` — 글자가 윤곽선이라 글꼴에 기대지 않는다.
 * 마크는 64px 기준 `brand/work-mark.svg` 와 16·24·32px 전용 도안(`work-mark-{16,24,32}.svg`, 표시 크기와 같은 이름을 쓴다).
 * 파비콘(`public/favicon.svg`)은 `brand/work-mark-16.svg` 의 사본, `favicon.ico`·`apple-touch-icon.png`·
 * `brand/work-mark-{192,512}.png`(매니페스트)는 같은 도안을 구운 것이다 — 마크를 바꾸면 전부 다시 만든다.
 * 어두운 판(-dark)은 타일이 한 단계 밝은 남색 #1C2436 이라 남색 바탕 위에서 윤곽이 남는다.
 *
 * 워드마크마다 밝은 바탕용(-light: 남색 글자 + 짙은 연보라)과 어두운 바탕용(-dark: 흰 글자 + 연보라) 두 판이 있다.
 * 두 장을 같이 그리고 현재 색 스킴(`data-mui-color-scheme`)으로 한 장만 보인다 — 다크 섬
 * (`data-mui-color-scheme="dark"` 를 단 구역) 안에서도 조상 선택자라 자동으로 어두운 판이 나온다.
 * `display: none` 인 쪽은 접근성 트리에서도 빠지므로 대체 텍스트가 두 번 읽히지 않는다.
 */
export type Wordmark = 'work' | 'workpage' | 'worktrack' | 'workmate' | 'workbase';

/** viewBox 너비(높이는 전부 64). `<img>` 에 실제 크기를 박아 로딩 중 레이아웃이 흔들리지 않게 한다. */
const VIEW_W: Record<Wordmark, number> = { work: 187, workpage: 287, worktrack: 300, workmate: 290, workbase: 286 };

/** 제품 slug → 워드마크. slug 는 외부 링크 보존 때문에 옛 값이라 이름과 따로 놀아 여기서 잇는다. */
const PRODUCT_WORDMARK: Record<string, Wordmark> = {
  wiki: 'workpage',
  alm: 'worktrack',
  'ai-agent': 'workmate',
  'msa-platform-template': 'workbase',
};
export const productWordmark = (slug: string): Wordmark | undefined => PRODUCT_WORDMARK[slug];

const src = (file: string) => `${import.meta.env.BASE_URL}brand/${file}.svg`;

export function WordmarkImage({ name, height = 28, alt = '' }: { name: Wordmark; height?: number; alt?: string }) {
  const width = Math.round((VIEW_W[name] * height) / 64);
  const img = { display: 'block', width, height, flexShrink: 0 } as const;
  return (
    <Box component="span" sx={{ display: 'inline-flex' }}>
      <Box
        component="img"
        src={src(`${name}-wordmark-light`)}
        alt={alt}
        width={width}
        height={height}
        sx={{ ...img, '[data-mui-color-scheme="dark"] &': { display: 'none' } }}
      />
      <Box
        component="img"
        src={src(`${name}-wordmark-dark`)}
        alt={alt}
        width={width}
        height={height}
        sx={{ ...img, display: 'none', '[data-mui-color-scheme="dark"] &': { display: 'block' } }}
      />
    </Box>
  );
}

/** 헤더·푸터·앱 셸이 같이 쓰는 로고 — 심볼 + "Work". 로고가 화면마다 달라지지 않게 이 컴포넌트 하나만 쓴다. */
export default function BrandLogo({ height = 28 }: { height?: number }) {
  return <WordmarkImage name="work" height={height} alt={MARK_NAME} />;
}
