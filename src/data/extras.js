// 차시 끝 "더 해 보기"의 내용(데이터 과학). 학생이 차시마다 스스로 고른다 [사용자 2026-12-17].
// - 기본 다지기: 구문 카드(설명 + 예시 코드 + 바로 풀어 보는 작은 연습). 코드 문제 옆 "구문 도움말" 단추도 이 차시의 카드를 연다.
// - 심화 도전: 수업 내용을 넓히는 과제 하나. 학생이 사이트에 글·코드로 내면 기록 서버의 "심화제출" 시트에 쌓인다.
// 내용은 Claude 초안(2026-12-23, 선생님 검토 전). 카드의 연습은 채점 문항 수(questions.json)에 들어가지 않는다.
//
// SYNTAX[id] = { title, body(HTML 조금), code, q, answer(여러 답은 |), explain }
// PAGE_SYNTAX[쪽] = [카드 id…]   CHALLENGE[쪽] = { title, task(HTML), starter?(코드), check(교사용 볼 점) }

// 심화 도전 입력 칸 위의 안내(과목마다 실행 환경이 달라서 여기에 둔다)
export const CH_NOTE = '코랩에서 실행해 본 코드와 결과를 붙여 넣어도 돼요.';

export const SYNTAX = {
  'read-csv': {
    title: 'CSV 불러오기: pd.read_csv, head, shape',
    body: '<code>pd.read_csv(주소)</code>로 표를 불러와 데이터프레임(df)에 담아요. <code>df.head()</code>는 앞 5줄, <code>df.shape</code>는 (행 수, 열 수)예요. 한글이 깨지면 <code>encoding="cp949"</code>를 넣어요.',
    code: "import pandas as pd\ndf = pd.read_csv('https://riverstone913.github.io/ds-site/data/store.csv')\nprint(df.shape)   # (180, 8)\ndf.head()",
    q: 'df.shape 가 (180, 8)이면 행(줄)은 몇 개인가요?', answer: '180',
    explain: '앞이 행 수, 뒤가 열(속성) 수예요.',
  },
  'col-select': {
    title: '열 꺼내기: df["열"]과 df[["열", "열"]]',
    body: '열 하나는 <code>df["판매량"]</code>(시리즈), 여러 열은 이름 목록을 한 번 더 감싼 <code>df[["상품", "판매량"]]</code>(표)로 꺼내요. 이름은 띄어쓰기까지 똑같이 써요.',
    code: "s = df['판매량']             # 열 하나\nt = df[['상품', '판매량']]   # 열 두 개\nprint(df.columns)            # 열 이름 목록",
    q: '열 두 개를 표로 꺼낼 때 대괄호는 몇 겹으로 쓰나요? 수로 적어요.', answer: '2|두|두 겹',
    explain: '바깥 대괄호는 꺼내기, 안쪽 대괄호는 이름 목록(리스트)이에요.',
  },
  'filter': {
    title: '조건으로 줄 고르기: df[조건]',
    body: '<code>df[df["기온"] &gt;= 28]</code>처럼 조건이 참인 줄만 골라요. 조건 두 개는 <code>&amp;</code>(그리고), <code>|</code>(또는)로 잇고 조건마다 괄호를 씌워요.',
    code: "hot = df[df['기온'] >= 28]\nice = df[(df['상품'] == '아이스크림') & (df['기온'] >= 28)]\nprint(len(hot), len(ice))",
    q: '조건 두 개를 "그리고"로 이을 때 쓰는 기호는? (and 가 아니에요)', answer: '&',
    explain: '판다스에서는 and 대신 &, or 대신 | 를 쓰고 조건마다 괄호를 씌워요.',
  },
  'describe': {
    title: '통계 요약: mean, median, mode, std, describe',
    body: '<code>s.mean()</code> 평균, <code>s.median()</code> 중앙값, <code>s.mode()</code> 최빈값, <code>s.std(ddof=0)</code> 표준 편차(교과서 정의), <code>df.describe()</code>는 한꺼번에 보여 줘요.',
    code: "s = pd.Series([1, 2, 3, 10])\nprint(s.mean(), s.median())   # 4.0 2.5",
    q: 'pd.Series([1, 2, 3, 10]).median() 의 값은?', answer: '2.5',
    explain: '가운데 두 값 2와 3의 평균이에요. 평균(4.0)은 10 때문에 커졌어요.',
  },
  'groupby': {
    title: '무리별로 계산하기: groupby',
    body: '<code>df.groupby("상품")["판매량"].mean()</code>은 상품마다 판매량 평균을 구해요. <code>sum()</code>, <code>count()</code>도 같은 방법이에요. 두 속성으로 묶은 결과는 <code>unstack()</code>으로 표 모양이 돼요.',
    code: "t = pd.DataFrame({'반': ['1', '1', '2'], '점수': [80, 90, 70]})\nprint(t.groupby('반')['점수'].mean())",
    q: '위 코드에서 1반의 평균 점수는?', answer: '85|85.0',
    explain: '1반은 80과 90이라 평균 85예요.',
  },
  'isnull': {
    title: '결측치: isnull, dropna, fillna',
    body: '<code>df.isnull().sum()</code>은 열마다 빈칸 수를 세요. <code>df.dropna()</code>는 빈칸이 있는 줄을 지우고, <code>s.fillna(값)</code>은 빈칸을 채워요. 결과를 다시 담아야 바뀌어요.',
    code: "s = pd.Series([1, None, 3])\nprint(s.isnull().sum())   # 1\ns = s.fillna(s.median())\nprint(s.tolist())          # [1.0, 2.0, 3.0]",
    q: 'pd.Series([1, None, 3, None]).isnull().sum() 의 값은?', answer: '2',
    explain: 'None 두 칸이 빈칸(NaN)으로 세어져요.',
  },
  'quantile-iqr': {
    title: '사분 범위로 이상치 찾기: quantile',
    body: '<code>q1 = s.quantile(0.25)</code>, <code>q3 = s.quantile(0.75)</code>, 사분 범위 <code>iqr = q3 - q1</code>. <code>q3 + 1.5 × iqr</code>보다 크거나 <code>q1 − 1.5 × iqr</code>보다 작으면 이상치 후보예요.',
    code: "q1, q3 = df['판매량'].quantile([0.25, 0.75])\niqr = q3 - q1\nprint(df[df['판매량'] > q3 + 1.5 * iqr])",
    q: 'q1 = 10, q3 = 20일 때 위쪽 경계(q3 + 1.5 × 사분 범위)는?', answer: '35',
    explain: '사분 범위 10 × 1.5 = 15, 20 + 15 = 35예요.',
  },
  'minmax': {
    title: '최소-최대 정규화',
    body: '<code>(x − 최솟값) ÷ (최댓값 − 최솟값)</code>으로 값을 0~1로 맞춰요. 판다스로는 <code>(s - s.min()) / (s.max() - s.min())</code>예요.',
    code: "s = pd.Series([10, 20, 30])\nprint(((s - s.min()) / (s.max() - s.min())).tolist())   # [0.0, 0.5, 1.0]",
    q: '값 10, 20, 30을 최소-최대 정규화하면 20은 얼마가 되나요?', answer: '0.5',
    explain: '(20 − 10) ÷ (30 − 10) = 0.5예요.',
  },
  'merge': {
    title: '두 표 통합: pd.merge',
    body: '<code>pd.merge(a, b, on="학번")</code>은 공통 속성으로 두 표를 이어요. <code>how="inner"</code>(기본)는 양쪽에 다 있는 줄만, <code>how="left"</code>는 왼쪽 표의 줄을 모두 남겨요.',
    code: "a = pd.DataFrame({'학번': [1, 2, 3], '이름': ['가', '나', '다']})\nb = pd.DataFrame({'학번': [1, 3], '동아리': ['코딩', '밴드']})\nprint(pd.merge(a, b, on='학번'))               # 2줄\nprint(pd.merge(a, b, on='학번', how='left'))   # 3줄",
    q: '양쪽 표에 모두 있는 줄만 남기는 how 값은?', answer: 'inner',
    explain: 'inner 는 교집합, left 는 왼쪽 표 기준이에요.',
  },
  'plot-basic': {
    title: '그래프 네 가지: hist, scatter, plot, boxplot',
    body: '분포는 <code>plt.hist</code>, 두 수치의 관계는 <code>plt.scatter</code>, 시간에 따른 변화는 <code>plt.plot</code>, 퍼짐과 이상치는 <code>plt.boxplot</code>이나 <code>df.boxplot()</code>. 칸 끝에 <code>plt.show()</code>를 한 번 써요.',
    code: "import matplotlib.pyplot as plt\nplt.scatter(df['기온'], df['판매량'])\nplt.xlabel('기온'); plt.ylabel('판매량')\nplt.show()",
    q: '두 수치형 속성 사이의 관계를 볼 때 알맞은 그래프는? (산점도, 히스토그램, 원그래프 가운데)', answer: '산점도',
    explain: '점 하나가 한 줄(관측)이고, 점들의 흐름으로 관계를 봐요.',
  },
  'value-counts': {
    title: '범주 세기: value_counts',
    body: '<code>s.value_counts()</code>는 범주마다 몇 개인지 세요. <code>normalize=True</code>를 넣으면 비율이 나와요. <code>.plot(kind="bar")</code>로 바로 막대그래프를 그려요.',
    code: "s = pd.Series(['A', 'B', 'A', 'A'])\nprint(s.value_counts())          # A 3, B 1\nprint(s.value_counts(normalize=True))",
    q: "pd.Series(['A', 'B', 'A', 'A']).value_counts(normalize=True) 에서 A의 값은?", answer: '0.75',
    explain: '4개 가운데 3개라 0.75예요.',
  },
  'new-col': {
    title: '새 속성 만들기: df["새 열"] = 계산',
    body: '기존 열로 계산한 값을 새 열 이름에 넣으면 속성이 하나 생겨요. 예: <code>df["가족 수"] = df["sibsp"] + df["parch"] + 1</code>.',
    code: "t = pd.DataFrame({'sibsp': [1, 0], 'parch': [2, 0]})\nt['가족 수'] = t['sibsp'] + t['parch'] + 1\nprint(t)",
    q: 'sibsp가 1, parch가 2인 승객의 가족 수(본인 포함)는?', answer: '4',
    explain: '1 + 2 + 1(본인) = 4예요.',
  },
  'corr': {
    title: '상관 계수: corr',
    body: '<code>df[["기온", "판매량"]].corr()</code>는 피어슨 상관 계수 표를 줘요. −1~1이며 부호는 방향, 크기는 세기예요. 직선 관계만 재므로 산점도와 함께 봐요.',
    code: "t = pd.DataFrame({'x': [1, 2, 3, 4], 'y': [2, 4, 6, 8]})\nprint(t.corr())",
    q: '위 코드에서 x와 y의 상관 계수는?', answer: '1|1.0',
    explain: 'y가 x의 두 배로 정확히 직선 위에 있어 1이에요. 자기 자신과의 상관(대각선)도 늘 1이에요.',
  },
  'ols': {
    title: '통계적 회귀: statsmodels OLS',
    body: '<code>X = sm.add_constant(df[["기온"]])</code>로 절편 칸을 붙이고, <code>sm.OLS(y, X).fit()</code>으로 학습해요. <code>summary()</code>에서 R-squared, coef, P&gt;|t|를 읽어요. 식으로 쓰는 <code>ols("y ~ x", data=df)</code>도 같은 일을 해요.',
    code: "import statsmodels.api as sm\nX = sm.add_constant(bike[['기온']])\nresult = sm.OLS(bike['대여량'], X).fit()\nprint(result.rsquared, result.params)",
    q: 'OLS에 절편(const)을 넣어 주는 함수 이름은? (sm. 다음)', answer: 'add_constant',
    explain: '절편 칸이 없으면 직선이 원점을 지나도록 억지로 맞춰져요.',
  },
  'sklearn-fit': {
    title: '사이킷런 모델: fit과 predict',
    body: '<code>model = LinearRegression()</code> → <code>model.fit(X, y)</code>로 학습 → <code>model.predict(새 X)</code>로 예측해요. X는 표(대괄호 두 겹), y는 열 하나예요. 계수는 <code>model.coef_</code>, 절편은 <code>model.intercept_</code>.',
    code: "from sklearn.linear_model import LinearRegression\nm = LinearRegression().fit(ads[['광고비']], ads['매출액'])\nprint(m.coef_, m.intercept_)\nprint(m.predict(pd.DataFrame({'광고비': [12]})))",
    q: '학습한 모델로 새 값을 예측하는 메서드 이름은?', answer: 'predict',
    explain: 'fit은 학습, predict는 예측이에요.',
  },
  'split': {
    title: '훈련·테스트 나누기: train_test_split',
    body: '<code>train_test_split(X, y, test_size=0.3, random_state=2027)</code>은 30%를 테스트용으로 떼어 내요. random_state를 같게 하면 누가 해도 같게 나뉘어요. 시간 순서가 있는 데이터는 섞지 말고 연도로 나눠요.',
    code: "from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=2027)\nprint(len(X_train), len(X_test))",
    q: '100줄을 test_size=0.3으로 나누면 훈련 데이터는 몇 줄인가요?', answer: '70',
    explain: '30줄이 테스트, 70줄이 훈련이에요.',
  },
  'metrics': {
    title: '오차 재기: MAE, MSE, R²',
    body: '<code>mean_absolute_error(실제, 예측)</code>, <code>mean_squared_error(실제, 예측)</code>는 작을수록, <code>r2_score(실제, 예측)</code>는 1에 가까울수록 좋아요. 반드시 테스트 데이터로 재요.',
    code: "from sklearn.metrics import mean_squared_error\nprint(mean_squared_error([3, 5, 8], [2, 6, 6]))   # (1 + 1 + 4) / 3 = 2.0",
    q: '실제 3, 5, 8 / 예측 2, 6, 6 일 때 MSE는?', answer: '2|2.0',
    explain: '오차 1, −1, 2를 제곱하면 1, 1, 4, 평균 2예요.',
  },
  'kmeans': {
    title: 'k-평균 군집: KMeans',
    body: '<code>km = KMeans(n_clusters=4, n_init=10, random_state=1234).fit(X)</code>. 군집 번호는 <code>km.labels_</code>, 중심은 <code>km.cluster_centers_</code>, 관성은 <code>km.inertia_</code>예요. 군집 번호는 실행마다 바뀔 수 있어 평균으로 해석해요.',
    code: "from sklearn.cluster import KMeans\nkm = KMeans(n_clusters=4, n_init=10, random_state=1234).fit(X)\nscore['군집'] = km.labels_\nprint(score.groupby('군집').mean(numeric_only=True))",
    q: '각 데이터의 군집 번호가 담긴 속성 이름은? (km. 다음)', answer: 'labels_',
    explain: '끝에 밑줄(_)이 붙은 속성은 학습한 뒤에 생기는 결과예요.',
  },
  'silhouette': {
    title: '실루엣 계수: silhouette_score',
    body: '<code>silhouette_score(X, km.labels_)</code>는 모든 데이터의 실루엣 계수 평균이에요. −1~1이며 1에 가까울수록 잘 묶였어요. k를 바꿔 가며 가장 큰 값을 찾아요.',
    code: "from sklearn.metrics import silhouette_score\nfor k in range(2, 7):\n    km = KMeans(n_clusters=k, n_init=10, random_state=1234).fit(X)\n    print(k, round(silhouette_score(X, km.labels_), 3))",
    q: '실루엣 계수가 가질 수 있는 가장 큰 값은?', answer: '1',
    explain: '자기 군집과의 거리 a가 0에 가깝고 다른 군집과의 거리 b가 클수록 1에 가까워져요.',
  },
  'scaler': {
    title: '표준화: StandardScaler',
    body: '<code>StandardScaler().fit_transform(X)</code>는 열마다 (값 − 평균) ÷ 표준 편차로 바꿔 평균 0, 표준 편차 1로 맞춰요. 단위와 크기가 다른 속성으로 거리를 잴 때 써요.',
    code: "from sklearn.preprocessing import StandardScaler\nXs = StandardScaler().fit_transform(X_raw)\nprint(Xs.mean(axis=0).round(3))   # 모두 0",
    q: '표준화한 뒤 각 열의 평균은?', answer: '0',
    explain: '평균을 빼서 가운데를 0으로 옮겼기 때문이에요.',
  },
  'apriori': {
    title: '연관 분석: TransactionEncoder, apriori, association_rules',
    body: '거래 목록 → <code>TransactionEncoder</code>로 원-핫 표 → <code>apriori(df, min_support=0.1, use_colnames=True)</code>로 빈발 항목 집합 → <code>association_rules(freq, metric="confidence", min_threshold=0.5)</code>로 규칙.',
    code: "from mlxtend.frequent_patterns import apriori, association_rules\nfreq = apriori(df, min_support=0.1, use_colnames=True)\nrules = association_rules(freq, metric='lift', min_threshold=1)\nrules.sort_values('lift', ascending=False).head()",
    q: 'apriori에서 최소 지지도를 정하는 인자 이름은?', answer: 'min_support',
    explain: 'min_support보다 지지도가 작은 묶음은 빈발 항목 집합에서 빠져요.',
  },
  'shift-melt': {
    title: '모양 바꾸기: shift와 melt',
    body: '<code>s.shift(1)</code>은 값을 한 칸 아래로 밀어 "지난해 값" 속성을 만들어요(첫 칸은 빈칸). <code>df.melt(id_vars="항목", var_name="연도", value_name="값")</code>은 가로로 펼친 표를 세로로 바꿔요.',
    code: "s = pd.Series([100, 103, 105], index=[2023, 2024, 2025])\nprint(s.shift(1))   # NaN, 100, 103",
    q: 'pd.Series([100, 103, 105]).shift(1) 의 두 번째 값은?', answer: '100|100.0',
    explain: '한 칸씩 밀려 두 번째 자리에 첫 번째 값(100)이 와요.',
  },
};

export const PAGE_SYNTAX = {
  d02p1: ['read-csv', 'col-select', 'filter'],
  d05p2: ['read-csv', 'col-select'],
  d06p1: ['merge', 'groupby'],
  d09p2: ['describe', 'filter'],
  d10p1: ['isnull', 'groupby'],
  d10p2: ['quantile-iqr', 'minmax', 'plot-basic'],
  d10p3: ['isnull', 'quantile-iqr', 'minmax'],
  d11p1: ['plot-basic', 'describe'],
  d11p2: ['value-counts', 'groupby'],
  d12p1: ['value-counts', 'plot-basic'],
  d12p2: ['new-col', 'groupby'],
  d12p3: ['groupby', 'plot-basic'],
  d13p3: ['corr', 'sklearn-fit', 'metrics'],
  d14p1: ['corr', 'ols'],
  d14p2: ['ols', 'split', 'metrics'],
  d16p1: ['kmeans', 'silhouette'],
  d16p2: ['kmeans', 'groupby'],
  d16p3: ['kmeans', 'silhouette'],
  d18p1: ['apriori'],
  d18p2: ['apriori', 'filter'],
  d20p2: ['split', 'metrics', 'plot-basic'],
  d21p2: ['shift-melt', 'plot-basic'],
  d21p3: ['shift-melt', 'sklearn-fit', 'metrics'],
  d22p1: ['groupby', 'filter'],
  d22p2: ['scaler', 'kmeans', 'silhouette'],
  d23p2: ['read-csv', 'split', 'kmeans'],
};

const STORE = "store = pd.read_csv('https://riverstone913.github.io/ds-site/data/store.csv')";

export const CHALLENGE = {
  d02p1: {
    title: '매점 데이터에 내 질문 세 개',
    task: 'store.csv로 내가 궁금한 질문 세 개를 정하고, 각각을 판다스 코드 한두 줄로 답해요. 예: "비 온 날만 고르면 몇 줄일까?", "판매량이 가장 많은 줄은?" 질문, 코드, 답을 함께 적어요.',
    starter: "import pandas as pd\n" + STORE,
    check: '질문이 데이터의 열로 답할 수 있는가, 조건 고르기·열 꺼내기를 바르게 썼는가',
  },
  d03p1: {
    title: '뉴스 속 데이터 과학 찾기',
    task: '최근 뉴스에서 데이터로 결정을 내리거나 문제를 푼 사례 하나를 찾아, <b>어떤 데이터</b>로 <b>무엇을 알아냈고</b> <b>어떤 결정</b>을 했는지 세 줄로 정리해요. 기사 주소도 적어요.',
    check: '데이터·분석·결정의 세 요소가 드러나는가, 출처가 있는가',
  },
  d04p1: {
    title: '우리 반 자리 배치를 데이터로 정한다면',
    task: '자리 배치를 데이터 기반으로 정한다고 할 때, 기준 두 가지와 필요한 데이터, 모으는 방법, 걱정되는 점(개인 정보, 공정성)을 적어요.',
    check: '기준과 데이터가 맞물리는가, 데이터가 결정을 대신하지 못하는 부분을 인식했는가',
  },
  d05p1: {
    title: '한 가지 대상을 세 형태로',
    task: '좋아하는 장소 하나를 <b>정형 데이터</b>(행과 열이 있는 표)와 <b>비정형 데이터</b>(글이나 사진 설명)로 각각 나타내 보세요. 그리고 표로 옮길 때 <b>사라지는 정보</b>는 무엇인지, 그 정보를 표에 담으려면 어떤 속성(열)을 더해야 할지 적어요.',
    check: '두 형태의 차이를 이해하고 같은 대상을 바꿔 나타냈는가, 표로 옮길 때 잃는 정보를 찾았는가',
  },
  d05p2: {
    title: '속성 하나 더 만들기',
    task: 'store.csv에 "매출액 = 가격 × 판매량" 속성을 새로 만들어요. 매출액이 가장 큰 줄과 판매량이 가장 큰 줄을 각각 찾아, 같은 줄(같은 날, 같은 상품)인지 견주고 까닭을 적어요.',
    starter: "import pandas as pd\n" + STORE + "\nstore['매출액'] = store['가격'] * store['판매량']",
    check: '새 속성을 만들고 최댓값인 줄을 찾았는가, 판매량과 매출액이 다른 까닭(가격)을 해석했는가',
  },
  d06p1: {
    title: '학교 데이터베이스 설계하기',
    task: '학교 도서관을 데이터베이스로 만든다면 필요한 데이터셋(표) 세 개와 각 표의 속성, 표끼리 잇는 공통 속성(키)을 적어요. 이름 대신 키를 쓰는 까닭도 써요.',
    check: '표 사이의 키가 올바른가, 중복 없이 나누었는가',
  },
  d07p1: {
    title: '데이터 기반 서비스 하나 해부하기',
    task: '내가 자주 쓰는 앱 하나가 나에 대해 모을 것 같은 데이터를 다섯 가지 적고, 그 데이터로 앱이 할 수 있는 일과 내가 지킬 수 있는 설정(개인 정보 설정 등)을 찾아 적어요.',
    check: '수집 데이터와 활용을 구체적으로 연결했는가, 이용자로서 할 수 있는 일을 찾았는가',
  },
  d08p1: {
    title: '10년 뒤 내 직업의 데이터',
    task: '희망 직업에서 10년 뒤 쓰일 데이터와 분석 방법을 상상해 한 문단으로 써요. 지금 고등학생으로서 준비할 수 있는 것 두 가지도 적어요.',
    check: '직업 맥락에 맞는 데이터·분석을 구체적으로 떠올렸는가',
  },
  d09p1: {
    title: '편향 없는 설문 설계',
    task: '"우리 학교 학생들의 하루 수면 시간"을 조사하는 설문을 설계해요. 누구에게(표본), 어떻게(방법), 몇 명에게 물을지와, 생길 수 있는 편향 두 가지와 줄이는 방법을 적어요.',
    check: '표본의 대표성, 질문 문구의 편향을 고려했는가',
  },
  d09p2: {
    title: '상품별로 대푯값 견주기',
    task: 'store.csv에서 상품마다 판매량의 평균과 중앙값을 구해 표로 만들고, 둘의 차이가 가장 큰 상품을 찾아 그 까닭을 데이터로 설명해요.',
    starter: "import pandas as pd\n" + STORE + "\nstore.groupby('상품')['판매량'].agg(['mean', 'median'])",
    check: '평균과 중앙값의 차이를 이상치와 연결해 설명했는가',
  },
  d10p1: {
    title: '결측치 채우기 방법 하나 더',
    task: '판매량 결측치를 "같은 요일, 같은 상품의 평균"으로 채우는 코드를 짜고, 수업의 중앙값 방법과 결과를 견줘요.',
    starter: "import pandas as pd\n" + STORE,
    check: 'groupby와 조건으로 알맞은 값을 구했는가, 방법에 따른 차이를 해석했는가',
  },
  d10p2: {
    title: '표준화와 정규화 견주기',
    task: 'contest.csv의 네 심사 점수를 최소-최대 정규화와 표준화((값 − 평균) ÷ 표준 편차) 두 방법으로 바꿔 각각 합계 1위를 구해요. 1위가 같은지, 다르면 왜인지 적어요.',
    starter: "import pandas as pd\nc = pd.read_csv('https://riverstone913.github.io/ds-site/data/contest.csv')",
    check: '두 변환을 바르게 계산했는가, 결과 차이를 해석했는가',
  },
  d10p3: {
    title: '전처리 기록서',
    task: '내 데이터의 전처리 과정을 "처리 전 행 수 → 처리한 것과 까닭 → 처리 후 행 수" 꼴의 기록서로 정리해요. 다른 사람이 내 기록만 보고 똑같이 할 수 있게 써요.',
    check: '재현할 수 있을 만큼 구체적인가, 처리마다 까닭이 있는가',
  },
  d11p1: {
    title: '그래프 바꿔 그리기',
    task: '<b>로그</b>는 아주 큰 수의 차이를 줄여 보여 주는 계산이에요. 상용로그로 보면 10, 100, 1000이 1, 2, 3이 되고, 코드에서는 <code>np.log(값)</code>(자연로그, 원리는 같음)를 써요. diamonds에서 캐럿과 가격의 산점도를 그린 뒤, 가격에 로그를 씌워 다시 그려요. 두 그래프에서 관계가 어떻게 다르게 보이는지 적어요.',
    starter: "import seaborn as sns, numpy as np, matplotlib.pyplot as plt\nd = sns.load_dataset('diamonds')",
    check: '로그 변환이 관계를 직선에 가깝게 만든다는 점을 관찰했는가',
  },
  d11p2: {
    title: '오해를 부르는 그래프 고치기',
    task: '세로축을 0이 아닌 곳에서 시작한 막대그래프를 일부러 그려 차이를 부풀려 보고, 같은 데이터를 바르게 그린 그래프와 나란히 놓아 무엇이 달라 보이는지 적어요.',
    check: '축 조작의 효과를 이해하고 바른 그래프를 그렸는가',
  },
  d12p1: {
    title: '다른 속성 탐색하기',
    task: 'titanic에서 수업에서 다루지 않은 속성(embarked, deck 등) 하나를 골라 결측치와 분포를 살피고, 알맞은 그래프로 그려 한 문장으로 해석해요.',
    starter: "import seaborn as sns\nt = sns.load_dataset('titanic')",
    check: '속성의 종류에 맞는 그래프를 골랐는가, 결측치를 확인했는가',
  },
  d12p2: {
    title: '혼자 탄 승객은 왜 덜 살았을까?',
    task: '혼자 탄 승객(가족 수 1)과 아닌 승객을 객실 등급별로 나눠 생존 비율을 견줘요. "혼자라서 덜 살았다"는 주장이 등급을 함께 보면 어떻게 달라지는지 적어요.',
    starter: "import seaborn as sns\nt = sns.load_dataset('titanic')\nt['가족 수'] = t['sibsp'] + t['parch'] + 1",
    check: '제3의 변수(등급)를 통제해 관계를 다시 해석했는가',
  },
  d12p3: {
    title: '같은 질문, 세 가지 답',
    task: '"diamonds에서 품질(cut)이 좋을수록 비쌀까?"를 평균 가격, 중앙 가격, 같은 캐럿대(예: 0.9~1.1)만 골라 본 가격의 세 방법으로 답하고, 어느 방법이 질문에 가장 알맞은지 근거를 들어 써요.',
    starter: "import seaborn as sns\nd = sns.load_dataset('diamonds')",
    check: '방법에 따라 결론이 달라지는 것을 보이고, 알맞은 방법을 논리적으로 골랐는가',
  },
  d13p1: {
    title: '분석 도구 견주기 체험',
    task: '코답(codap.concord.org)과 코랩에서 같은 데이터(store.csv)로 기온-판매량 산점도를 각각 그려 보고, 걸린 시간과 편한 점, 아쉬운 점을 표로 견줘요.',
    check: '두 도구의 특징을 실제 경험으로 견주었는가',
  },
  d13p2: {
    title: '숨은 변수 찾기',
    task: '상관관계는 높지만 인과 관계로 보기 어려운 예를 두 가지 만들고, 각각의 숨은 변수와 그 변수를 확인할 수 있는 데이터를 적어요.',
    check: '숨은 변수가 두 변수 모두에 영향을 주는 구조를 설명했는가',
  },
  d13p3: {
    title: '이상치 하나가 회귀 직선에 주는 영향',
    task: 'ads.csv의 마지막 주 매출액을 14에서 40으로 바꿔 회귀 직선과 MAE, MSE, R²를 다시 구해요. 어느 지표가 가장 크게 변했는지와 까닭을 적어요.',
    starter: "import pandas as pd, numpy as np\nads = pd.read_csv('https://riverstone913.github.io/ds-site/data/ads.csv')\nads.loc[9, '매출액'] = 40",
    check: 'MSE가 큰 오차에 민감하다는 점을 수치로 확인했는가',
  },
  d14p1: {
    title: '습도로만 회귀하면?',
    task: 'bike.csv에서 독립 변수를 습도 하나로 바꿔 OLS를 하고, 기온 모델(R² 0.750)과 R², 회귀 계수, 유의 확률을 견줘 해석해요.',
    starter: "import pandas as pd, statsmodels.api as sm\nbike = pd.read_csv('https://riverstone913.github.io/ds-site/data/bike.csv')",
    check: 'R²가 낮아도 계수가 유의할 수 있음을 해석했는가',
  },
  d14p2: {
    title: '원-핫 인코딩으로 모델 B 고치기',
    task: '날씨를 <code>pd.get_dummies(bike["날씨"], prefix="날씨")</code>로 0/1 열로 바꿔 모델 B에 넣고, 테스트 MSE가 수업의 결과(약 5666.6)보다 나아지는지 확인해요.',
    starter: "import pandas as pd\nbike = pd.read_csv('https://riverstone913.github.io/ds-site/data/bike.csv')\nd = pd.get_dummies(bike['날씨'], prefix='날씨', dtype=int)",
    check: '범주형 변수를 알맞게 바꾸고 같은 기준(random_state)으로 견주었는가',
  },
  d15p1: {
    title: '맨해튼 거리',
    task: '두 점 사이를 가로, 세로로만 움직여 재는 "맨해튼 거리"(|x₁ − x₂| + |y₁ − y₂|)로 수업의 가·나·다 학생 거리를 다시 구하고, 유클리드 거리와 어느 쌍이 가장 가까운지가 같은지 견줘요.',
    check: '두 거리 정의를 바르게 계산하고 차이를 이해했는가',
  },
  d15p2: {
    title: '손으로 k-평균 한 바퀴',
    task: '점 (1,1), (2,1), (8,8), (9,8), (1,2)와 처음 중심 (1,1), (9,8)로 k-평균을 한 바퀴(배정 → 중심 옮기기) 손으로 돌리고 새 중심을 적어요.',
    check: '가까운 중심에 배정하고 평균으로 중심을 옮기는 과정을 바르게 했는가',
  },
  d16p1: {
    title: '정규화가 필요한 군집',
    task: 'store.csv에서 날짜별 "기온"과 "하루 판매량 합계"로 표를 만들고, 정규화하기 전과 후에 각각 k = 3으로 묶어 결과가 어떻게 달라지는지 적어요.',
    starter: "import pandas as pd\n" + STORE + "\nday = store.groupby('날짜').agg(기온=('기온', 'mean'), 판매량=('판매량', 'sum')).dropna()",
    check: '단위 차이가 군집에 주는 영향을 확인했는가',
  },
  d16p2: {
    title: '새 학생은 어느 군집?',
    task: '국어 88, 수학 60, 영어 85, 과학 58인 새 학생을 <code>km.predict</code>로 어느 군집에 넣는지 확인하고, 그 군집의 평균과 견줘 맞는 배정인지 판단해요.',
    starter: "new = pd.DataFrame([[88, 60, 85, 58]], columns=['국어', '수학', '영어', '과학'])",
    check: 'predict 결과를 군집 평균으로 해석했는가',
  },
  d16p3: {
    title: '펭귄 데이터로 다시 해 보기',
    task: 'seaborn의 penguins 데이터로 같은 실험을 해요. 이 데이터는 펭귄 한 마리가 한 줄이고, 수치 속성은 부리 길이(bill_length_mm), 부리 깊이(bill_depth_mm), 날개 길이(flipper_length_mm), 몸무게(body_mass_g)예요. 결측치를 지우고, 네 수치 속성을 <b>최소-최대 정규화</b>(Ⅱ-01-2 2차시, 13차시)한 뒤 k = 3으로 묶어 실제 종(species)과 교차표로 견줘요.',
    starter: "import seaborn as sns\np = sns.load_dataset('penguins').dropna()",
    check: '결측치 처리와 정규화를 했는가, 결과를 실제 종과 견주어 해석했는가',
  },
  d17p1: {
    title: '향상도가 1보다 작은 규칙 만들기',
    task: '거래 10건을 직접 지어내, 신뢰도는 0.6 이상인데 향상도는 1보다 작은 규칙이 생기게 만들어 보세요. 거래 목록과 계산 과정을 적어요.',
    check: '결과 상품이 원래 인기가 많으면 향상도가 낮아진다는 원리를 이해했는가',
  },
  d17p2: {
    title: '아프리오리 손으로 한 단계',
    task: '수업의 6건 장바구니(빵, 우유, 잼, 시리얼)에서 최소 지지도 0.5로 하나짜리 묶음을 거른 뒤, 남은 상품으로 두 개짜리 묶음을 만들어 다시 거르는 과정을 표로 보여요.',
    check: '아프리오리 원리로 후보를 줄이는 과정을 바르게 했는가',
  },
  d18p1: {
    title: '최소 신뢰도 바꿔 보기',
    task: '최소 지지도 0.1은 그대로 두고 최소 신뢰도를 0.3, 0.5, 0.7로 바꿔 규칙 수가 어떻게 달라지는지 표로 만들고, 매점에 알맞은 값을 골라 까닭을 적어요.',
    check: '기준값과 규칙 수의 관계를 해석하고 목적에 맞게 골랐는가',
  },
  d18p2: {
    title: '세 개짜리 묶음 규칙',
    task: '조건이 상품 두 개인 규칙(예: 우유, 컵라면 → 삼각김밥)만 골라내 지지도와 함께 표로 만들고, 실제 매점에서 쓸 만한지 판단해요.',
    starter: "two = rules[rules['antecedents'].apply(len) == 2]",
    check: '규칙을 걸러 내고 지지도(근거의 양)까지 고려해 판단했는가',
  },
  d19p1: {
    title: '지속 가능 발전 목표 하나에 데이터 연결하기',
    task: '17개 목표 가운데 수업에서 다루지 않은 목표 하나를 골라, 공공데이터포털에서 관련 데이터셋 두 개를 찾아 이름, 주소, 그 데이터로 할 수 있는 분석을 적어요.',
    check: '목표와 데이터, 분석 방법이 이어지는가',
  },
  d20p1: {
    title: '주제 다듬기 세 단계',
    task: '"우리 동네 교통"처럼 넓은 주제를 세 단계로 좁혀, 마지막에는 "무엇(종속 변수)을 무엇(독립 변수)으로 알아본다" 꼴의 문제 정의로 만들어요.',
    check: '측정 가능한 문제로 구체화했는가',
  },
  d20p2: {
    title: '날짜에서 속성 만들기',
    task: 'power.csv의 일시에서 요일(<code>.dt.dayofweek</code>)과 주말 여부 속성을 만들어 랜덤 포레스트에 넣고, R²가 수업의 결과(0.899)보다 나아지는지 확인해요.',
    starter: "import pandas as pd\npower = pd.read_csv('https://riverstone913.github.io/ds-site/data/power.csv')\npower['일시'] = pd.to_datetime(power['일시'])\npower['주말'] = (power['일시'].dt.dayofweek >= 5).astype(int)",
    check: '날짜에서 의미 있는 속성을 만들고 같은 조건으로 견주었는가',
  },
  d21p1: {
    title: '기준 연도 바꾸기',
    task: 'cpi_real.csv의 총지수를 2020년 = 100 기준으로 다시 계산해요(각 해 ÷ 2020년 값 × 100). 2025년 값이 얼마가 되는지와, 기준 연도를 바꿔도 변하지 않는 것(상승률)을 확인해요.',
    check: '지수의 기준 연도 변환과 상승률 불변을 이해했는가',
  },
  d21p2: {
    title: '품목별 상승률 순위',
    task: '2015~2025년 동안 품목별 지수가 몇 % 올랐는지 계산해 순위를 매기고, 가장 많이 오른 품목과 적게 오른 품목의 까닭을 뉴스에서 찾아 적어요.',
    check: '세로 모양 데이터로 계산하고 실제 사건과 연결했는가',
  },
  d21p3: {
    title: '모델 C 만들기',
    task: '"지난해 지수"와 "지지난해 지수"를 함께 넣은 모델 C를 만들어 시험 기간 MAE를 모델 A, B와 견줘요. 데이터가 10개뿐일 때 속성을 늘리는 것의 위험도 적어요.',
    starter: "t['지지난해지수'] = t['총지수'].shift(2)",
    check: 'shift(2)로 속성을 만들고 같은 기간으로 견주었는가, 과적합 위험을 인식했는가',
  },
  d22p1: {
    title: '시군구 수준으로 내려가 보기',
    task: '실제 데이터에서 시도 하나를 골라 시군구별 질소산화물 배출량 상위 5곳과 각각의 가장 큰 배출원대분류를 찾아요.',
    starter: "sido = real[real['시도'] == '경기도']",
    check: '두 단계 groupby와 정렬로 답을 찾았는가',
  },
  d22p2: {
    title: '크기의 함정 피하기',
    task: '실제 데이터에서 시도마다 물질별 배출량을 그 시도의 다섯 물질 합으로 나눈 "비율 표"를 만들어 다시 군집 분석하고, 합계로 묶었을 때와 결과가 어떻게 다른지 적어요.',
    starter: "ratio = real.div(real.sum(axis=1), axis=0)",
    check: '비율로 바꿔 배출 모양으로 묶었는가, 두 결과를 견주어 해석했는가',
  },
};

// ───────────────────────────────────────────────────────────────
// [사용자 2026-12-28 검토] "기본 개념을 익힐 수 있도록 기본 다지기를 모든 차시에 추가했으면 함. 심화 도전이 너무 어렵지 않도록
// 힌트나 예시를 표시할 수 있도록." → ① 코드가 없는 차시에도 개념 카드(kind: '개념')를 붙인다(수행평가 차시 17·26·36차시는 빼고).
// ② 심화 도전마다 CH_HELP[쪽] = { hints: [단계별 힌트 1~3개], example: 예시(HTML) } — 학생이 눌러야 보인다.
Object.assign(SYNTAX, {
  'c-orient': {
    kind: '개념', title: '이 웹 교과서로 배우는 법',
    body: '한 학기 <b>48차시</b> 동안 Ⅰ단원(데이터 과학과 데이터) → Ⅱ단원(데이터 준비와 분석) → Ⅲ단원(회귀·군집·연관 분석 모델) → Ⅳ단원(데이터 과학 프로젝트) 순서로 배워요. 차시 쪽 위에서 학번으로 접속하면 문제 푼 기록이 선생님께 가고, 차시 끝 <b>더 해 보기</b>에서 기본 다지기와 심화 도전을 골라요. 실습은 코랩(구글 계정)에서 해요.',
    q: '이 과목은 한 학기에 모두 몇 차시인가요? 수로 적어요.', answer: '48|48차시',
    explain: '한 주에 3차시씩 16주, 모두 48차시예요.',
  },
  'c-ds-def': {
    kind: '개념', title: '데이터 과학이란: 데이터 → 정보 → 지식 → 지혜',
    body: '<b>데이터 과학</b>은 많은 데이터에서 의미 있는 정보와 지식을 뽑아 숨어 있던 새로운 가치를 찾는 학문이에요. 날것의 <b>데이터</b>(36.5, 38.2…)를 정리하면 <b>정보</b>(오늘 열이 났다), 정보에서 규칙을 찾으면 <b>지식</b>(이 증상이면 독감일 가능성이 크다), 지식을 바탕으로 올바르게 판단하면 <b>지혜</b>(학교를 쉬고 병원에 간다)가 돼요.',
    q: '데이터 → 정보 → ( ) → 지혜. 빈칸에 들어갈 말은?', answer: '지식',
    explain: '정보에서 찾은 규칙과 원리가 지식이에요.',
  },
  'c-ds-skill': {
    kind: '개념', title: '데이터 과학에 필요한 네 가지 능력',
    body: '데이터 과학에는 <b>통계학·기계학습</b>(분석 방법), <b>데이터 시각화</b>(보여 주기), <b>프로그래밍</b>(도구 다루기), 그리고 분석하려는 분야를 잘 아는 <b>도메인 지식</b>이 함께 필요해요. 병원 데이터라면 의학 지식이, 매점 데이터라면 매점 운영에 대한 지식이 도메인 지식이에요.',
    q: '분석하려는 분야(의료, 농업 등)에 대한 지식을 무엇이라고 하나요?', answer: '도메인 지식|도메인지식|도메인',
    explain: '숫자만 보고는 알 수 없는 맥락을 알려 줘서, 결과를 바르게 해석하게 도와요.',
  },
  'c-ddm': {
    kind: '개념', title: '데이터 기반 의사 결정의 네 단계',
    body: '객관적인 데이터를 분석한 결과를 근거로 합리적인 방법을 고르는 것을 <b>데이터 기반 의사 결정</b>이라고 해요. 순서는 <b>문제 이해 → 데이터 수집 및 가공 → 데이터 분석 → 의사 결정</b>이에요. 데이터로 결정하면 시행착오를 줄일 수 있지만, 데이터의 양이 충분한지, 데이터가 담지 못한 것은 없는지 함께 살펴야 해요.',
    q: '문제 이해 → 데이터 수집 및 가공 → ( ) → 의사 결정. 빈칸에 들어갈 단계는?', answer: '데이터 분석|분석',
    explain: '모아서 다듬은 데이터를 분석해야 결정의 근거가 생겨요.',
  },
  'c-data-form': {
    kind: '개념', title: '정형 데이터와 비정형 데이터',
    body: '형식과 구조가 미리 정해져 있어 행과 열로 담기는 데이터를 <b>정형 데이터</b>(스프레드시트, CSV 파일), 정해진 구조가 없는 데이터를 <b>비정형 데이터</b>(SNS 글, 이미지, 소리, 동영상)라고 해요. 정형 데이터에서 한 줄은 대상 하나, 한 칸(열)은 그 대상의 <b>속성</b>이에요.',
    q: '친구가 SNS에 올린 사진과 글은 정형 데이터와 비정형 데이터 가운데 어느 것인가요?', answer: '비정형|비정형 데이터|비정형데이터',
    explain: '행과 열로 바로 담을 수 없어서 비정형 데이터예요.',
  },
  'c-society': {
    kind: '개념', title: '데이터 기반 사회의 변화와 필터 버블',
    body: '컴퓨팅 시스템과 처리 도구가 발전해 큰 데이터를 빠르게 처리할 수 있게 되었어요. 데이터 기반 사회에서는 데이터로 위험을 <b>예측·예방</b>하고, 개인에게 <b>맞춤형</b> 서비스를 주고, 공공 서비스를 개선해요. 하지만 추천 알고리즘 때문에 내 취향에 맞는 정보만 보게 되는 <b>필터 버블</b>처럼, 비판적으로 받아들여야 할 문제도 있어요.',
    q: '추천 때문에 내 취향에 맞는 정보만 계속 보게 되는 현상을 무엇이라고 하나요?', answer: '필터 버블|필터버블',
    explain: '거품(버블) 안에 갇힌 것처럼 다른 생각을 만나기 어려워져요.',
  },
  'c-career': {
    kind: '개념', title: '데이터 과학자가 하는 일',
    body: '데이터 과학은 농업·상업·의료 등 여러 직업의 <b>의사 결정</b>을 돕고 있어요. 데이터 과학자는 데이터를 모으고 다듬고 분석해 새로운 통찰을 찾고, 그 결과를 사람들이 이해하고 움직이도록 이야기처럼 전하는 <b>스토리텔링</b> 능력도 필요해요.',
    q: '분석 결과를 이야기처럼 풀어 사람들에게 전하는 능력을 무엇이라고 하나요?', answer: '스토리텔링|데이터 스토리텔링',
    explain: '좋은 분석도 잘 전해지지 않으면 결정으로 이어지기 어려워요.',
  },
  'c-collect': {
    kind: '개념', title: '데이터를 모으는 방법',
    body: '데이터는 <b>온라인 설문</b>, <b>센서</b>(온도·위치 등), 웹 사이트의 내용을 프로그램으로 자동으로 모으는 <b>웹 크롤링</b>, 그리고 공공데이터포털 같은 <b>공공·민간 데이터 포털</b>에서 모아요. 크롤링을 할 때는 그 사이트가 허락하는지와 저작권을 확인해요.',
    q: '웹 사이트의 내용을 프로그램으로 자동으로 모으는 방법을 무엇이라고 하나요?', answer: '웹 크롤링|크롤링|웹크롤링',
    explain: '사람이 하나씩 복사하는 대신 프로그램이 페이지를 돌며 모아요.',
  },
  'c-bias': {
    kind: '개념', title: '데이터 편향과 대표성',
    body: '데이터가 한쪽으로 치우쳐 모이는 것을 <b>편향</b>이라고 해요. 예를 들어 학교 전체의 수면 시간을 알고 싶은데 3학년에게만 물으면 결과가 치우쳐요. 조사 대상이 전체를 고르게 <b>대표</b>하도록, 학년·반·성별 등을 고르게 섞어 모아야 해요.',
    q: '데이터가 한쪽으로 치우쳐 모이는 것을 무엇이라고 하나요?', answer: '편향|데이터 편향|바이어스',
    explain: '편향된 데이터로 분석하면 결론도 치우쳐요.',
  },
  'c-model': {
    kind: '개념', title: '데이터 모델의 세 가지: 회귀, 군집, 연관',
    body: '데이터를 학습해 결과를 예측하거나 문제를 풀게 만든 것을 <b>데이터 모델</b>이라고 해요. 수로 된 값을 예측하는 <b>회귀 분석</b>, 비슷한 것끼리 묶는 <b>군집 분석</b>, "A이면 B"라는 규칙을 찾는 <b>연관 분석</b>이 있어요. 도구는 파이썬·R 같은 <b>프로그래밍 언어 기반</b>과 오렌지3·코답 같은 <b>플랫폼 기반</b>이 있어요.',
    q: '고객을 구매 습관이 비슷한 무리로 나누려면 회귀·군집·연관 분석 가운데 무엇을 쓰나요?', answer: '군집|군집 분석|군집분석',
    explain: '정답 없이 비슷한 것끼리 묶는 것이 군집 분석이에요.',
  },
  'c-var-corr': {
    kind: '개념', title: '독립 변수와 종속 변수, 상관 계수',
    body: '회귀 분석에서 영향을 주는 변수를 <b>독립 변수</b>, 예측하려는 변수를 <b>종속 변수</b>라고 해요(광고비 → 판매량이면 광고비가 독립, 판매량이 종속). 두 변수가 함께 움직이는 정도는 <b>상관 계수 r</b>로 나타내요. r은 −1부터 1까지이고, 1에 가까우면 함께 늘고, −1에 가까우면 하나가 늘 때 다른 하나가 줄어요. 상관이 커도 <b>인과</b>라고 단정할 수는 없어요.',
    q: '"기온으로 아이스크림 판매량을 예측한다"에서 종속 변수는 무엇인가요?', answer: '판매량|아이스크림 판매량',
    explain: '예측하려는 값(결과)이 종속 변수예요. 기온은 독립 변수예요.',
  },
  'c-distance': {
    kind: '개념', title: '군집 분석의 거리: 유클리드 거리와 정규화',
    body: '정답 없이 데이터의 구조를 찾는 학습을 <b>비지도 학습</b>이라고 해요. 군집 분석은 두 점을 잇는 곧은 선의 길이인 <b>유클리드 거리</b>로 얼마나 비슷한지 재요. 점 (x₁, y₁)과 (x₂, y₂)의 거리는 √((x₁ − x₂)² + (y₁ − y₂)²)이에요. 키(cm)와 몸무게(kg)처럼 속성의 단위가 다르면 먼저 <b>정규화</b>해서 범위를 맞춰요.',
    q: '두 점 (1, 2)와 (4, 6) 사이의 유클리드 거리는? 수로 적어요.', answer: '5',
    explain: '가로 차이 3, 세로 차이 4이므로 √(9 + 16) = √25 = 5예요.',
  },
  'c-k-choose': {
    kind: '개념', title: '계층적 군집, k-평균 군집, 알맞은 k',
    body: '가까운 군집을 하나씩 합쳐 나무 모양 그림(덴드로그램)으로 나타내는 방법은 <b>계층적 군집 분석</b>, 군집 수 k를 먼저 정하고 중심을 옮겨 가며 묶는 방법은 <b>k-평균 군집 분석</b>이에요. 알맞은 k는 관성이 꺾이는 곳을 찾는 <b>엘보 방법</b>이나, 1에 가까울수록 잘 나뉜 것을 뜻하는 <b>실루엣 계수</b>로 정해요.',
    q: '실루엣 계수는 어떤 값에 가까울수록 군집이 잘 나뉜 것인가요? 수로 적어요.', answer: '1',
    explain: '실루엣 계수는 −1부터 1까지이고, 1에 가까울수록 같은 군집끼리는 가깝고 다른 군집과는 멀어요.',
  },
  'c-assoc': {
    kind: '개념', title: '지지도, 신뢰도, 향상도',
    body: '규칙 "A → B"에서 <b>지지도</b> = A와 B를 함께 산 거래 수 ÷ 전체 거래 수, <b>신뢰도</b> = A와 B를 함께 산 거래 수 ÷ A를 산 거래 수, <b>향상도</b> = 신뢰도 ÷ (B를 산 거래 수 ÷ 전체 거래 수)예요. 향상도가 1보다 크면 A를 살 때 B를 함께 사는 경향이 있다고 봐요.',
    q: '거래 10건 가운데 A를 산 거래가 4건, A와 B를 함께 산 거래가 2건이에요. 규칙 A → B의 신뢰도는? 소수로 적어요.', answer: '0.5|0.50|1/2|50%',
    explain: 'A를 산 4건 가운데 B도 산 것이 2건이므로 2 ÷ 4 = 0.5예요.',
  },
  'c-apriori': {
    kind: '개념', title: '빈발 항목 집합과 아프리오리 알고리즘',
    body: '최소 지지도 이상으로 자주 나타나는 상품 묶음을 <b>빈발 항목 집합</b>이라고 해요. <b>아프리오리 알고리즘</b>은 "드문 묶음을 포함한 더 큰 묶음도 드물다"는 원리로, 드문 묶음이 들어간 큰 묶음은 아예 세지 않아 계산을 줄여요. 향상도가 1보다 <b>작으면</b> 오히려 함께 덜 사는 경향이에요.',
    q: '{빵}이 최소 지지도를 넘지 못했어요. 아프리오리 알고리즘은 {빵, 우유}의 지지도를 세나요? (센다 / 세지 않는다)', answer: '세지 않는다|안 센다|세지않는다|아니요|아니오',
    explain: '{빵}이 드물면 빵이 들어간 더 큰 묶음도 드물 수밖에 없어서 세지 않아요.',
  },
  'c-sdg': {
    kind: '개념', title: '지속 가능 발전 목표(SDGs)와 데이터 과학',
    body: '유엔은 빈곤 없애기, 기후 변화 대응 등 <b>17가지</b> 지속 가능 발전 목표를 정했어요. 데이터 과학은 이 목표에 쓰여요. 예를 들어 태양광 발전에서는 기상 정보와 발전량 데이터를 <b>머신러닝</b>으로 학습해 내일의 발전량을 예측하고, 전력 수요에 맞춰 계획을 세워요.',
    q: '유엔의 지속 가능 발전 목표는 모두 몇 가지인가요? 수로 적어요.', answer: '17|17가지|17개',
    explain: '2015년에 정한 17가지 목표예요.',
  },
  'c-project': {
    kind: '개념', title: '데이터 과학 프로젝트의 다섯 단계',
    body: '데이터 과학 프로젝트는 <b>문제 정의 → 데이터 수집 → 탐색적 데이터 분석과 전처리 → 데이터 분석 → 일반화와 공유</b> 순서로 진행해요. 첫 단계에서 "무엇(종속 변수)을 무엇(독립 변수)으로 알아본다"처럼 데이터로 답할 수 있는 질문을 정하는 것이 가장 중요해요.',
    q: '문제 정의 → 데이터 수집 → 탐색·전처리 → 데이터 분석 → ( )와 공유. 빈칸에 들어갈 말은?', answer: '일반화',
    explain: '분석 결과를 다른 상황에도 쓸 수 있는지 따지고(일반화), 다른 사람과 나눠요(공유).',
  },
  'c-price': {
    kind: '개념', title: '명목 GDP, 물가, 기준 연도',
    body: '명목 GDP가 늘어난 몫에는 실제로 더 많이 만든 몫과 <b>물가가 오른 몫</b>이 섞여 있어요. 그래서 물가의 움직임을 나타내는 <b>소비자물가지수</b>를 함께 봐요. 소비자물가지수는 어느 해를 100으로 보는 <b>기준 연도</b>를 정해 계산하므로, 자료를 내려받을 때 기준 연도부터 확인해요.',
    q: '소비자물가지수에서 기준 연도의 지수는 얼마인가요? 수로 적어요.', answer: '100',
    explain: '기준 연도를 100으로 두고, 다른 해의 물가가 그보다 몇 % 높거나 낮은지 나타내요.',
  },
  'c-mini': {
    kind: '개념', title: '미니 프로젝트 주제 정하기',
    body: '좋은 주제는 <b>데이터로 답할 수 있는 질문</b>이에요. "우리 동네 교통"처럼 넓은 주제를 "요일과 날씨(독립 변수)로 자전거 대여량(종속 변수)을 알아본다"처럼 좁혀요. 그 질문에 필요한 <b>열(속성)</b>이 실제 데이터에 있는지, 데이터를 어디서 구할 수 있는지 먼저 확인해요.',
    q: '"요일로 자전거 대여량을 알아본다"에서 독립 변수는 무엇인가요?', answer: '요일',
    explain: '영향을 주는 쪽(요일)이 독립 변수, 알아보려는 값(대여량)이 종속 변수예요.',
  },
  'c-share': {
    kind: '개념', title: '일반화와 공유, 그리고 책임',
    body: '분석이 끝나면 결과를 다른 시기·지역·대상에도 적용할 수 있는지 따져 보는 <b>일반화</b>를 하고, 그래프와 함께 결과를 <b>공유</b>해요. 공유할 때는 데이터의 <b>출처</b>를 밝히고, 개인을 알아볼 수 있는 정보는 지우며, 분석의 한계(데이터의 양, 기간 등)도 함께 적어요.',
    q: '분석 결과를 다른 시기나 지역에도 적용할 수 있는지 따져 보는 단계를 무엇이라고 하나요?', answer: '일반화',
    explain: '데이터를 모은 상황과 다른 곳에서도 맞는지 확인해야 결론을 넓게 쓸 수 있어요.',
  },
  'c-review': {
    kind: '개념', title: '한 학기 한눈에: 지도 학습과 비지도 학습',
    body: '정답(레이블)이 있는 데이터로 값을 예측하는 <b>회귀</b>는 <b>지도 학습</b>, 정답 없이 데이터의 구조를 찾는 <b>군집 분석·연관 분석</b>은 <b>비지도 학습</b>이에요. 어떤 분석이든 문제 정의 → 수집 → 전처리 → 분석 → 해석과 공유의 흐름은 같아요.',
    q: '정답(레이블) 없이 데이터의 구조를 찾는 학습을 무엇이라고 하나요?', answer: '비지도 학습|비지도학습|비지도',
    explain: '군집 분석과 연관 분석이 비지도 학습이에요.',
  },
});

Object.assign(PAGE_SYNTAX, {
  d01p1: ['c-orient'],
  d03p1: ['c-ds-def', 'c-ds-skill'],
  d04p1: ['c-ddm'],
  d05p1: ['c-data-form'],
  d07p1: ['c-society'],
  d08p1: ['c-career'],
  d09p1: ['c-collect', 'c-bias'],
  d13p1: ['c-model'],
  d13p2: ['c-var-corr'],
  d15p1: ['c-distance'],
  d15p2: ['c-k-choose'],
  d17p1: ['c-assoc'],
  d17p2: ['c-apriori'],
  d19p1: ['c-sdg'],
  d20p1: ['c-project'],
  d21p1: ['c-price'],
  d23p1: ['c-mini'],
  d23p3: ['c-share'],
  d24p1: ['c-review'],
});

// 심화 도전의 힌트와 예시. 힌트는 "힌트 보기"를 누를 때마다 하나씩 열리고, 예시는 "예시 보기"를 펼쳐야 보인다.
// 예시는 답을 통째로 주지 않고 쓰는 꼴(형식)이나 첫 줄만 보여 준다.
export const CH_HELP = {
  d02p1: {
    hints: ['먼저 <code>store.columns</code>로 어떤 열이 있는지 보고, 열 이름으로 답할 수 있는 질문을 골라요.', '조건으로 고르기는 <code>store[store["열"] == 값]</code>, 개수는 <code>len(…)</code>, 가장 큰 값의 줄은 <code>store[store["판매량"] == store["판매량"].max()]</code>처럼 최댓값과 같은 줄을 골라요.', '질문 하나마다 "질문 → 코드 → 실행 결과 → 한 줄 답" 순서로 적어요.'],
    example: '<p>질문 1: 기온이 30도 이상인 날은 몇 줄일까?<br>코드: <code>len(store[store["기온"] &gt;= 30])</code><br>답: ○○줄. 더운 날의 기록은 전체의 약 ○%예요.</p>',
  },
  d03p1: {
    hints: ['뉴스 검색창에 "빅데이터 분석", "데이터로 예측" 같은 말을 넣어 찾아봐요.', '기사에서 ① 무슨 데이터를 썼는지 ② 분석해서 무엇을 알았는지 ③ 그래서 무엇을 바꾸었는지 세 곳에 밑줄을 그어요.'],
    example: '<p>① 데이터: 버스 카드 승하차 기록<br>② 알아낸 것: 밤 11시 이후 특정 구간의 이용이 많다<br>③ 결정: 그 구간에 심야 버스 노선을 새로 만들었다<br>출처: (기사 주소)</p>',
  },
  d04p1: {
    hints: ['자리 배치로 이루고 싶은 목표부터 정해요. 예: 칠판이 잘 보이게, 모둠 활동이 잘되게.', '목표마다 그것을 잴 수 있는 데이터를 하나씩 붙여요. 예: 시력, 키, 희망 짝.', '데이터를 모을 때 친구가 불편해할 정보는 무엇인지, 데이터만으로 정하면 놓치는 것은 무엇인지 적어요.'],
    example: '<p>기준 1: 칠판이 잘 보이게 → 데이터: 시력, 키 → 모으는 법: 보건실 기록 대신 본인이 고른 "앞자리 희망"으로 받기<br>걱정되는 점: 시력은 민감한 정보라 공개하면 안 된다. 친구 관계처럼 데이터에 없는 것도 있다.</p>',
  },
  d05p1: {
    hints: ['정형: 장소의 속성(이름, 지역, 방문 횟수, 좋아하는 정도 등)을 열로 정하고, 한 줄짜리 표를 만들어요.', '비정형: 그 장소를 설명하는 두세 문장이나, 찍은 사진을 말로 설명해요. 같은 장소인데 형태만 다르면 돼요.', '비정형 설명에는 있는데 표에는 없는 것(분위기, 소리, 냄새, 기억 등)을 찾아요. 그것을 표에 넣으려면 어떤 열이 필요할지(예: "분위기 점수") 생각해요.'],
    example: '<p>정형: | 이름 | 지역 | 방문 횟수 | → | 동탄 호수공원 | 화성 | 5 |<br>비정형: 저녁이면 음악 분수가 켜지고, 물가를 따라 걸으면 바람이 시원하다…<br>사라지는 정보: 분수 음악의 분위기, 바람의 느낌 → 더할 열: "저녁 분수 운영(예/아니요)", "산책로 길이(km)"</p>',
  },
  d05p2: {
    hints: ['시작 코드의 마지막 줄이 매출액 열을 만들어요. <code>store.head()</code>로 새 열이 생겼는지 확인해요.', '최댓값인 줄은 <code>store[store["매출액"] == store["매출액"].max()]</code>로 골라요. 판매량도 같은 방법으로 골라요.', '두 줄의 날짜·상품·가격을 견줘요. 다르다면 가격 차이 때문인지 확인해요(비싼 상품은 적게 팔려도 매출액이 커요).'],
    example: '<p>매출액이 가장 큰 줄: ○월 ○일 ○○(가격 ○원, 판매량 ○개)<br>판매량이 가장 큰 줄: ○월 ○일 ○○(판매량 ○개)<br>같은 줄인가: 아니요. 까닭: ○○은 가격이 ○원으로 비싸서, 판매량이 적어도 매출액은 더 커요.</p>',
  },
  d06p1: {
    hints: ['도서관에 있는 것을 떠올려요: 책, 학생(이용자), 빌린 기록.', '표마다 그 대상을 하나로 구별하는 속성(키)을 정해요. 예: 책 번호, 학번.', '빌린 기록 표에 책 번호와 학번을 넣으면 세 표가 이어져요. 이름 대신 키를 쓰는 까닭(같은 이름, 바뀌는 이름)을 적어요.'],
    example: '<p>책 표: 책번호(키), 제목, 저자 / 학생 표: 학번(키), 반 / 대출 표: 대출번호, 책번호, 학번, 빌린 날<br>키를 쓰는 까닭: 같은 이름의 학생이나 같은 제목의 책이 있을 수 있어서 하나로 구별되는 값이 필요해요.</p>',
  },
  d07p1: {
    hints: ['앱의 설정 메뉴에서 "개인 정보", "권한"을 열어 어떤 권한(위치, 연락처, 사진)을 쓰는지 봐요.', '내가 앱에서 하는 행동(검색, 시청, 좋아요)도 데이터가 된다는 것을 떠올려요.', '데이터마다 "앱이 할 수 있는 일"을 짝지어 쓰고, 내가 끌 수 있는 설정을 찾아 적어요.'],
    example: '<p>앱: 동영상 앱 / 데이터 1: 본 영상과 시청 시간 → 할 수 있는 일: 비슷한 영상 추천 → 내 설정: 시청 기록 일시 중지<br>데이터 2: 위치 → 할 수 있는 일: 지역 광고 → 내 설정: 위치 권한 끄기</p>',
  },
  d08p1: {
    hints: ['희망 직업이 지금 하는 일 가운데 "판단"이 필요한 일을 하나 골라요.', '그 판단에 10년 뒤 어떤 데이터(센서, 기록, 영상 등)와 어떤 분석(예측, 묶기, 추천)이 쓰일지 상상해요.', '지금 할 수 있는 준비는 과목, 자격, 경험 가운데에서 구체적으로 두 가지 적어요.'],
    example: '<p>희망 직업: 수의사. 10년 뒤에는 반려동물의 목걸이 센서가 심박과 활동량을 모으고, 병원은 이 데이터로 병을 미리 예측할 것이다…<br>준비 1: 생명과학과 데이터 과학을 함께 배운다. 준비 2: …</p>',
  },
  d09p1: {
    hints: ['알고 싶은 것은 "우리 학교 학생 전체"예요. 그 전체를 고르게 대표하도록 학년·반을 섞어 뽑는 방법을 생각해요.', '설문 시간과 장소가 결과를 치우치게 할 수 있어요. 예: 아침 일찍 온 학생만 물으면?', '편향마다 줄이는 방법을 짝지어 적어요(예: 반마다 같은 수를 무작위로 뽑기).'],
    example: '<p>누구에게: 학년마다 4개 반, 반마다 번호로 5명씩 무작위로 뽑아 60명<br>방법: 구글 설문, 지난 일주일 평균 수면 시간을 30분 단위로 고르게 함<br>편향 1: 설문에 관심 있는 학생만 답함 → 줄이는 법: 뽑힌 학생에게 직접 부탁</p>',
  },
  d09p2: {
    hints: ['<code>store.groupby("상품")["판매량"].agg(["mean", "median"])</code>로 한 번에 표를 만들 수 있어요.', '<code>표["차이"] = 표["mean"] - 표["median"]</code>을 만들고, 표를 출력해 차이가 가장 큰(음수라면 가장 작은) 상품을 찾아요.', '그 상품만 골라(<code>store[store["상품"] == "○○"]</code>) <code>describe()</code>나 최댓값을 보면, 특히 크거나 작은 날이 평균을 끌어당긴 것을 볼 수 있어요.'],
    example: '<p>차이가 가장 큰 상품: ○○(평균 ○, 중앙값 ○). 판매량이 ○개로 특히 많은 날이 몇 번 있어 평균만 커졌어요. 이런 상품은 중앙값이 보통의 하루를 더 잘 나타내요.</p>',
  },
  d10p1: {
    hints: ['store.csv에는 요일 열이 이미 있어요. <code>store[["날짜", "요일", "상품", "판매량"]].head()</code>로 먼저 확인해요.', '<code>store.groupby(["요일", "상품"])["판매량"].transform("mean")</code>은 각 줄 옆에 그 요일·상품의 평균을 붙여 줘요.', '<code>store["판매량"].fillna(앞의 결과)</code>로 채우고, 중앙값으로 채운 결과와 평균·합계를 견줘요.'],
    example: '<p>요일·상품 평균으로 채운 뒤 아이스크림 판매량 평균: ○, 중앙값으로 채운 뒤: ○.<br>요일마다 판매가 다른 상품은 요일 평균으로 채우는 편이 더 자연스러워요.</p>',
  },
  d10p2: {
    hints: ['정규화: <code>(c[열] - c[열].min()) / (c[열].max() - c[열].min())</code>를 네 열에 해요.', '표준화: <code>(c[열] - c[열].mean()) / c[열].std(ddof=0)</code>를 네 열에 해요.', '두 방법으로 각각 네 열을 더한 합계 열을 만들고, <code>c[c["합계"] == c["합계"].max()]</code>로 1위 팀을 찾아요. 다르면 특히 튀는 점수가 있는지 봐요.'],
    example: '<p>정규화 합계 1위: ○○, 표준화 합계 1위: ○○.<br>(다를 때) 심사위원 ○의 점수가 한 사람만 특히 높아, 표준화에서는 그 점수의 영향이 더 커졌어요.</p>',
  },
  d10p3: {
    hints: ['처음에 <code>df.shape</code>와 <code>df.isnull().sum()</code>을 적어 두어요.', '처리한 것마다 "무엇을 → 어떻게 → 왜" 한 줄로 쓰고, 처리할 때마다 행 수를 다시 적어요.', '마지막에 다른 사람이 따라 할 수 있도록 쓴 코드 줄도 함께 붙여요.'],
    example: '<p>처리 전: 365행 6열, 결측치 기온 4개<br>1. 기온 결측치 4개 → 앞뒤 날의 평균으로 채움(하루 사이 기온은 크게 안 바뀌어서) → 365행<br>2. 판매량 −1인 줄 2개 → 지움(입력 실수) → 363행<br>처리 후: 363행</p>',
  },
  d11p1: {
    hints: ['시작 코드로 산점도를 먼저 그려요. 점이 오른쪽 위로 휘어 올라가는지 봐요.', '<code>import numpy as np</code> 뒤 <code>plt.scatter(d["carat"], np.log(d["price"]))</code>처럼 세로축에 로그를 씌워 다시 그려요.', '두 그래프에서 점들이 곧은 띠에 가까워졌는지, 비싼 다이아몬드 쪽의 퍼짐이 어떻게 보이는지 견줘요.'],
    example: '<p>원래 그래프에서는 캐럿이 커질수록 가격이 급하게 올라 곡선처럼 보이고 위쪽이 넓게 퍼져요. 로그를 씌우니 ○○…</p>',
  },
  d11p2: {
    hints: ['두 값의 차이가 작은 데이터(예: 92와 95)로 막대그래프를 그려요.', '<code>plt.ylim(90, 96)</code>처럼 세로축을 0이 아닌 곳에서 시작하면 차이가 커 보여요.', '<code>plt.ylim(0, 100)</code>으로 다시 그려 나란히 놓고, 보는 사람이 받는 느낌이 어떻게 다른지 적어요.'],
    example: '<p>세로축 90부터: 반 B가 반 A의 거의 2배처럼 보여요.<br>세로축 0부터: 92와 95로 거의 비슷해 보여요. 그래프를 볼 때는 축이 어디서 시작하는지 먼저 확인해야 해요.</p>',
  },
  d12p1: {
    hints: ['<code>t["embarked"].isnull().sum()</code>으로 결측치 수부터 봐요.', '범주형이면 <code>value_counts().plot(kind="bar")</code>로 막대그래프, 수치형이면 히스토그램이 알맞아요.', '그래프에서 가장 많은 값과 그 비율로 한 문장을 써요.'],
    example: '<p>embarked(탄 항구)는 결측치 2개, S가 약 ○%로 가장 많아요. 승객 대부분이 사우샘프턴에서 탔어요.</p>',
  },
  d12p2: {
    hints: ['시작 코드가 만든 <code>t["가족 수"]</code>는 나를 포함한 수라서, 혼자 탄 승객은 1이에요. <code>t["혼자"] = t["가족 수"] == 1</code>로 열을 만들어요.', '<code>t.groupby(["pclass", "혼자"])["survived"].mean()</code>으로 등급별 생존 비율을 봐요.', '전체로 볼 때와 등급별로 나눠 볼 때 차이가 줄어드는지, 혼자 탄 승객이 어느 등급에 많은지 확인해요.'],
    example: '<p>전체: 혼자 ○%, 가족과 ○%. 등급별로 보면 3등급에서는 차이가 ○%p로 줄어들어요. 혼자 탄 승객이 3등급에 많았던 것도 생존율이 낮은 까닭이에요.</p>',
  },
  d12p3: {
    hints: ['방법 1·2: <code>d.groupby("cut")["price"].agg(["mean", "median"])</code>.', '방법 3: <code>m = d[(d["carat"] &gt;= 0.9) &amp; (d["carat"] &lt;= 1.1)]</code>로 고른 뒤 같은 groupby를 해요.', '캐럿(크기)이 가격에 큰 영향을 준다는 것을 떠올리며, 어느 방법이 "품질만의 효과"를 보여 주는지 생각해요.'],
    example: '<p>평균으로는 Ideal이 오히려 싸 보이지만, 0.9~1.1캐럿만 골라 보면 품질이 좋을수록 비싸요. 크기를 같게 맞춘 방법 3이 질문에 가장 알맞아요. 까닭: …</p>',
  },
  d13p1: {
    hints: ['코답에서는 store.csv를 끌어다 놓고, 그래프 칸에 기온과 판매량 열을 각각 가로축·세로축으로 끌어와요.', '코랩에서는 <code>plt.scatter(store["기온"], store["판매량"])</code>로 그려요.', '걸린 시간, 처음 배우기 쉬운 정도, 고치거나 다시 쓰기 쉬운 정도를 표의 기준으로 삼아요.'],
    example: '<table><tr><th></th><th>코답</th><th>코랩</th></tr><tr><td>걸린 시간</td><td>○분</td><td>○분</td></tr><tr><td>편한 점</td><td>끌어 놓기만 하면 됨</td><td>코드를 다시 쓸 수 있음</td></tr><tr><td>아쉬운 점</td><td>…</td><td>…</td></tr></table>',
  },
  d13p2: {
    hints: ['두 값이 모두 어떤 "제3의 값" 때문에 함께 늘어나는 경우를 떠올려요. 예: 계절, 인구, 나이.', '숨은 변수를 정한 뒤, 그 변수를 같게 맞춰도 관계가 남는지 확인할 데이터를 적어요.'],
    example: '<p>예 1: 아이스크림 판매량과 물놀이 사고 수는 함께 늘어난다. 숨은 변수: 기온. 확인할 데이터: 날짜별 기온, 판매량, 사고 수 → 기온이 같은 날끼리 견주기.</p>',
  },
  d13p3: {
    hints: ['시작 코드의 마지막 줄(<code>ads.loc[9, "매출액"] = 40</code>)이 마지막 주의 값을 40으로 바꿔요.', '수업과 같은 코드로 직선을 다시 맞추고 MAE, MSE, R²를 구해 표로 나란히 적어요.', 'MSE는 오차를 제곱하므로 큰 오차 하나에 특히 크게 반응한다는 점을 떠올려요.'],
    example: '<table><tr><th></th><th>바꾸기 전</th><th>바꾼 뒤</th></tr><tr><td>MAE</td><td>○</td><td>○</td></tr><tr><td>MSE</td><td>○</td><td>○</td></tr><tr><td>R²</td><td>○</td><td>○</td></tr></table><p>가장 크게 변한 지표: ○○. 까닭: …</p>',
  },
  d14p1: {
    hints: ['수업의 OLS 코드에서 독립 변수 열 이름만 "습도"로 바꿔요.', '결과표에서 R-squared, 습도의 coef(회귀 계수), P&gt;|t|(유의 확률)를 찾아 적어요.', '계수의 부호(+/−)로 습도가 높을 때 대여량이 늘어나는지 줄어드는지 해석하고, R²를 기온 모델(0.750)과 견줘요.'],
    example: '<p>습도 모델: R² = ○, 계수 = ○(습도가 1 오르면 대여량이 약 ○대 줄어요), 유의 확률 = ○.<br>기온 모델보다 R²가 ○○ 대여량을 설명하는 힘이 ○○.</p>',
  },
  d14p2: {
    hints: ['시작 코드가 날씨를 0/1 열로 바꾼 표 <code>d</code>를 만들어요. 수업의 X에 <code>X = pd.concat([X, d], axis=1)</code>로 붙여요(<code>pd.concat</code>은 표를 옆으로 이어 붙이는 함수예요).', '훈련·테스트 나누기와 모델 학습 코드는 수업과 똑같이 두어 견주기를 공정하게 해요(random_state 그대로).', '테스트 MSE를 수업의 결과(약 5666.6)와 견주고, 나아졌다면 날씨 정보가 어떤 역할을 했는지 적어요.'],
    example: '<p>원-핫 인코딩 뒤 테스트 MSE: ○(수업 5666.6). 날씨를 1, 2, 3 같은 수로 두면 "크기"가 있는 것처럼 다뤄지지만, 0/1 열로 바꾸면 …</p>',
  },
  d15p1: {
    hints: ['수업에 나온 가·나·다 학생의 두 점수를 다시 적어요.', '맨해튼 거리는 가로 차이의 절댓값 + 세로 차이의 절댓값이에요. 세 쌍(가-나, 가-다, 나-다)을 모두 구해요.', '유클리드 거리로 구한 세 쌍의 거리와 나란히 놓고, 가장 가까운 쌍이 같은지 견줘요.'],
    example: '<p>가-나: 맨해튼 |○ − ○| + |○ − ○| = ○, 유클리드 ○<br>가장 가까운 쌍: 맨해튼 ○○, 유클리드 ○○ → (같다 / 다르다)</p>',
  },
  d15p2: {
    hints: ['다섯 점마다 두 중심 (1, 1)과 (9, 8)까지의 거리를 재서 더 가까운 쪽에 배정해요.', '같은 군집에 배정된 점들의 x 좌표 평균, y 좌표 평균이 새 중심이에요.', '분수로 나오면 소수 둘째 자리까지 적어요.'],
    example: '<p>(1, 1) → 군집 1(거리 0), (2, 1) → 군집 ○ …<br>새 중심 1 = (x 평균, y 평균) = (○, ○)</p>',
  },
  d16p1: {
    hints: ['시작 코드가 날짜별 표 <code>day</code>(기온 평균, 판매량 합계)를 만들어요. <code>day.head()</code>로 먼저 확인해요.', '정규화 전: 수업처럼 <code>km = KMeans(n_clusters=3, n_init=10, random_state=1234)</code>, <code>km.fit(day)</code> 뒤 <code>km.labels_</code>. 정규화 후: <code>MinMaxScaler().fit_transform(day)</code>(Ⅱ-01-2 2차시, 13차시)로 바꾼 값을 넣고 다시 묶어요.', '두 결과에서 군집별 기온·합계 평균을 보고, 어느 속성이 묶는 데 더 큰 영향을 주었는지 적어요.'],
    example: '<p>정규화 전에는 판매량 합계(수백 단위)만으로 나뉘어, 군집마다 기온 평균이 비슷했어요. 정규화 뒤에는 …</p>',
  },
  d16p2: {
    hints: ['새 학생 점수를 수업과 같은 열 순서로 표 한 줄로 만들어요: <code>new = pd.DataFrame([[88, 60, 85, 58]], columns=["국어", "수학", "영어", "과학"])</code>.', '수업에서는 점수를 정규화하지 않고 묶었으니, 새 학생도 그대로 <code>km.predict(new)</code>에 넣어요.', '배정된 군집의 과목별 평균을 보고, 새 학생의 점수 모양(국어·영어 높고 수학·과학 낮음)과 닮았는지 판단해요.'],
    example: '<p>km.predict 결과: 군집 ○. 이 군집의 평균은 국어 ○, 수학 ○, 영어 ○, 과학 ○으로, 새 학생처럼 ○○ 과목이 높아 맞는 배정이에요.</p>',
  },
  d16p3: {
    hints: ['<code>p = sns.load_dataset("penguins").dropna()</code>로 결측치를 지워요.', '네 수치 열만 골라 <code>X = p[["bill_length_mm", "bill_depth_mm", "flipper_length_mm", "body_mass_g"]]</code>, 수업에서 배운 <code>MinMaxScaler().fit_transform(X)</code>로 0~1로 바꿔요. 몸무게(수천 g)가 거리를 혼자 좌우하지 않게 하려는 거예요.', '<code>pd.crosstab(p["species"], 군집)</code>으로 교차표를 만들고, 한 종이 한 군집에 잘 모였는지 봐요.'],
    example: '<p>교차표에서 Gentoo는 거의 모두 군집 ○에 모였고, Adelie와 Chinstrap은 ○○. 부리 길이와 깊이가 비슷해서 …</p>',
  },
  d17p1: {
    hints: ['향상도 = 신뢰도 ÷ (B를 산 거래 수 ÷ 전체 거래 수)예요. 신뢰도가 높아도 B가 원래 아주 흔하면 향상도가 1보다 작아질 수 있어요.', 'B를 10건 가운데 8~9건에 넣어 아주 흔하게 만들고, A는 몇 건에만 넣어 봐요.', '거래 목록을 적은 뒤 지지도, 신뢰도, 향상도를 차례로 계산해 조건을 만족하는지 확인해요.'],
    example: '<p>B(생수)를 10건 가운데 9건에 넣고, A(빵)는 5건에 넣되 그 가운데 B와 함께 산 것이 4건이 되게 하면 신뢰도 = 4/5 = 0.8, 향상도 = 0.8 ÷ 0.9 ≈ 0.89 &lt; 1. (내 거래 목록을 따로 지어 계산해요)</p>',
  },
  d17p2: {
    hints: ['6건 가운데 각 상품이 나온 거래 수를 세서 지지도(÷ 6)를 구하고, 0.5 미만인 상품을 지워요.', '남은 상품으로 두 개짜리 묶음을 모두 만들고, 각 묶음이 함께 나온 거래 수를 세요.', '두 개짜리 묶음도 지지도 0.5 미만이면 지우고, 왜 지운 상품이 들어간 묶음은 셀 필요가 없었는지 한 줄로 적어요.'],
    example: '<table><tr><th>묶음</th><th>거래 수</th><th>지지도</th><th>남김?</th></tr><tr><td>{빵}</td><td>○</td><td>○</td><td>○</td></tr><tr><td>{빵, 우유}</td><td>○</td><td>○</td><td>○</td></tr></table>',
  },
  d18p1: {
    hints: ['수업 코드의 <code>association_rules(…, min_threshold=0.3)</code>에서 값만 바꿔 세 번 실행해요.', '각 실행 결과의 <code>len(rules)</code>를 표에 적어요.', '규칙이 너무 많으면 쓸모없는 규칙이 섞이고, 너무 적으면 쓸 만한 규칙을 놓쳐요. 매점에서 실제로 진열을 바꿀 수 있는 정도를 기준으로 골라요.'],
    example: '<table><tr><th>최소 신뢰도</th><th>규칙 수</th></tr><tr><td>0.3</td><td>○</td></tr><tr><td>0.5</td><td>○</td></tr><tr><td>0.7</td><td>○</td></tr></table><p>고른 값: 0.○. 까닭: …</p>',
  },
  d18p2: {
    hints: ['조건(antecedents) 칸에는 상품 묶음이 들어 있어요. <code>rules["antecedents"].apply(len)</code>은 칸마다 묶음에 든 상품 수를 세 주는 새 기능이에요.', '<code>rules[rules["antecedents"].apply(len) == 2]</code>로 고르고 지지도·신뢰도·향상도 열만 보여요.', '지지도가 아주 작은 규칙은 실제로 거의 일어나지 않는다는 점을 함께 생각해 쓸 만한지 판단해요.'],
    example: '<p>{우유, 컵라면} → {삼각김밥}: 지지도 ○, 신뢰도 ○, 향상도 ○.<br>판단: 지지도가 ○로 300건 가운데 ○건뿐이라 …</p>',
  },
  d19p1: {
    hints: ['17개 목표 목록에서 수업에서 다루지 않은 것(예: 4 양질의 교육, 6 깨끗한 물, 11 지속 가능한 도시)을 골라요.', '공공데이터포털(data.go.kr)에서 그 목표와 관련된 낱말(예: 수질, 학교, 대중교통)로 검색해요.', '데이터셋마다 "이 데이터로 무엇을 예측하거나 묶거나 견줄 수 있는지"를 한 줄씩 적어요.'],
    example: '<p>목표 6 깨끗한 물과 위생<br>데이터 1: 「○○ 수질 측정 정보」(주소) → 지역별 수질을 군집으로 묶어 관리가 필요한 곳 찾기<br>데이터 2: …</p>',
  },
  d20p1: {
    hints: ['1단계: 넓은 주제에서 궁금한 대상 하나를 고르기(예: 교통 → 버스).', '2단계: 그 대상에서 수로 잴 수 있는 것 하나 고르기(예: 버스 이용객 수).', '3단계: 그 값에 영향을 줄 것 같은 원인을 붙여 "무엇을 무엇으로 알아본다" 꼴로 쓰기.'],
    example: '<p>우리 동네 교통 → 우리 동네 버스 → 정류장별 버스 이용객 수 → "요일과 날씨(독립 변수)로 ○○ 정류장의 하루 이용객 수(종속 변수)를 알아본다"</p>',
  },
  d20p2: {
    hints: ['시작 코드가 일시를 날짜 형식으로 바꾸고 주말 열도 만들어 두었어요. <code>power.head()</code>로 확인해요.', '수업의 <code>power["일시"].dt.month</code>처럼 <code>power["요일"] = power["일시"].dt.dayofweek</code>로 요일(월 0 ~ 일 6)을 만들어요.', '독립 변수 목록에 두 열을 더하고, 나머지 코드는 수업과 같게 두어 R²를 견줘요.'],
    example: '<p>요일·주말을 넣은 랜덤 포레스트 R²: ○(수업 0.899). 주말에는 공장과 사무실이 쉬어 전력 수요가 줄어서 …</p>',
  },
  d21p1: {
    hints: ['cpi_real.csv는 항목이 행, 연도가 열이에요. 항목이 "총지수"인 행에서 2020 열의 값을 먼저 찾아요.', '각 해의 값 ÷ 2020년 값 × 100을 계산해요. 코랩이면 <code>총 = cpi[cpi["항목"] == "총지수"].iloc[0, 1:].astype(float)</code> 뒤 <code>총 / 총["2020"] * 100</code>이에요.', '두 기준에서 2015년 → 2025년의 상승률(%)을 각각 계산해 같은지 확인해요.'],
    example: '<p>2020년 총지수 = ○. 2025년 = ○ ÷ ○ × 100 = ○.<br>상승률: 원래 기준 ○%, 2020년 기준 ○% → 기준 연도를 바꿔도 상승률은 ○○.</p>',
  },
  d21p2: {
    hints: ['품목마다 (2025년 값 − 2015년 값) ÷ 2015년 값 × 100을 계산해요: <code>(cpi["2025"] - cpi["2015"]) / cpi["2015"] * 100</code>.', '<code>sort_values(ascending=False)</code>로 순위를 매겨요.', '가장 많이 오른 품목과 가장 적게 오른 품목을 뉴스에서 검색해, 까닭(원자재, 날씨, 정책 등)을 한 줄씩 적어요.'],
    example: '<p>1위: ○○(+○%), 꼴찌: ○○(+○%).<br>○○은 ○○년 이상 기후로 작황이 나빠 값이 크게 올랐다는 기사(주소)가 있어요.</p>',
  },
  d21p3: {
    hints: ['수업의 <code>t["지난해지수"] = t["총지수"].shift(1)</code> 옆에 <code>t["지지난해지수"] = t["총지수"].shift(2)</code>를 더하고, <code>dropna()</code>로 앞의 빈 줄을 지워요.', '모델 A, B와 같은 훈련·시험 기간으로 나누고 독립 변수에 두 열을 넣어요.', '데이터가 10개뿐일 때 속성을 늘리면 훈련 데이터에만 잘 맞는 과적합(Ⅲ-01-2 2차시, 25차시)이 생길 수 있다는 점을 떠올려요.'],
    example: '<table><tr><th>모델</th><th>시험 MAE</th></tr><tr><td>A</td><td>○</td></tr><tr><td>B</td><td>○</td></tr><tr><td>C</td><td>○</td></tr></table><p>위험: 데이터 ○개로 속성 ○개를 배우면 …</p>',
  },
  d22p1: {
    hints: ['시작 코드처럼 <code>sido = real[real["시도"] == "경기도"]</code>로 시도 하나를 골라요(시도 이름은 <code>real["시도"].unique()</code>로 확인).', '<code>sido.groupby("시군구")["질소산화물(NOx)"].sum().sort_values(ascending=False).head(5)</code>로 상위 5곳을 찾아요.', '그 5곳마다 <code>sido[sido["시군구"] == 이름].groupby("배출원대분류")["질소산화물(NOx)"].sum().sort_values(ascending=False)</code>의 맨 위 줄이 가장 큰 배출원이에요.'],
    example: '<table><tr><th>시군구</th><th>질소산화물</th><th>가장 큰 배출원</th></tr><tr><td>○○시</td><td>○</td><td>도로이동오염원</td></tr></table>',
  },
  d22p2: {
    hints: ['시작 코드가 시도별 물질 합계 표에서 각 행을 그 행의 합으로 나눠요: <code>ratio = real.div(real.sum(axis=1), axis=0)</code>. <code>sum(axis=1)</code>은 행마다 더하기, <code>div(…, axis=0)</code>은 행마다 그 값으로 나누기예요.', '비율 표로 수업과 같은 k로 군집 분석을 다시 해요(비율은 이미 0~1이라 정규화 없이도 돼요).', '합계로 묶었을 때는 "배출량이 큰 시도"끼리, 비율로 묶으면 "배출 구성이 닮은 시도"끼리 묶인다는 차이를 결과로 확인해요.'],
    example: '<p>합계로 묶었을 때: 경기·○○처럼 배출량이 큰 시도가 한 군집. 비율로 묶으니: ○○과 ○○이 질소산화물 비율이 높아 같은 군집이 되었어요. …</p>',
  },
};
