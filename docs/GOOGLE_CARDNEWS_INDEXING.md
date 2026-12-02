# 카드뉴스 검색 발견 및 색인 운영

## 구현

- `/sitemap.xml`: 5분 주기로 재검증하는 캐시를 사용한다. 관리자 UI 또는 등록 스크립트로 생성한 글을 모두 포함한다. 관리자 API 저장 시 캐시를 갱신하며, 직접 DB 등록분은 다음 재검증 때 반영된다. 게시글 `lastmod`는 DB의 실제 `updatedAt`이다.
- 정적 페이지에 요청 시각을 가짜 수정일로 표시하지 않는다.
- 사이트맵과 robots.txt의 호스트는 운영 도메인 `https://products.refind.kr`로 고정한다. 로컬 인증 주소가 구글에 제출되지 않도록 한다.
- `/robots.txt`에서 사이트맵을 안내한다.
- `/card-news?page=N`은 서버가 게시글을 렌더링하며 페이지마다 고유 canonical을 갖는다. 페이지 번호는 실제 링크여서 구글이 오래된 글까지 따라갈 수 있다. 기존 더보기 기능도 유지한다.

## 최초 1회 설정

Search Console의 `https://products.refind.kr/` 속성에서 Sitemaps → `sitemap.xml`을 제출한다. 이미 제출돼 있다면 다시 등록할 필요 없다. 이후 글을 등록할 때마다 개별 URL을 수동 제출할 필요 없이 갱신된 사이트맵에서 발견될 수 있다.

이 코드 수정은 배포 후 적용된다. Search Console에 실제 제출됐는지, 계정의 색인 상태가 어떤지는 아직 확인하지 않았다. 제출용 인증 정보는 구성하지 않았다. 기존 TTS 서비스 계정은 Search Console 권한으로 간주하지 않는다.

## 자동 제출 API가 필요한 경우

Search Console API의 Sitemaps submit 메서드를 이용할 수 있다. 속성 접근 권한과 `https://www.googleapis.com/auth/webmasters` OAuth 범위가 필요하다. 사이트맵 주소를 한 번 등록한 뒤 매 게시 시 재제출하는 처리는 필요하지 않다.

## 검증

1. 배포 후 `/sitemap.xml`에 최근 등록한 4건과 기존 게시글이 포함되는지 확인한다.
2. `/card-news?page=2`의 서버 HTML에 게시글 링크가 포함되고 canonical이 해당 페이지를 가리키는지 확인한다.
3. Search Console Sitemaps에서 처리 결과와 마지막 읽은 날짜를 확인한다.
4. 중요 글은 URL 검사로 발견·크롤링·색인 상태를 구분해 점검한다.

## 한계

사이트맵 제출은 구글에 URL을 알리는 수단이며 색인이나 순위를 보장하지 않는다. 일반 블로그·카드뉴스에 Indexing API를 쓰지 않는다. 해당 API는 JobPosting 또는 VideoObject 안의 BroadcastEvent가 있는 페이지를 대상으로 한다.

## 공식 근거

- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/webmaster-tools/v1/sitemaps/submit
- https://developers.google.com/search/apis/indexing-api/v3/quickstart
