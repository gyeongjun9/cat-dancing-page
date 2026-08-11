/**
 * 애니메이션 제어 UI
 * @param {boolean} isPlaying - 현재 재생 상태
 * @param {() => void} onToggle - 재생/정지 토글 핸들러
 * @param {number} speed - 현재 속도 배율
 * @param {(speed: number) => void} onSpeedChange - 속도 변경 핸들러
 */
function AnimationControls({ isPlaying, onToggle, speed, onSpeedChange }) {
  const handleKeyDown = (event) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      onToggle();
    }
  };

  return (
    <div className="controls" role="group" aria-label="애니메이션 컨트롤">
      <button
        type="button"
        className="toggle-btn"
        onClick={onToggle}
        onKeyDown={handleKeyDown}
        aria-pressed={isPlaying}
      >
        <span aria-hidden="true">{isPlaying ? '⏸' : '▶'}</span>
        {isPlaying ? '정지' : '재생'}
      </button>

      <div className="speed-control">
        <label htmlFor="speed-range">속도</label>
        <input
          id="speed-range"
          type="range"
          min="0.5"
          max="2"
          step="0.25"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          aria-valuetext={`${speed}배속`}
        />
        <span className="speed-value">{speed}x</span>
      </div>
    </div>
  );
}

export default AnimationControls;
