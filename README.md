# 1. 프로젝트 소개

## 관상네컷 

- MediaPipe를 활용한 AI 관상 및 사주 분석 서비스

## 기술 스택

- **프론트**: React, TypeScript, Vite, Tailwind, MediaPipe (얼굴 랜드마크 클라이언트 연산)
- **백엔드**: Spring Boot - DB관련 프로세스, MySQL,  FastAPI - 관상/사주 분석, 
- **AI**:RAG(Redis), GMS(LLM), 미래 이미지 생성(Gemini)

## 실행 방법

1. `.env` 설정 (DB, GMS_KEY 등)
2. compose.dev.was.yml 빌드 및 실행, redis 컨테이너 내부에서 indexer.py 인덱싱파일 실행
3. 프론트: `cd client/webClient && npm i && npm run dev` (Node 20.20)

## 주요 기능

- 개인/모임 관상 및 사주 분석 (랜드마크 → rule-based → RAG·LLM)
- 사주 분석, 모임 궁합
- 미래 얼굴 이미지 생성
- 네컷 포토부스, 랭킹

## 프로젝트 구조

- `client/webClient` — 프론트
- `server` — Spring Boot(8080) + 이미지생성 호출(8001)
- `AItestFile_saju/python` — 관상·사주 API(8000)
- `welstoryLunch` — welstory 연동(8002)

### 인프라 구성도
<img width="1388" height="1216" alt="image" src="https://github.com/user-attachments/assets/487556ba-327f-4851-a36c-68f8a67e22e4" />


# 2. 프로젝트에서 사용하는 외부 서비스 정보
- GMS : key는 .env에 정의 후 compose에서 알아서 적용됨
- Welstory : key는 .env에 정의 후 compose에서 알아서 적용됨
- Gemini Nanobanana : key는 .env에 정의 후 compose에서 알아서 적용됨



# 3. 기능 소개
### 개인 관상 기능 요약
<img width="2050" height="1084" alt="image" src="https://github.com/user-attachments/assets/3cfa3634-3bb8-4a5c-a649-99fe2ed310e4" />


### 모임 관상 기능 요약
<img width="2010" height="1092" alt="image" src="https://github.com/user-attachments/assets/efcf4a4c-7249-4dc0-891c-9f646bf910ad" />


### 개인 관상 상세
- 메인 페이지
<img width="2868" height="1626" alt="image" src="https://github.com/user-attachments/assets/2362144e-ebc3-4fc1-84a0-7e9a0c455911" />


- 개인 관상 클릭 후 사진 촬영 or 사진 업로드
<img width="2880" height="1622" alt="image" src="https://github.com/user-attachments/assets/92d781da-e540-448f-8cd9-230f29774323" />

<img width="2880" height="1614" alt="image" src="https://github.com/user-attachments/assets/349414f4-bc56-46fa-ad97-3e5700dc7942" />

- 사주 정보 입력 후 풀이 받기
<img width="2866" height="1612" alt="image" src="https://github.com/user-attachments/assets/2df4c6a7-ef4a-4833-9645-45a566f84674" />


- 분석 결과 확인
- 분석 도중 / 이후 싸피 네컷 촬영 가능 (브라우저에서 이미지 다운로드 가능)
- 결과탭에서 미래의 나 확인 가능 (10, 20, 30년 후 미래 나의 이미지 생성)
- 체질 분석에서 웰스토리API 와 연동하여 나의 관상 / 사주 분석 결과 체질에 맞는 오늘의 점심메뉴 추천
<img width="2876" height="1614" alt="image" src="https://github.com/user-attachments/assets/3b5b7548-12a2-498e-aa53-f83cd7af7d0c" />

<img width="2880" height="1458" alt="image" src="https://github.com/user-attachments/assets/aa9e3280-b165-4ff8-8c14-1ba01371c1f2" />

<img width="2878" height="1618" alt="image" src="https://github.com/user-attachments/assets/0aa787a0-9146-46e8-b9b2-bfdd0119072b" />

<img width="2880" height="1616" alt="image" src="https://github.com/user-attachments/assets/c93013f9-7dd5-4c7d-8db0-f44be781f895" />


- 결과 링크 저장 가능(사진은 DB에 저장 안함)
<img width="2879" height="1620" alt="image" src="https://github.com/user-attachments/assets/071b0471-a08b-4394-ae3c-59c335f05e04" />


### 모임 궁합 상세
- 모임 궁합 클릭 후 사진 촬영 or 사진 업로드
<img width="2880" height="1600" alt="image" src="https://github.com/user-attachments/assets/0ca069d3-7ecf-45d2-b85a-0ac3bd20bcc9" />


- 감지된 각 유저별 사주 정부 입력 후 풀이 받기
<img width="2880" height="1618" alt="image" src="https://github.com/user-attachments/assets/38a39aeb-a302-41e5-b3ef-5bff777976b8" />


- 분석 결과 확인 및 결과 링크 저장 가능(사진은 DB에 저장 안함), 부여받은 점수로 랭킹 등록 가능
- 분석 도중 / 이후 싸피 네컷 촬영 가능 (브라우저에서 이미지 다운로드 가능)
<img width="2880" height="1622" alt="image" src="https://github.com/user-attachments/assets/f3c65a15-b635-489b-8741-38a634505fc0" />

<img width="2880" height="1600" alt="image" src="https://github.com/user-attachments/assets/f64d73c5-14aa-403a-9362-ec1dbf936418" />

<img width="2880" height="1612" alt="image" src="https://github.com/user-attachments/assets/9f144fbb-40a1-4aea-a6d1-832c2125382e" />

<img width="2880" height="1634" alt="image" src="https://github.com/user-attachments/assets/c7711cfe-0a82-494b-b0d0-b693c2e70ad5" />


- 모임 결과도 개인 결과와 동일하게 링크 저장 가능(사진은 DB에 저장 안함)

- 상단의 모임 랭킹 탭에서 랭킹 목록 조회 가능
<img width="2866" height="1462" alt="image" src="https://github.com/user-attachments/assets/c3c42f43-a1cc-4810-b450-c1cd37c99dec" />


