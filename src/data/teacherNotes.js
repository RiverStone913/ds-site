// 소단원별·차시별 교사 안내. 열쇠는 course.js 의 소단원 차례 번호(n).
// before: 수업 전에 선생님이 할 일 / periods[].flow: [시간, 내용, 운영 메모] / periods[].stuck: 학생이 자주 막히는 곳
// 수행평가·정기시험 문항, 채점 기준, 학생 정보는 넣지 않는다(주소를 아는 사람은 누구나 볼 수 있는 쪽이다).
// 실습 환경: 컴퓨터실 PC(다시 켜면 초기화), 학생 구글 계정(클래스룸, 코랩, 스프레드시트).
// 차시 순서를 바꾸면 열쇠(번호)도 함께 옮긴다.

const POST = (code) => `구글 클래스룸에 "${code}" 게시물(메모 PDF와 파일을 올릴 과제)을 만들어 둔다.`;
const SAVE = ['5분', '정리와 저장', '정리 빈칸을 풀고, 메모를 "기록을 모아 PDF로 저장"으로 클래스룸에 내게 한다. 구글 계정 로그아웃을 확인한다.'];

export const teacherNotes = {
};

export const noteDays = Object.keys(teacherNotes).map(Number);
