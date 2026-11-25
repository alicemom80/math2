// node 로 직접 돌리는 스크립트(음성 목록·녹음)에서도 '@공통/...' 을 찾게 한다.
// vite.config.js 의 별칭(alias)과 같은 폴더
// GitHub 빌드: 앱 옆의 ../공통 / 내 컴퓨터: 어린이 앱 개발/공용/공통
// 사용: node --import ./scripts/common-alias.mjs scripts/voice-list.mjs
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';

const PREFIX = '@공통/';
const COMMON_CANDIDATES = ['../../공통/', '../../../../공용/공통/'].map((p) => new URL(p, import.meta.url));
const COMMON_URL = COMMON_CANDIDATES.find((url) => existsSync(url));
if (!COMMON_URL) throw new Error('공통 폴더를 찾지 못했어요 (어린이 앱 개발/공용/공통)');

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (!specifier.startsWith(PREFIX)) return nextResolve(specifier, context);
    return nextResolve(new URL(specifier.slice(PREFIX.length), COMMON_URL).href, context);
  },
});
