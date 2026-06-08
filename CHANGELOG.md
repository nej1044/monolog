# Changelog

이 프로젝트의 주요 변경사항을 기록합니다.
형식은 [Keep a Changelog](https://keepachangelog.com/ko/1.1.0/)를 따르고,
[유의적 버전(SemVer)](https://semver.org/lang/ko/)을 사용합니다.

버전은 **세 곳을 함께** 올립니다 → `index.xml`의 `<version>`, `skin.html` 푸터의 `v…`, git 태그 `vX.Y.Z`.

## [Unreleased]

## [1.0.0] - 2026-06-08

### 최초 릴리스
- 미니멀 라이트/다크 토글 기술블로그 스킨 (Pretendard + JetBrains Mono)
- 그린 액센트 — *스킨 설정 → 강조 색상*에서 색 변경, 다크용 톤 자동 계산
- 글 목록: 홈(`s_index_article_rep`) + 카테고리/태그/검색/보관함(`s_list`/`s_list_rep`), 페이징
- 글 본문: 자동 목차(TOC), 읽기 진행률 바, 코드블록 copy 버튼
- 댓글·방명록은 기본 치환자(`[##_comment_group_##]`, `[##_guestbook_group_##]`), 태그 클라우드(`s_tag`)
- 사이드바: 프로필(블로그 대표 이미지 아바타), 카테고리, 검색, 방문자수
- 스킨 설정 변수: 키워드 문구·홈 제목/설명·로고(이미지/글자)·프로필 직함·강조 색상
- 미리보기 이미지 4종, CC BY-NC 4.0

[Unreleased]: https://github.com/nej1044/tistory-monolog-skin/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/nej1044/tistory-monolog-skin/releases/tag/v1.0.0
