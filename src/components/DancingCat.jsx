import CatSvg from './CatSvg';

/**
 * 춤추는 고양이 컴포넌트
 * @param {boolean} isPlaying - 애니메이션 재생 여부
 * @param {number} speed - 애니메이션 속도 배율 (1이 기본)
 */
function DancingCat({ isPlaying, speed = 1 }) {
  return (
    <div className="cat-stage">
      {isPlaying && (
        <>
          <span className="music-note" aria-hidden="true">
            🎵
          </span>
          <span className="music-note" aria-hidden="true">
            🎶
          </span>
          <span className="music-note" aria-hidden="true">
            🎵
          </span>
        </>
      )}
      <div className="cat-column">
        <CatSvg
          className={`cat-dancer${isPlaying ? ' is-dancing' : ''}`}
          style={{ animationDuration: `${1.1 / speed}s` }}
        />
        <div className="cat-shadow" aria-hidden="true" />
      </div>
    </div>
  );
}

export default DancingCat;
