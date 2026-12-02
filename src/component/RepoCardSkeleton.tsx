function RepoCardSkeleton() {
  return (
    <div className="repo-card">
      <div className="skeleton skeleton-line" />

      <div
        className="skeleton skeleton-line"
        style={{ width: "70%" }}
      />
    </div>
  );
}

export default RepoCardSkeleton;