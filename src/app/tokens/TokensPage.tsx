import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import VpnKeyOutlinedIcon from '@mui/icons-material/VpnKeyOutlined';
import DeleteSweepRoundedIcon from '@mui/icons-material/DeleteSweepRounded';
import CreateTokenDialog from './CreateTokenDialog';
import TokenRevealDialog from './TokenRevealDialog';
import RenameTokenDialog from './RenameTokenDialog';
import {
  ApiError,
  formatDate,
  listTokens,
  revokeAllTokens,
  revokeToken,
  tokenStatus,
  TOKEN_PREFIX,
  type ApiToken,
  type CreatedToken,
  type TokenStatus,
} from './tokensStore';
import { displayScopes, SCOPE_DESCRIPTION, type ScopeId } from './scopes';
import { useNotify } from '../../notifications';

const COLUMN_COUNT = 8;

const STATUS_CHIP: Record<TokenStatus, { label: string; color: 'success' | 'warning' | 'error' | 'default' }> = {
  active: { label: '활성', color: 'success' },
  expiring: { label: '곧 만료', color: 'warning' },
  expired: { label: '만료', color: 'error' },
  revoked: { label: '폐기', color: 'default' },
};

/**
 * 개인 API 토큰 관리 화면(`/app/tokens`).
 *
 * 목록·발급·라벨 변경·폐기(한 개 / 전부)를 한다. 원문 토큰은 발급 응답에만 실리므로 발급 직후 1회 표시 다이얼로그에서만
 * 보여주고 상태에 남기지 않는다(닫으면 버린다).
 */
export default function TokensPage() {
  const notify = useNotify();
  const [tokens, setTokens] = React.useState<ApiToken[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [createOpen, setCreateOpen] = React.useState(false);
  const [revealed, setRevealed] = React.useState<CreatedToken | null>(null);
  const [revokeTarget, setRevokeTarget] = React.useState<ApiToken | null>(null);
  const [revoking, setRevoking] = React.useState(false);
  const [renameTarget, setRenameTarget] = React.useState<ApiToken | null>(null);
  const [revokeAllOpen, setRevokeAllOpen] = React.useState(false);
  const [revokingAll, setRevokingAll] = React.useState(false);

  const reload = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setTokens(await listTokens());
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : '토큰 목록을 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void reload();
  }, [reload]);

  const handleCreated = (created: CreatedToken) => {
    setCreateOpen(false);
    setRevealed(created);
  };

  // 1회 표시 다이얼로그를 닫은 뒤에 목록을 새로 고친다(방금 만든 토큰이 표에 들어온다).
  const handleRevealClose = () => {
    setRevealed(null);
    notify.success('토큰을 발급했습니다.');
    void reload();
  };

  const handleRevoke = async () => {
    if (!revokeTarget) return;
    setRevoking(true);
    try {
      await revokeToken(revokeTarget.id);
      setRevokeTarget(null);
      notify.success('토큰을 폐기했습니다.');
      await reload();
    } catch (e: unknown) {
      notify.error(e instanceof Error ? e.message : '토큰을 폐기하지 못했습니다.');
      setRevokeTarget(null);
      // 404(청소 배치로 이미 사라진 행)면 표에 남은 행이 거짓이다 — 목록을 다시 받는다.
      if (e instanceof ApiError && e.status === 404) await reload();
    } finally {
      setRevoking(false);
    }
  };

  // 라벨 변경은 응답(토큰 메타)으로 그 행만 바꿔 즉시 반영한다.
  const handleRenamed = (updated: ApiToken) => {
    setRenameTarget(null);
    setTokens((prev) => prev.map((t) => (t.id === updated.id ? { ...t, ...updated } : t)));
  };

  const handleRevokeAll = async () => {
    setRevokingAll(true);
    try {
      await revokeAllTokens();
      setRevokeAllOpen(false);
      notify.success('토큰을 모두 폐기했습니다.');
    } catch (e: unknown) {
      notify.error(e instanceof Error ? e.message : '토큰을 모두 폐기하지 못했습니다.');
      setRevokeAllOpen(false);
    } finally {
      setRevokingAll(false);
      await reload();
    }
  };

  // 아직 쓸 수 있는(폐기·만료 전) 토큰 수 — "모두 폐기" 버튼과 확인 문구에 쓴다.
  const usableCount = tokens.filter((t) => {
    const status = tokenStatus(t);
    return status === 'active' || status === 'expiring';
  }).length;

  const isEmpty = !loading && !error && tokens.length === 0;

  return (
    <Box sx={{ width: '100%', maxWidth: { sm: '100%', md: '1700px' } }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' }, mb: 3 }}
      >
        <Box>
          <Typography variant="h5" component="h1" sx={{ fontWeight: 700 }}>
            API 토큰
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5, maxWidth: 640 }}>
            스크립트·CI 같은 외부 클라이언트가 내 권한으로 API를 호출할 때 비밀번호 대신 쓰는
            개인 토큰입니다.
          </Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            color="error"
            startIcon={<DeleteSweepRoundedIcon />}
            disabled={loading || usableCount === 0}
            onClick={() => setRevokeAllOpen(true)}
          >
            모두 폐기
          </Button>
          <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => setCreateOpen(true)}>
            새 토큰
          </Button>
        </Stack>
      </Stack>

      {isEmpty ? (
        <Paper
          variant="outlined"
          sx={{
            px: 3,
            py: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 1.5,
          }}
        >
          <VpnKeyOutlinedIcon sx={{ fontSize: 48, color: 'text.secondary' }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            아직 발급한 토큰이 없습니다
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 360 }}>
            첫 토큰을 만들어 외부 스크립트에서 API를 호출해 보세요.
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={() => setCreateOpen(true)}
            sx={{ mt: 1 }}
          >
            첫 토큰 만들기
          </Button>
        </Paper>
      ) : (
        // 좁은 화면에서 열이 글자 폭으로 찌그러지지 않게 최소 폭을 두고 표 안에서 가로 스크롤한다.
        <TableContainer component={Paper} variant="outlined">
          <Table sx={{ minWidth: 1080 }}>
            <TableHead>
              <TableRow sx={{ '& th': { bgcolor: 'action.hover', fontWeight: 600, whiteSpace: 'nowrap' } }}>
                <TableCell sx={{ minWidth: 160 }}>라벨</TableCell>
                <TableCell width={220}>토큰</TableCell>
                <TableCell width={130}>만든 날</TableCell>
                <TableCell width={130}>만료</TableCell>
                <TableCell width={130}>마지막 사용</TableCell>
                <TableCell width={220}>권한</TableCell>
                <TableCell width={110}>상태</TableCell>
                <TableCell width={170} align="right">
                  관리
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {!loading &&
                !error &&
                tokens.map((token) => {
                  const status = tokenStatus(token);
                  const chip = STATUS_CHIP[status];
                  const canRevoke = status === 'active' || status === 'expiring';
                  return (
                    <TableRow key={token.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 500, overflowWrap: 'anywhere' }}>{token.label}</TableCell>
                      <TableCell sx={{ fontFamily: 'monospace', color: 'text.secondary', whiteSpace: 'nowrap' }}>
                        {TOKEN_PREFIX}…{token.hint}
                      </TableCell>
                      <TableCell sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>{formatDate(token.createdAt)}</TableCell>
                      <TableCell sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>{formatDate(token.expiresAt)}</TableCell>
                      <TableCell sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>{formatDate(token.lastUsedAt)}</TableCell>
                      <TableCell>
                        <ScopeChips scopes={token.scopes} />
                      </TableCell>
                      <TableCell>
                        <Chip size="small" variant="outlined" label={chip.label} color={chip.color} />
                      </TableCell>
                      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                        <Button
                          size="small"
                          onClick={() => setRenameTarget(token)}
                          aria-label={`${token.label} 라벨 변경`}
                        >
                          라벨 변경
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          disabled={!canRevoke}
                          onClick={() => setRevokeTarget(token)}
                        >
                          폐기
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              {loading && (
                <TableRow>
                  <TableCell colSpan={COLUMN_COUNT} align="center" sx={{ py: 6, border: 0 }}>
                    <CircularProgress size={28} />
                  </TableCell>
                </TableRow>
              )}
              {!loading && error && (
                <TableRow>
                  <TableCell
                    colSpan={COLUMN_COUNT}
                    align="center"
                    sx={{ py: 6, border: 0, color: 'error.main' }}
                  >
                    {error}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <CreateTokenDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={handleCreated}
      />
      <TokenRevealDialog token={revealed} onClose={handleRevealClose} />

      <RenameTokenDialog
        token={renameTarget}
        onClose={() => setRenameTarget(null)}
        onRenamed={handleRenamed}
      />

      <Dialog open={revokeAllOpen} onClose={() => !revokingAll && setRevokeAllOpen(false)}>
        <DialogTitle>토큰을 모두 폐기할까요?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            아직 쓸 수 있는 토큰 {usableCount}개를 한 번에 폐기합니다. 되돌릴 수 없고, 게이트웨이 캐시 때문에 최대
            5분 안에 모두 차단됩니다. 이 토큰들을 쓰는 스크립트·CI는 인증에 실패합니다.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRevokeAllOpen(false)} disabled={revokingAll}>
            취소
          </Button>
          <Button color="error" variant="contained" onClick={() => void handleRevokeAll()} disabled={revokingAll}>
            모두 폐기
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(revokeTarget)} onClose={() => !revoking && setRevokeTarget(null)}>
        <DialogTitle>토큰을 폐기할까요?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            «{revokeTarget?.label}» 토큰이 최대 1분 안에 차단되며 되돌릴 수 없습니다. 이 토큰을 쓰는
            스크립트는 인증에 실패합니다.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRevokeTarget(null)} disabled={revoking}>
            취소
          </Button>
          <Button color="error" variant="contained" onClick={handleRevoke} disabled={revoking}>
            폐기
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

/**
 * 목록 행의 스코프 칩. 서버가 아직 `scopes` 를 주지 않는 구버전 토큰은 "전체"로 표시한다 —
 * 스코프 도입 전에 만든 토큰은 게이트웨이가 제한 없이 통과시키기 때문이다(§1.3).
 */
function ScopeChips({ scopes }: { scopes?: string[] }) {
  const list = displayScopes(scopes);
  if (list.length === 0) {
    return (
      <Tooltip title="스코프 도입 전에 만든 토큰이라 제한이 없습니다. 새로 발급해 범위를 좁히세요.">
        <Chip size="small" variant="outlined" color="warning" label="전체" />
      </Tooltip>
    );
  }
  return (
    <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap', gap: 0.5 }}>
      {list.map((scope) => (
        <Tooltip key={scope} title={SCOPE_DESCRIPTION[scope as ScopeId] ?? scope}>
          <Chip size="small" variant="outlined" label={scope} sx={{ fontFamily: 'monospace' }} />
        </Tooltip>
      ))}
    </Stack>
  );
}
