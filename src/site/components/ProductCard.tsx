import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { HairlineCard, MONO } from '../ui';
import type { Product } from '../content';
import { WordmarkImage, productWordmark } from './BrandLogo';

/**
 * 제품 카드 — 홈의 제품 줄과 /products 인덱스가 같은 카드를 쓴다(같은 제품이 화면마다 다르게 생기지 않게).
 * 제목 자리는 제품 워드마크다. 헤딩 안의 `<img alt>` 가 헤딩의 이름이 되므로 스크린리더·크롤러에는 제품명이 그대로 간다.
 */
export default function ProductCard({ product }: { product: Product }) {
  const mark = productWordmark(product.slug);
  return (
    <HairlineCard to={`/products/${product.slug}`}>
      <Stack sx={{ height: '100%' }}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', columnGap: 1, rowGap: 1, mb: 1.5, minHeight: 28 }}>
          <Typography variant="h6" component="h3" sx={{ fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1 }}>
            {mark ? <WordmarkImage name={mark} height={26} alt={product.name} /> : product.name}
          </Typography>
          {/* `liveUrl` 이 있으면 지금 바로 열어볼 수 있다는 뜻이다 — 카드에서 바로 보이게 한다. */}
          {product.liveUrl && <Chip label="라이브" size="small" color="primary" variant="outlined" sx={{ borderRadius: '4px' }} />}
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, flexGrow: 1 }}>
          {product.tagline}
        </Typography>
        <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', mt: 2, color: 'text.secondary' }}>
          {/* 저장소가 비공개인 제품에 'OPEN SOURCE' 를 찍지 않는다 — kicker 가 그 자리를 대신한다. */}
          <Typography variant="caption" sx={{ fontFamily: MONO, letterSpacing: '0.08em' }}>
            {product.kicker ?? 'OPEN SOURCE'}
          </Typography>
          <ArrowForwardRoundedIcon sx={{ fontSize: 14 }} />
        </Stack>
      </Stack>
    </HairlineCard>
  );
}
