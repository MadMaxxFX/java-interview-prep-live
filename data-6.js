window.SECTIONS = window.SECTIONS || [];
window.SECTIONS.push({
  id: "sql", short: "9. SQL & JDBC", title: "9. SQL & JDBC", tag: "Every service-based interview",
  questions: [
    { n: 53, hot: true, q: "Write a query to find the second highest salary.", a:
      "<pre><code>-- Classic subquery (works everywhere)\nSELECT MAX(salary) FROM Employee\nWHERE salary &lt; (SELECT MAX(salary) FROM Employee);\n\n-- Window function (modern)\nSELECT salary FROM (\n  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk\n  FROM Employee\n) t WHERE rnk = 2;\n\n-- MySQL shortcut (distinct + offset)\nSELECT DISTINCT salary FROM Employee\nORDER BY salary DESC LIMIT 1 OFFSET 1;</code></pre>" +
      "<p>Follow-ups they may ask: N-th highest (use LIMIT N-1, OFFSET N-1 or DENSE_RANK = N), highest per department (correlated subquery or window <code>ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC)</code>).</p>" },
    { n: 54, hot: true, q: "Explain the types of joins with examples.", a:
      "<table><tr><th>Join</th><th>Returns</th></tr>" +
      "<tr><td><strong>INNER</strong></td><td>Only matching rows from both tables</td></tr>" +
      "<tr><td><strong>LEFT</strong></td><td>All rows from left + matched from right (NULLs where no match)</td></tr>" +
      "<tr><td><strong>RIGHT</strong></td><td>All rows from right + matched from left</td></tr>" +
      "<tr><td><strong>FULL OUTER</strong></td><td>Everything from both (MySQL emulates: LEFT JOIN UNION RIGHT JOIN)</td></tr>" +
      "<tr><td><strong>CROSS</strong></td><td>Cartesian product (every row × every row)</td></tr>" +
      "<tr><td><strong>SELF</strong></td><td>Table joined to itself (e.g., employees vs their managers)</td></tr></table>" +
      "<pre><code>SELECT e.name, d.dept_name\nFROM Employee e\nLEFT JOIN Department d ON e.dept_id = d.id;\n\n-- Self join: each employee with their manager\nSELECT e.name AS emp, m.name AS manager\nFROM Employee e LEFT JOIN Employee m ON e.mgr_id = m.id;</code></pre>" },
    { n: 55, hot: true, q: "What is the difference between DELETE, TRUNCATE and DROP?", a:
      "<table><tr><th></th><th>DELETE</th><th>TRUNCATE</th><th>DROP</th></tr>" +
      "<tr><td>Type</td><td>DML</td><td>DDL</td><td>DDL</td></tr>" +
      "<tr><td>Removes</td><td>Selected rows (with WHERE)</td><td><strong>All</strong> rows</td><td>Table + structure + data</td></tr>" +
      "<tr><td>Rollback?</td><td>Yes</td><td>No (mostly)</td><td>No</td></tr>" +
      "<tr><td>Triggers fire</td><td>Yes</td><td>No</td><td>No</td></tr>" +
      "<tr><td>Speed</td><td>Slow (row-by-row, logged)</td><td>Fast (deallocates pages)</td><td>Fast</td></tr>" +
      "<tr><td>Resets identity</td><td>No</td><td>Yes</td><td>Table gone</td></tr></table>" },
    { n: 56, q: "What is the difference between WHERE and HAVING? Explain GROUP BY.", a:
      "<ul><li><strong>WHERE:</strong> filters <em>rows</em> <em>before</em> grouping; can't use aggregate functions.</li>" +
      "<li><strong>HAVING:</strong> filters <em>groups</em> <em>after</em> GROUP BY; can use aggregates.</li></ul>" +
      "<pre><code>-- Departments with more than 5 employees, earning &gt; 50000\nSELECT dept, AVG(salary) AS avg_sal, COUNT(*) AS cnt\nFROM Employee\nWHERE salary &gt; 50000          -- rows filtered first\nGROUP BY dept                 -- then grouped\nHAVING COUNT(*) &gt; 5           -- groups filtered after\nORDER BY avg_sal DESC;</code></pre>" +
      "<p>Order of execution: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.</p>" },
    { n: 57, q: "Primary key vs unique key? Explain normalization and indexes briefly.", a:
      "<ul><li><strong>Primary key:</strong> uniquely identifies a row; <strong>NOT NULL</strong>; only <strong>one</strong> per table; default clustered index.</li>" +
      "<li><strong>Unique key:</strong> also enforces uniqueness but allows <strong>one NULL</strong>; multiple per table allowed; creates a non-clustered index typically.</li></ul>" +
      "<p><strong>Normalization</strong> (reduce redundancy/anomalies): <strong>1NF</strong> — atomic values, no repeating groups; <strong>2NF</strong> — 1NF + no partial dependency (full dependency on composite key); <strong>3NF</strong> — 2NF + no transitive dependency (non-key attributes don't depend on other non-key attributes). Denormalization trades redundancy for read speed.</p>" +
      "<p><strong>Index:</strong> data structure (B-tree) that speeds SELECT at the cost of slower writes + extra storage. Clustered = one per table (order of rows); non-clustered = separate structure pointing to rows.</p>" },
    { n: 58, q: "What are the steps in JDBC? What is PreparedStatement and why is it better?", a:
      "<pre><code>// 1. Load driver  2. Connect  3. Statement  4. Execute  5. Process  6. Close\nClass.forName(\"com.mysql.cj.jdbc.Driver\");        // (optional since 4.x: auto SPI)\ntry (Connection con = DriverManager.getConnection(\n        \"jdbc:mysql://localhost:3306/db\", \"user\", \"pass\");\n     PreparedStatement ps = con.prepareStatement(\n        \"SELECT * FROM Employee WHERE id = ?\")) {\n  ps.setInt(1, 101);                               // bind parameter\n  try (ResultSet rs = ps.executeQuery()) {\n    while (rs.next()) System.out.println(rs.getString(\"name\"));\n  }\n}</code></pre>" +
      "<ul><li><strong>PreparedStatement:</strong> precompiled SQL with <code>?</code> placeholders — <strong>prevents SQL injection</strong>, better performance (reused plan), batch updates.</li>" +
      "<li>Statement vs PreparedStatement vs CallableStatement (stored procedures).</li>" +
      "<li>try-with-resources closes Connection/Statement/ResultSet automatically.</li></ul>" }
  ]
});