function ProfileSkeleton() {
  return (
    <div className="profile">
      <div
        className="skeleton avatar-lg"
        style={{ borderRadius: "50%", flexShrink: 0 }}
      />

      <div className="profile-info">
        <div
          className="skeleton skeleton-line"
          style={{ width: "50%", height: "24px" }}
        />

        <div className="skeleton skeleton-line" />

        <div className="skeleton skeleton-line" />

      </div>
    </div>
  );
}

export default ProfileSkeleton;