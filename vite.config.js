import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import { offlineServiceWorker } from './scripts/sw-plugin.mjs';

// 여러 앱이 함께 쓰는 코드 폴더
// GitHub 빌드: 앱 옆의 ../공통 / 내 컴퓨터: 어린이 앱 개발/공용/공통
const COMMON_CANDIDATES = ['../공통', '../../../공용/공통'];
const COMMON_DIR = COMMON_CANDIDATES
  .map((p) => fileURLToPath(new URL(p, import.meta.url)))
  .find((dir) => existsSync(dir));
if (!COMMON_DIR) throw new Error(`공통 폴더를 찾지 못했어요: ${COMMON_CANDIDATES.join(', ')}`);

export default defineConfig({
  // GitHub Pages는 https://계정.github.io/저장소이름/ 아래에서 열리므로 상대 경로로 묶는다.
  base: './',
  resolve: { alias: { '@공통': COMMON_DIR } },
  // 개발 서버는 기본으로 프로젝트 밖 파일을 못 읽으므로 공통 폴더를 허용한다
  server: { port: 5173, fs: { allow: ['.', COMMON_DIR] } },
  // 빌드할 때 오프라인 저장 파일(sw.js)을 만든다
  plugins: [offlineServiceWorker()],
  test: {
    include: ['tests/unit/**/*.test.js'],
  },
});
