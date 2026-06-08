# ROOT_LOG — 티스토리 기술블로그 스킨

미니멀 화이트 + 다크 토글, 블루 액센트. 코드블록 · 자동 목차(TOC) · 읽기 진행률 · 카테고리/검색/방문자수 사이드바.

## 파일 구조 (업로드용)

```
tistory-skin-upload/
├── skin.html      ← 메인 템플릿 (모든 페이지 타입 처리)
├── style.css      ← 스타일 (라이트/다크 토큰 포함)
├── skin.js        ← 테마 토글 · 진행률 · 자동 TOC · 코드 copy 버튼
├── index.xml      ← 스킨 정보 파일
└── images/        ← (선택) preview.jpg 등 미리보기 이미지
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

## 스킨 옵션 (커스터마이즈)

스킨을 **ZIP/스킨등록** 방식으로 적용하면 *꾸미기 → 스킨 설정*에서 아래 항목을 직접 바꿀 수 있습니다.

| 옵션 | 설명 | 기본값 |
|---|---|---|
| **상단 키워드 문구** (`eyebrow`) | 홈·목록 화면 큰 제목 위 작은 키워드 줄. 비우면 숨겨짐 | `react · typescript · product` |
| **로고 이미지** (`logoImage`) | 헤더·사이드바 프로필 로고. 업로드하면 글자 대신 이미지 표시 | (없음) |
| **로고 글자** (`logoText`) | 로고 이미지가 없을 때 표시되는 글자(1글자 권장) | `R` |
| **프로필 직함** (`profileRole`) | 사이드바 프로필 이름 아래 한 줄 직함. 비우면 숨겨짐 | `tech blog` |

> HTML 편집으로 직접 붙여넣어 쓰는 경우엔 스킨 설정 UI가 없으므로, `skin.html` 에서 `[##_var_eyebrow_##]` · `[##_var_logoText_##]` 부분을 원하는 값으로 직접 바꾸고 로고 이미지 분기(`<s_if_var_logoImage>`)는 지운 뒤 쓰면 됩니다.

## 적용된 치환자

| 영역 | 치환자 |
|---|---|
| 공통 | `<s_t3>`, `[##_title_##]`, `[##_desc_##]`, `[##_blog_link_##]`, `[##_blogger_##]`, `[##_body_id_##]`, `[##_page_title_##]`, `[##_rss_url_##]`, `[##_taglog_link_##]`, `[##_guestbook_link_##]` |
| 광고 | `[##_revenue_list_upper_##]`, `[##_revenue_list_lower_##]` |
| 글 목록 | `<s_index_article_rep>` + `[##_article_rep_summary_##]` · 썸네일 · 카테고리 · 날짜 · 댓글수 |
| 페이징 | `<s_paging>` / `<s_paging_rep>` / `[##_paging_rep_link_##]` |
| 글 본문 | `<s_permalink_article_rep>` + `[##_article_rep_desc_##]` |
| 태그 | `<s_tag_label>` / `[##_tag_label_rep_##]` |
| 이전·다음·관련글 | `<s_article_prev>` / `<s_article_next>` / `<s_article_related>` |
| 댓글 | `<s_rp>` / `<s_rp_rep>` / `<s_rp_input_form>` |
| 사이드바 | `[##_category_list_##]`, `[##_count_today_##]`, `[##_count_total_##]` |
| 공지 | `<s_notice_rep>` |

## 페이지 타입 처리

`<body id="[##_body_id_##]">` 가 페이지마다 다른 id(`tt-body-index`, `tt-body-page`, `tt-body-category`…)를 받습니다.
CSS 가 이 id 로 분기합니다:

- **홈**(index): 인트로 hero(키워드/제목/설명) + 글 목록 + 사이드바
- **카테고리/태그/아카이브**(category/tag/archive): skin.js 가 URL에서 현재 이름을 읽어 제목 배너를 표시 + 글 목록 + 사이드바
- **검색**(search): `<s_list>` "검색 결과 N건" 헤더 + 글 목록 + 사이드바
- **글 화면**(page): 사이드바 숨김, 본문 가운데 정렬, skin.js 가 본문 `h2/h3` 로 우측 TOC 자동 생성

> 카테고리/태그 배너는 티스토리에 "현재 카테고리 이름" 치환자가 없어, skin.js 가 주소(`/category/...`, `/tag/...`)에서 이름을 읽어 채웁니다. JS가 꺼져 있으면 배너는 표시되지 않고 글 목록만 보입니다.

## 미리보기

`skin.html` 은 치환자(`[##_..._##]`)가 그대로 텍스트로 보이므로 브라우저에서 직접 열면 디자인이 깨져 보입니다. 실제 적용 모습은 블로그에 올린 뒤 확인하세요.

> 스크린샷을 `images/preview.jpg` 로 추가하면 이 자리에서 미리 보여줄 수 있습니다.
> <!-- ![preview](images/preview.jpg) -->

## 라이선스

이 스킨은 **[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)** 으로 배포됩니다.
자유롭게 사용·수정·재배포할 수 있으나 **저작자 표시**가 필요하며 **상업적 사용은 금지**됩니다. 자세한 내용은 [`LICENSE`](LICENSE) 참고.

## 확인 필요 (테스트 권장)

댓글 입력폼 치환자(`[##_rp_input_name_##]`, `[##_rp_input_comment_##]`, `[##_rp_input_button_##]` 등)는
티스토리 버전에 따라 동작이 다를 수 있습니다. 실제 블로그에서 댓글 작성을 한 번 테스트해보고,
이상하면 댓글 영역만 티스토리 기본 스킨의 `<s_rp>` 블록으로 교체하면 됩니다.
