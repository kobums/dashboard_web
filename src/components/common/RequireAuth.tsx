import { Navigate, Outlet } from 'react-router-dom'
import { getToken } from '../../lib/api'

// 토큰(dash_token)이 없으면 로그인으로 — 실제 검증은 API 401 에서 한다 (lib/api 인터셉터).
export default function RequireAuth() {
  if (!getToken()) {
    return <Navigate to="/login" replace />
  }
  return <Outlet />
}
