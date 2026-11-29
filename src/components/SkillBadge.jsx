function SkillBadge({ skill, type = "default" }) {

  const styles = {
    existing: "bg-green-100 text-green-700",
    missing: "bg-red-100 text-red-700",
    recommended: "bg-blue-100 text-blue-700",
    default: "bg-purple-100 text-purple-700"
  };

  return (
    <span className={`px-4 py-2 rounded-full text-sm font-medium ${styles[type] || styles.default}`}>
      {skill}
    </span>
  );
}

export default SkillBadge;