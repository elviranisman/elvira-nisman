export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="legalPage" lang="de">
      <h1 className="pageTitle">{title}</h1>
      {updated && <p className="updated">Stand: {updated}</p>}
      <div className="body">{children}</div>
    </div>
  );
}
