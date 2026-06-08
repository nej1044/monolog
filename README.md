# Monolog — 티스토리 기술블로그 스킨

미니멀 화이트 + 다크 토글, 그린 액센트(스킨 설정에서 변경 가능). 코드블록 · 자동 목차(TOC) · 읽기 진행률 · 카테고리/검색/방문자수 사이드바.

## 파일 구조 (업로드용)

```
tistory-skin-upload/
├── skin.html        ← 메인 템플릿 (모든 페이지 타입 처리)
├── style.css        ← 스타일 (라이트/다크 토큰 포함)
├── skin.js          ← 테마 토글 · 진행률 · 자동 TOC · 코드 copy 버튼
├── index.xml        ← 스킨 정보 파일 (이름·제작자·버전·설정 변수)
├── preview256.jpg   ← 사용 중인 스킨 미리보기 (256×192)
├── preview560.jpg   ← 스킨 목록 미리보기 (560×420)
├── preview1600.jpg  ← 스킨 상세보기 미리보기 (1600×1200)
├── preview.gif      ← 기본 미리보기 (112×84)
├── CHANGELOG.md     ← 버전별 변경 이력
└── images/          ← (선택) 추가 이미지·스크립트
```

## 업로드 방법

티스토리는 ZIP 업로드를 지원하지 않습니다. **스킨 편집 → HTML 편집**에서 직접 붙여넣습니다.

1. 블로그 관리 → **꾸미기 → 스킨 편집 → html 편집**
2. **HTML** 탭에 `skin.html` 내용을 붙여넣기
3. **CSS** 탭에 `style.css` 내용을 붙여넣기
4. **파일업로드** 탭에 `skin.js` 업로드
   - skin.html 의 `<script src="./skin.js">` 경로가 업로드된 파일을 가리킵니다. (티스토리가 `./` 경로를 자동 처리)
5. 적용 → 저장

> `index.xml` 은 스킨을 **ZIP/스킨등록** 방식으로 배포할 때 쓰입니다. HTML 편집으로 바로 적용할 땐 필요 없지만, 스킨 보관/공유용으로 포함했습니다.

### ⭐ 제작자·미리보기·설정 변수가 보이려면 → ZIP으로 스킨 등록

HTML 편집(붙여넣기)으로 적용하면 티스토리가 `index.xml`과 미리보기 이미지를 **읽지 않아서**, 다음이 모두 안 나옵니다:

- 스킨 편집 화면의 **제작자**가 `unknown` 으로 표시됨
- **미리보기 이미지**가 안 나옴
- *스킨 설정*의 **커스터마이즈 변수 입력칸**(키워드·색상·로고 등)이 안 보임

이걸 모두 나오게 하려면 폴더 전체를 **ZIP으로 압축해 스킨 등록**하세요:

1. 폴더 안의 파일들(skin.html·style.css·index.xml·preview\*.jpg…)을 **ZIP으로 압축**
   - ⚠️ 폴더가 아니라 **파일들이 ZIP 최상위**에 오게 압축 (skin.html 이 zip 루트에 있어야 함)
2. 블로그 관리 → **꾸미기 → 스킨 → 스킨 등록**(또는 *스킨 보관함 → 만들기*)에서 ZIP 업로드
3. 등록된 스킨을 **적용** → 이제 제작자·미리보기·설정 변수 모두 표시됨

## 스킨 옵션 (커스터마이즈)

스킨을 **ZIP/스킨등록** 방식으로 적용하면 *꾸미기 → 스킨 설정*에서 아래 항목을 직접 바꿀 수 있습니다.

| 옵션 | 설명 | 기본값 |
|---|---|---|
| **상단 키워드 문구** (`eyebrow`) | 홈·목록 화면 큰 제목 위 작은 키워드 줄. 비우면 숨겨짐 | `react · typescript · product` |
| **홈 대표 제목** (`heroTitle`) | 홈 맨 위 큰 제목. 비우면 블로그 이름 표시 (헤더 로고 옆 이름은 영향 없음) | (없음) |
| **홈 대표 설명** (`heroDesc`) | 홈 제목 아래 설명. 비우면 블로그 설명 표시 | (없음) |
| **로고 이미지** (`logoImage`) | 헤더·사이드바 프로필 로고. 업로드하면 글자 대신 이미지 표시 | (없음) |
| **로고 글자** (`logoText`) | 로고 이미지가 없을 때 표시되는 글자(1글자 권장) | `R` |
| **프로필 직함** (`profileRole`) | 사이드바 프로필 이름 아래 한 줄 직함. 비우면 숨겨짐 | `tech blog` |
| **강조 색상** (`accentColor`) | 링크·버튼·하이라이트 포인트 색. 다크모드 밝은 색은 자동 계산 | `#1d8a4d` (그린) |

> HTML 편집으로 직접 붙여넣어 쓰는 경우엔 스킨 설정 UI가 없으므로, `skin.html` 에서 `[##_var_eyebrow_##]` · `[##_var_logoText_##]` 부분을 원하는 값으로 직접 바꾸고 로고 이미지 분기(`<s_if_var_logoImage>`)는 지운 뒤 쓰면 됩니다.

## 적용된 치환자

| 영역 | 치환자 |
|---|---|
| 공통 | `<s_t3>`, `[##_title_##]`, `[##_desc_##]`, `[##_blog_link_##]`, `[##_blogger_##]`, `[##_body_id_##]`, `[##_page_title_##]`, `[##_rss_url_##]`, `[##_taglog_link_##]`, `[##_guestbook_link_##]` |
| 광고 | `[##_revenue_list_upper_##]`, `[##_revenue_list_lower_##]` |
| 홈 목록 | `<s_index_article_rep>` + `[##_article_rep_summary_##]` · 썸네일 · 카테고리 · 날짜 · 댓글수 |
| 카테고리/태그/검색/보관함 목록 | `<s_list>` / `<s_list_rep>` + `[##_list_conform_##]` · `[##_list_count_##]` · `[##_list_rep_summary_##]` · `[##_list_rep_regdate_##]` |
| 페이징 | `<s_paging>` / `<s_paging_rep>` + `[##_prev_page_##]` · `[##_paging_rep_link_##]` · `[##_paging_rep_link_num_##]` · `[##_next_page_##]` |
| 글 본문 | `<s_permalink_article_rep>` + `[##_article_rep_desc_##]` |
| 태그 | `<s_tag_label>` / `[##_tag_label_rep_##]` |
| 이전·다음·관련글 | `<s_article_prev>` / `<s_article_next>` / `<s_article_related>` |
| 댓글 | `[##_comment_group_##]` (기본 댓글 치환자) |
| 태그 클라우드 | `<s_tag>` / `<s_tag_rep>` + `[##_tag_link_##]` · `[##_tag_class_##]` · `[##_tag_name_##]` |
| 방명록 | `<s_guest>` + `[##_guestbook_group_##]` (기본 방명록 치환자) |
| 사이드바 | `[##_category_list_##]`, `[##_count_today_##]`, `[##_count_total_##]` |
| 공지 | `<s_notice_rep>` |

## 페이지 타입 처리

`<body id="[##_body_id_##]">` 가 페이지마다 다른 id(`tt-body-index`, `tt-body-page`, `tt-body-category`…)를 받습니다.
CSS 가 이 id 로 분기합니다:

- **홈**(index): 인트로 hero(키워드/제목/설명) + `<s_index_article_rep>` 글 목록 + 사이드바
- **카테고리/태그/검색/보관함**(category/tag/search/archive): `<s_list>` 헤더(`[##_list_conform_##]` = 카테고리명/검색어/태그명, `[##_list_count_##]` 건수) + `<s_list_rep>` 글 목록 + 사이드바
- **글 화면**(page): 사이드바 숨김, 본문 가운데 정렬, skin.js 가 본문 `h2/h3` 로 우측 TOC 자동 생성
- **태그 클라우드**(/tag): `<s_tag>` 로 사용 빈도 5단계(`cloud1`~`cloud5`) 태그 목록
- **방명록**(guestbook): `<s_guest>` + 기본 방명록 치환자 `[##_guestbook_group_##]`

> 헤더 메뉴는 홈·태그·방명록만 둡니다. RSS 는 XML 피드라 메뉴에서 누르면 raw XML 이 보여, 메뉴에서는 빼고 **사이드바 RSS 아이콘**으로만 구독을 제공합니다.

> 티스토리는 **홈 목록(`s_index_article_rep`)**과 **카테고리·검색·태그 목록(`s_list`/`s_list_rep`)**의 치환자 계열이 다릅니다. 둘은 페이지 타입별로 한쪽만 렌더링되므로 양쪽 블록을 모두 둡니다. 현재 카테고리/검색어 이름은 `[##_list_conform_##]` 로 네이티브 표시됩니다.

## 미리보기

![preview](preview560.jpg)

미리보기 이미지는 스킨 **루트**에 규격대로 둡니다(아래 4종). 스킨 등록(ZIP) 시 티스토리 스킨 목록·상세에서 표시됩니다.

| 파일 | 크기 | 용도 |
|---|---|---|
| `preview256.jpg` | 256×192 | 사용 중인 스킨 |
| `preview560.jpg` | 560×420 | 스킨 목록 |
| `preview1600.jpg` | 1600×1200 | 스킨 상세 |
| `preview.gif` | 112×84 | 기본(폴백) |

> `skin.html` 자체는 치환자(`[##_..._##]`)가 텍스트로 보여 브라우저로 직접 열면 깨져 보입니다. 실제 모습은 블로그 적용 후 확인하세요. 현재 미리보기는 브랜드 목업이며, 실제 블로그 스크린샷으로 교체하면 더 좋습니다.

## 버전 관리

[유의적 버전(SemVer)](https://semver.org/lang/ko/)을 따릅니다 — `MAJOR.MINOR.PATCH`.
변경 이력은 [`CHANGELOG.md`](CHANGELOG.md)에 기록합니다.

버전을 올릴 때는 **세 곳을 함께** 수정하고 태그를 답니다:

1. `index.xml` 의 `<version>`
2. `skin.html` 푸터의 `Monolog · … · vX.Y.Z`
3. `CHANGELOG.md` 에 새 버전 항목 추가
4. 커밋 후 git 태그: `git tag v1.0.0 && git push --tags`
   - GitHub 에서 태그로 **Release** 를 만들면 사용자가 버전별 ZIP 을 받기 좋습니다.

## 라이선스

이 스킨은 **[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)** 으로 배포됩니다.
자유롭게 사용·수정·재배포할 수 있으나 **저작자 표시**가 필요하며 **상업적 사용은 금지**됩니다. 자세한 내용은 [`LICENSE`](LICENSE) 참고.

## 댓글

댓글은 공식 권장 방식인 **기본 댓글 치환자 `[##_comment_group_##]`** 를 사용합니다. 티스토리가 댓글 개수·목록·작성폼을 통째로 렌더링하므로 기능 변경에도 스킨 수정이 필요 없습니다. 기본 스타일이 적용되며, 디자인을 더 맞추려면 `.tt-area-reply`, `.tt-box-write` 등 티스토리 댓글 클래스에 CSS 를 추가하면 됩니다.

## 확인 필요 (테스트 권장)

- **페이징** `[##_no_more_prev_##]`/`[##_no_more_next_##]` 의 비활성 클래스 처리는 블로그에서 한 번 확인하세요.
- 글이 여러 개인 카테고리/검색에서 목록이 정상 출력되는지 확인하세요.
- `[##_article_rep_author_##]`(퍼머링크 작성자)는 팀블로그 전용이라 1인 블로그에서는 빈 값일 수 있습니다.
