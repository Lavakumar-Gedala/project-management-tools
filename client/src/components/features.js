import React from "react";

function Features() {
  return (
    <section className="features" id="features">
      <h2>Key Features</h2>
      <p className="features-sub">
        Everything you need to manage your projects efficiently.
      </p>
      <div className="feature-grid">
        <div className="feature-item">
          <h3>Task Boards</h3>
          <p>Drag-and-drop Kanban boards for better task tracking.</p>
        </div>
        <div className="feature-item">
          <h3>Team Collaboration</h3>
          <p>Comment, share files, and get updates instantly.</p>
        </div>
        <div className="feature-item">
          <h3>Deadline Reminders</h3>
          <p>Stay on track with automated reminders and schedules.</p>
        </div>
      </div>
    </section>
  );
}

export default Features;