/**
 * 고양이 SVG 벡터 컴포넌트
 * assets/images/cat.svg 와 동일한 디자인을 인라인 JSX로 렌더링하여
 * 귀/꼬리 등 하위 요소에 개별 CSS 애니메이션을 적용할 수 있도록 함
 */
function CatSvg({ className, style }) {
  return (
    <svg
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 220"
      role="img"
      aria-label="춤추는 고양이"
    >
      <defs>
        <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffb37a" />
          <stop offset="100%" stopColor="#ff8c42" />
        </linearGradient>
      </defs>

      {/* 꼬리 */}
      <path
        className="cat-tail"
        d="M165,150 C205,140 210,90 185,75 C205,95 200,140 160,160 Z"
        fill="url(#bodyGradient)"
        stroke="#c9631f"
        strokeWidth="2"
      />

      {/* 몸통 */}
      <ellipse cx="110" cy="150" rx="55" ry="42" fill="url(#bodyGradient)" stroke="#c9631f" strokeWidth="2" />

      {/* 앞발 */}
      <ellipse cx="85" cy="188" rx="12" ry="16" fill="#ffb37a" stroke="#c9631f" strokeWidth="2" />
      <ellipse cx="135" cy="188" rx="12" ry="16" fill="#ffb37a" stroke="#c9631f" strokeWidth="2" />

      {/* 머리 */}
      <circle cx="110" cy="88" r="48" fill="url(#bodyGradient)" stroke="#c9631f" strokeWidth="2" />

      {/* 귀 */}
      <polygon className="cat-ear-left" points="72,60 60,18 100,48" fill="url(#bodyGradient)" stroke="#c9631f" strokeWidth="2" />
      <polygon className="cat-ear-right" points="148,60 160,18 120,48" fill="url(#bodyGradient)" stroke="#c9631f" strokeWidth="2" />
      <polygon points="75,52 68,30 90,46" fill="#ffd9b8" />
      <polygon points="145,52 152,30 130,46" fill="#ffd9b8" />

      {/* 무늬 */}
      <path d="M70,70 q10,-8 18,0" stroke="#c9631f" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M132,70 q10,-8 18,0" stroke="#c9631f" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* 눈 */}
      <ellipse cx="90" cy="90" rx="7" ry="9" fill="#2b2b2b" />
      <ellipse cx="130" cy="90" rx="7" ry="9" fill="#2b2b2b" />
      <circle cx="92.5" cy="87" r="2" fill="#fff" />
      <circle cx="132.5" cy="87" r="2" fill="#fff" />

      {/* 코 & 입 */}
      <polygon points="110,100 104,108 116,108" fill="#e8607a" />
      <path
        d="M110,108 v4 M110,112 q-10,10 -20,2 M110,112 q10,10 20,2"
        stroke="#2b2b2b"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* 수염 */}
      <g stroke="#2b2b2b" strokeWidth="1.5" strokeLinecap="round">
        <line x1="55" y1="92" x2="82" y2="96" />
        <line x1="55" y1="104" x2="82" y2="104" />
        <line x1="165" y1="92" x2="138" y2="96" />
        <line x1="165" y1="104" x2="138" y2="104" />
      </g>

      {/* 볼터치 */}
      <ellipse cx="78" cy="102" rx="8" ry="5" fill="#ff9fae" opacity="0.6" />
      <ellipse cx="142" cy="102" rx="8" ry="5" fill="#ff9fae" opacity="0.6" />
    </svg>
  );
}

export default CatSvg;
