/**
 * 페이지 레이아웃
 */
function Layout({ children }) {
  return (
    <div className="page">
      <header className="page-header">
        <h1>🐱 고양이 댄싱 파티</h1>
        <p className="subtitle">버튼을 눌러 고양이를 춤추게 해보세요!</p>
      </header>
      <main className="page-main">{children}</main>
      <footer className="page-footer">
        <p>Made with React 🐾</p>
      </footer>
    </div>
  );
}

export default Layout;
