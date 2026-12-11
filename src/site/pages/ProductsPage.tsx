import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import SitePage from '../components/SitePage';
import ProductCard from '../components/ProductCard';
import { GridSection, ComparisonTable } from '../ui';
import { getProduct, comparison, lineup, TRADEMARK_NOTICE } from '../content';
import { useSeo } from '../seo';

export default function ProductsPage() {
  useSeo({
    title: '제품 — WorkPage · WorkTrack · WorkMate · WorkBase | chanho',
    description:
      '문서 위키 WorkPage, 이슈·스프린트 트래커 WorkTrack, MCP 로 둘을 다루는 AI 에이전트 WorkMate, 그리고 셋이 올라가는 플랫폼 WorkBase. 도커로 셀프호스팅합니다.',
    canonicalPath: '/products',
  });
  return (
    <SitePage>
      <Container maxWidth="lg" sx={{ pt: { xs: 7, md: 12 }, pb: { xs: 5, md: 8 } }}>
        <Typography component="h1" sx={{ fontWeight: 800, letterSpacing: '-0.03em', fontSize: 'clamp(2.2rem, 6vw, 3.4rem)', lineHeight: 1.08 }}>
          제품
        </Typography>
        <Typography sx={{ mt: 2.5, color: 'text.secondary', maxWidth: 620, fontSize: '1.1rem', lineHeight: 1.7 }}>
          {lineup.sub}
        </Typography>
      </Container>

      <GridSection index="01" label="PRODUCTS" title={lineup.title}>
        <Grid container spacing={{ xs: 2, md: 2.5 }}>
          {lineup.order.flatMap((slug) => getProduct(slug) ?? []).map((p) => (
            <Grid key={p.slug} size={{ xs: 12, sm: 6, md: 3 }}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>
      </GridSection>
      {/* 대조표 — 답변 엔진이 "Confluence 대안" 질문에 인용할 사실을 한 표에 모아 둔다. */}
      <GridSection index="02" label="COMPARISON" title={comparison.title} caption={comparison.sub}>
        <ComparisonTable columns={comparison.columns} rows={comparison.rows} caption={`비교 대상 제품의 정보는 널리 알려진 공개 사실만 적었습니다. 요금·기능은 각 제품의 공식 페이지에서 확인하세요. ${TRADEMARK_NOTICE}`} />
      </GridSection>

      <Box sx={{ borderTop: '1px solid', borderColor: 'divider' }} />
    </SitePage>
  );
}
