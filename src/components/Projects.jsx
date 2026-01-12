function Projects() {
  return (
    <section className="section section-alt">
      <h3 className="section-title">Projects</h3>

      <div className="project">
        <h4>Expense Tracker Application</h4>
        <p className="stack">
          React • JavaScript • Node.js • Supabase • PostgreSQL
        </p>

        <p>
          A full-stack expense tracking application with secure authentication
          and persistent user-specific data.
        </p>

        <ul>
          <li>User authentication using Supabase</li>
          <li>Add, view, and delete expenses</li>
          <li>Secure PostgreSQL data storage</li>
          <li>Real-time expense calculation</li>
        </ul>

        <a
          className="project-link"
          href="https://github.com/latchay/expense-tracker"
          target="_blank"
        >
          View Code →
        </a>
      </div>
    </section>
  );
}

export default Projects;
