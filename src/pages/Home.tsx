import { Link as RouterLink } from 'react-router-dom';
import type { Theme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchRoundedIcon from '@mui/icons-material/LaunchRounded';
import SitePage from '../site/components/SitePage';
import ProductCard from '../site/components/ProductCard';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { WikiMock, AlmMock, AgentMock, PlatformMock } from '../site/components/ProductMocks';
import { HairlineCard, MONO } from '../site/ui';
import { hero, lineup, features, composition, openSource, faq, finalCta, definition, GITHUB_URL, START_URL, getProduct, type Feature } from '../site/content';
import { useSeo, softwareApplicationJsonLd, faqPageJsonLd } from '../site/seo';

const PILL = { borderRadius: 999, px: 3 } as const;

/** CSS 변수 모드라 팔레트 값에 alpha() 를 씌우면 스킴을 안 따라간다 — 채널 변수로 만든다. */
const brand = (a: number) => (t: Theme) => `rgba(${t.vars!.palette.primary.mainChannel} / ${a})`; // AppTheme 은 항상 cssVariables 모드

/**
 * 섹션 리듬. 홈의 모든 섹션이 같은 위아래 여백·같은 구분선을 쓴다 — 섹션마다 py 를 손으로 적으면
 * 8/14·10/16·8/12 처럼 조금씩 어긋나 스크롤 리듬이 깨진다(정리 전 실제로 그랬다).
 */
const SECTION_PY = { xs: 8, md: 12 } as const;
const sectionSx = { borderTop: '1px solid', borderColor: 'divider' } as const;

/** 섹션 공통 헤더 — 가운데 정렬, 큰 제목 + 한 줄 부제. */
function SectionHead({ eyebrow, title, sub, align = 'center' }: { eyebrow?: string; title: string; sub?: string; align?: 'center' | 'left' }) {
  return (
    <Box sx={{ textAlign: align, mx: align === 'center' ? 'auto' : 0, maxWidth: 760, mb: { xs: 5, md: 6 } }}>
      {eyebrow && (
        <Typography sx={{ fontFamily: MONO, fontSize: '0.75rem', letterSpacing: '0.16em', color: 'primary.main', fontWeight: 700, mb: 1.5 }}>
          {eyebrow}
        </Typography>
      )}
      <Typography component="h2" sx={{ fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.12, fontSize: 'clamp(1.8rem, 4.2vw, 2.8rem)', wordBreak: 'keep-all' }}>
        {title}
      </Typography>
      {sub && (
        <Typography sx={{ mt: 2, color: 'text.secondary', fontSize: 'clamp(1rem, 1.8vw, 1.15rem)', lineHeight: 1.7 }}>
          {sub}
        </Typography>
      )}
    </Box>
  );
}

const mocks: Record<Feature['slug'], () => React.JSX.Element> = {
  wiki: WikiMock,
  alm: AlmMock,
  'ai-agent': AgentMock,
  'msa-platform-template': PlatformMock,
};

/** 기능 블록 — 텍스트와 화면을 좌우 교차 배치. 홀수 블록은 화면이 오른쪽. */
function FeatureBlock({ feature, flip }: { feature: Feature; flip: boolean }) {
  const Mock = mocks[feature.slug];
  const product = getProduct(feature.slug);
  return (
    <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: 'center', py: { xs: 5, md: 7 } }}>
      <Grid size={{ xs: 12, md: 5 }} sx={{ order: { md: flip ? 2 : 1 }, minWidth: 0 }}>
        <Typography sx={{ fontFamily: MONO, fontSize: '0.75rem', letterSpacing: '0.16em', color: 'primary.main', fontWeight: 700, mb: 1.5 }}>
          {feature.eyebrow} · {product?.name}
        </Typography>
        <Typography component="h3" sx={{ fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.18, fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', wordBreak: 'keep-all' }}>
          {feature.title}
        </Typography>
        <Typography sx={{ mt: 2, color: 'text.secondary', lineHeight: 1.75, fontSize: '1.05rem' }}>{feature.body}</Typography>
        <Stack component="ul" spacing={1} sx={{ mt: 3, pl: 0, listStyle: 'none', m: 0 }}>
          {feature.bullets.map((b) => (
            <Stack key={b} component="li" direction="row" spacing={1.25} sx={{ alignItems: 'flex-start' }}>
              <CheckRoundedIcon sx={{ fontSize: 18, color: 'primary.main', mt: '3px' }} />
              <Typography variant="body2" sx={{ lineHeight: 1.7 }}>
                {b}
              </Typography>
            </Stack>
          ))}
        </Stack>
        {/*
          활용 예 — 기능 나열만으로는 "그래서 뭘 맡기나"가 안 그려지는 블록에만 붙인다.
          각 줄은 제품 상세의 시나리오 카드 앵커로 바로 내려간다.
        */}
        {feature.scenarios && (
          <Box sx={{ mt: 3.5, pl: 2, borderLeft: '2px solid', borderColor: brand(0.35) }}>
            <Typography sx={{ fontFamily: MONO, fontSize: '0.7rem', letterSpacing: '0.14em', color: 'text.secondary', mb: 1.25 }}>
              이렇게 씁니다
            </Typography>
            <Stack component="ul" spacing={1} sx={{ pl: 0, listStyle: 'none', m: 0 }}>
              {feature.scenarios.map((s) => (
                <Box component="li" key={s.to}>
                  <Link component={RouterLink} to={s.to} variant="body2" sx={{ lineHeight: 1.7, fontWeight: 500, wordBreak: 'keep-all' }}>
                    {s.label}
                  </Link>
                </Box>
              ))}
            </Stack>
          </Box>
        )}
        <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap', gap: 1.5, mt: 4 }}>
          {feature.liveUrl && (
            <Button href={feature.liveUrl} variant="contained" endIcon={<LaunchRoundedIcon />} sx={PILL}>
              {product?.name} 열기
            </Button>
          )}
          <Button component={RouterLink} to={`/products/${feature.slug}`} variant={feature.liveUrl ? 'text' : 'outlined'} endIcon={<ArrowForwardRoundedIcon />} sx={PILL}>
            자세히 보기
          </Button>
        </Stack>
      </Grid>
      <Grid size={{ xs: 12, md: 7 }} sx={{ order: { md: flip ? 1 : 2 }, minWidth: 0 }}>
        <Mock />
      </Grid>
    </Grid>
  );
}

export default function Home() {
  useSeo({
    title: 'chanho — 문서·이슈·협업을 한 곳에서 | Confluence·Jira 의 오픈소스 대안',
    description: definition,
    canonicalPath: '/',
    // 홈은 "제품이 무엇인가"와 "자주 묻는 질문" 둘 다를 답한다 — 답변 엔진이 두 스키마를 각각 쓴다.
    jsonLd: [softwareApplicationJsonLd(), faqPageJsonLd(faq)],
  });
  const featureOrder = (f: Feature) => lineup.order.indexOf(f.slug);
  const orderedFeatures = [...features].sort((a, b) => featureOrder(a) - featureOrder(b));
  return (
    <SitePage>
      {/* 히어로 — 배지(노랑 포인트) · 헤드라인 · 정의문 · CTA 두 개. 장식 그라데이션·대형 목업은 걷어냈다(아래 기능 블록에 제품별 화면이 있다). */}
      <Box component="section">
        <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 12 }, pb: SECTION_PY, textAlign: 'center' }}>
          {/* AI 배지 — 칩 자체가 제품 상세로 가는 링크다(장식이 아니라 진입점). 노랑 위 글자는 남색(8.48:1). */}
          <Chip
            component={RouterLink}
            to={hero.badge.to}
            clickable
            color="secondary"
            icon={<AutoAwesomeRoundedIcon sx={{ fontSize: 16 }} />}
            label={hero.badge.label}
            sx={{
              mb: { xs: 3, md: 4 },
              borderRadius: 999,
              height: 32,
              fontWeight: 600,
              fontSize: '0.8rem',
              bgcolor: 'secondary.main',
              border: 'none',
              '& .MuiChip-label, & .MuiChip-icon': { color: 'secondary.contrastText' },
              '&:hover': { bgcolor: 'secondary.light' },
            }}
          />
          <Typography
            component="h1"
            sx={{ fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.08, fontSize: 'clamp(2.2rem, 7vw, 4.8rem)', mx: 'auto', maxWidth: 920, wordBreak: 'keep-all' }}
          >
            {hero.headline[0]}
            <Box component="br" sx={{ display: { xs: 'none', sm: 'inline' } }} />
            {hero.headline[1]}
          </Typography>
          <Typography sx={{ mt: 3, mx: 'auto', maxWidth: 640, color: 'text.secondary', fontSize: 'clamp(1.05rem, 2vw, 1.2rem)', lineHeight: 1.7, wordBreak: 'keep-all' }}>
            {hero.sub}
          </Typography>
          <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'center', flexWrap: 'wrap', gap: 1.5, mt: 5 }}>
            <Button href={START_URL} variant="contained" size="large" endIcon={<ArrowForwardRoundedIcon />} sx={{ ...PILL, px: 4 }}>
              {hero.cta}
            </Button>
            <Button href={GITHUB_URL} target="_blank" rel="noopener" variant="outlined" size="large" startIcon={<GitHubIcon />} sx={PILL}>
              {hero.secondary}
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* 제품 4개 — 워드마크 카드. /products 인덱스와 같은 카드 컴포넌트. */}
      <Box component="section" sx={sectionSx}>
        <Container maxWidth="lg" sx={{ py: SECTION_PY }}>
          <SectionHead eyebrow="PRODUCTS" title={lineup.title} sub={lineup.sub} />
          <Grid container spacing={{ xs: 2, md: 2.5 }}>
            {lineup.order.flatMap((slug) => getProduct(slug) ?? []).map((p) => (
              <Grid key={p.slug} size={{ xs: 12, sm: 6, md: 3 }}>
                <ProductCard product={p} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 핵심 기능 — 쓰기 / 추적 / 맡기기 / 실행. 제품 카드와 같은 순서. */}
      <Box component="section" sx={sectionSx}>
        <Container maxWidth="lg" sx={{ pt: SECTION_PY, pb: { xs: 3, md: 5 } }}>
          <SectionHead
            eyebrow="ONE PLATFORM"
            title="맡기고, 쓰고, 추적하고, 실행하기 — 하나의 플랫폼에서"
            sub="문서 위키와 이슈 트래커가 같은 로그인, 같은 게이트웨이 위에서 돌아갑니다. AI 에이전트도 같은 자리에 멤버로 앉습니다. 어디서 시작하든 나머지가 이미 연결돼 있습니다."
          />
          {orderedFeatures.map((f, i) => (
            <FeatureBlock key={f.slug} feature={f} flip={i % 2 === 1} />
          ))}
        </Container>
      </Box>

      {/* 오픈소스 · 셀프호스팅 — 무엇을 띄우게 되나(구성 스트립) + 공개 저장소. 숫자는 전부 products.ts 스펙과 같은 사실. */}
      <Box component="section" sx={sectionSx}>
        <Container maxWidth="lg" sx={{ py: SECTION_PY }}>
          <SectionHead eyebrow="OPEN SOURCE · SELF-HOSTED" title={openSource.title} sub={openSource.sub} />
          <Stack
            component="ul"
            direction="row"
            sx={{ listStyle: 'none', m: 0, mb: { xs: 4, md: 5 }, p: 0, flexWrap: 'wrap', justifyContent: 'center', gap: { xs: 2.5, md: 5 } }}
          >
            {composition.map((c) => (
              <Stack key={c.label} component="li" direction="row" spacing={1} sx={{ alignItems: 'baseline' }}>
                <Typography sx={{ fontFamily: MONO, fontWeight: 700, fontSize: '1.4rem', color: 'primary.main', lineHeight: 1 }}>{c.value}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {c.label}
                </Typography>
              </Stack>
            ))}
          </Stack>
          <Grid container spacing={{ xs: 2, md: 2.5 }}>
            {openSource.repos.map((r) => (
              <Grid key={r.name} size={{ xs: 12, sm: 6, md: 3 }}>
                <HairlineCard href={r.url}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1 }}>
                    <GitHubIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                    <Typography sx={{ fontFamily: MONO, fontWeight: 700, fontSize: '0.95rem' }}>{r.name}</Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                    {r.desc}
                  </Typography>
                </HairlineCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FAQ */}
      <Box component="section" sx={sectionSx}>
        <Container maxWidth="md" sx={{ py: SECTION_PY }}>
          <SectionHead eyebrow="FAQ" title="자주 묻는 질문" />
          <Box sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
            {faq.map((item) => (
              <Accordion
                key={item.q}
                disableGutters
                elevation={0}
                square
                sx={{ bgcolor: 'transparent', borderBottom: '1px solid', borderColor: 'divider', '&::before': { display: 'none' } }}
              >
                <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />} sx={{ px: 0, py: 1, '& .MuiAccordionSummary-content': { my: 1.5 } }}>
                  <Typography component="h3" sx={{ fontWeight: 700, fontSize: '1.05rem' }}>
                    {item.q}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 0, pt: 0, pb: 3 }}>
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>{item.a}</Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Container>
      </Box>

      {/*
        마지막 CTA — 남색 띠. `data-mui-color-scheme="dark"` 를 단 구역은 그 안의 CSS 변수·applyStyles('dark') 가
        다크 값으로 풀린다 — 남색 바탕 + 연보라 주 버튼이 테마 그대로 나온다(색을 따로 박지 않는다).
      */}
      <Box component="section" data-mui-color-scheme="dark" sx={{ bgcolor: 'background.default', color: 'text.primary' }}>
        <Container maxWidth="lg" sx={{ py: { xs: 10, md: 14 }, textAlign: 'center' }}>
          <Typography component="h2" sx={{ fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1.1, fontSize: 'clamp(2rem, 5vw, 3.2rem)', wordBreak: 'keep-all' }}>
            {finalCta.title}
          </Typography>
          <Typography sx={{ mt: 2.5, mx: 'auto', maxWidth: 560, color: 'text.secondary', fontSize: '1.1rem', lineHeight: 1.7, wordBreak: 'keep-all' }}>
            {finalCta.sub}
          </Typography>
          <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'center', flexWrap: 'wrap', gap: 1.5, mt: 5 }}>
            <Button href="/wiki/" variant="contained" size="large" endIcon={<LaunchRoundedIcon />} sx={PILL}>
              WorkPage 열기
            </Button>
            <Button href="/alm/" variant="contained" size="large" endIcon={<LaunchRoundedIcon />} sx={PILL}>
              WorkTrack 열기
            </Button>
            <Button href={GITHUB_URL} target="_blank" rel="noopener" variant="outlined" size="large" startIcon={<GitHubIcon />} sx={PILL}>
              GitHub
            </Button>
          </Stack>
        </Container>
      </Box>
    </SitePage>
  );
}
