import Header from './Header';

export default function Layout({ children }) {
  return (
    <>
      <Header title="Manitto" />
      <main>
        {children}
      </main>
    </>
  );
}