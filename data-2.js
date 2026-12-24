window.SECTIONS = window.SECTIONS || [];
window.SECTIONS.push({
  id: "strings", short: "2. Strings", title: "2. String Handling", tag: "Favourite at Accenture & Capgemini",
  questions: [
    { n: 8, hot: true, q: "Why is String immutable in Java?", a:
      "<p>Once a <code>String</code> object is created, its value can never change. This is achieved because:</p><ul>" +
      "<li>The <code>String</code> class is declared <strong>final</strong> (can't be extended).</li>" +
      "<li>Its internal character array (byte[] since Java 9) is <strong>private final</strong> with no setter.</li></ul>" +
      "<p><strong>Why design it this way?</strong> Security (file paths, network URLs can't be tampered with), thread safety (shared freely across threads), the <strong>String Pool</strong> (only possible because strings never change), and cached hash codes for performance.</p>" +
      "<p>Any “modification” like <code>s = s + \"x\"</code> creates a <strong>new object</strong>; the old one becomes garbage.</p>" },
    { n: 9, hot: true, q: "What is the difference between String, StringBuilder and StringBuffer?", a:
      "<table><tr><th></th><th>String</th><th>StringBuffer</th><th>StringBuilder</th></tr>" +
      "<tr><td>Mutable?</td><td>Immutable</td><td>Mutable</td><td>Mutable</td></tr>" +
      "<tr><td>Thread-safe</td><td>Yes (immutable)</td><td>Yes (synchronized)</td><td>No</td></tr>" +
      "<tr><td>Speed</td><td>Slow for changes</td><td>Slower (locking)</td><td><strong>Fastest</strong></td></tr>" +
      "<tr><td>Use when</td><td>Fixed text</td><td>Multi-threaded text building</td><td>Single-threaded concatenation in loops</td></tr></table>" +
      "<p><strong>Interview tip:</strong> never concatenate strings with <code>+</code> inside a loop — use <code>StringBuilder</code>. The compiler converts <code>+</code> into <code>new StringBuilder().append()</code> per iteration.</p>" },
    { n: 10, hot: true, q: "How does == differ from .equals() for Strings? What is the String pool?", a:
      "<ul><li><code>==</code> compares <strong>references</strong> (do they point to the same object?).</li><li><code>.equals()</code> compares <strong>content</strong> (character sequences) for String.</li></ul>" +
      "<pre><code>String a = \"hello\";              // from string pool\nString b = \"hello\";              // same pooled object\nString c = new String(\"hello\");  // new object on heap\n\na == b        // true  (same reference)\na == c        // false (different objects)\na.equals(c)   // true  (same content)\na == a.intern() // true</code></pre>" +
      "<p>The <strong>String pool</strong> is a special area in the heap that stores unique string literals. <code>intern()</code> returns the pooled version. Gotcha with wrappers: <code>Integer.valueOf(127) == Integer.valueOf(127)</code> is true (Integer cache −128..127) but 128 creates new objects → false.</p>" },
    { n: 11, q: "How do you create an immutable class in Java?", a:
      "<p>Rules: declare the class <strong>final</strong>, make all fields <strong>private final</strong>, don't provide setters, initialise via constructor, and return <strong>deep copies</strong> of mutable objects from getters.</p>" +
      "<pre><code>public final class Employee {\n  private final String name;\n  private final Date joinDate; // mutable field!\n\n  public Employee(String name, Date joinDate) {\n    this.name = name;\n    this.joinDate = new Date(joinDate.getTime()); // defensive copy\n  }\n  public String getName() { return name; }\n  public Date getJoinDate() {\n    return new Date(joinDate.getTime()); // defensive copy on read\n  }\n}</code></pre>" +
      "<p>Real examples in Java: <code>String</code>, <code>Integer</code>, <code>LocalDate</code>.</p>" },
    { n: 12, q: "Common String programs you must be able to write", a:
      "<p>Be ready to write these on paper/IDE without built-in shortcuts:</p><ul>" +
      "<li>Reverse a string (loop / StringBuilder)</li><li>Check palindrome</li><li>Check two strings are anagrams</li><li>Remove duplicates / remove characters</li><li>Count frequency of each character</li><li>First non-repeating character</li><li>Swap two strings without a third variable</li></ul>" +
      "<pre><code>// Reverse without built-ins\nString reverse(String s) {\n  char[] c = s.toCharArray();\n  for (int i = 0, j = c.length - 1; i &lt; j; i++, j--) {\n    char t = c[i]; c[i] = c[j]; c[j] = t;\n  }\n  return new String(c);\n}\n\n// Anagram check\nstatic boolean isAnagram(String a, String b) {\n  if (a.length() != b.length()) return false;\n  char[] x = a.toCharArray(), y = b.toCharArray();\n  Arrays.sort(x); Arrays.sort(y);\n  return Arrays.equals(x, y);\n}</code></pre>" }
  ]
});

window.SECTIONS.push({
  id: "java8", short: "4. Java 8", title: "4. Java 8 Features", tag: "Must be fluent — coding rounds",
  questions: [
    { n: 20, hot: true, q: "What are the Java 8 features?", a:
      "<ul><li><strong>Lambda expressions</strong> — anonymous functions: <code>(params) -&gt; expression</code></li>" +
      "<li><strong>Stream API</strong> — functional-style processing of collections (filter, map, reduce, collect)</li>" +
      "<li><strong>Optional</strong> — a container to avoid null checks</li>" +
      "<li><strong>Default &amp; static methods</strong> in interfaces</li>" +
      "<li><strong>Functional interfaces</strong> + <code>@FunctionalInterface</code></li>" +
      "<li><strong>Method references</strong> — <code>ClassName::method</code></li>" +
      "<li><strong>New Date/Time API</strong> — <code>LocalDate</code>, <code>LocalDateTime</code>, <code>Duration</code></li>" +
      "<li><strong>Collectors</strong> utility — groupingBy, partitioningBy, joining</li></ul>" +
      "<pre><code>List&lt;String&gt; names = Arrays.asList(\"Asha\",\"Ravi\",\"Priya\");\nnames.stream()\n    .filter(n -&gt; n.length() &gt; 3)\n    .map(String::toUpperCase)\n    .sorted()\n    .forEach(System.out::println);</code></pre>" },
    { n: 21, q: "What is a functional interface? Name some built-in ones.", a:
      "<p>A functional interface has <strong>exactly one abstract method</strong> (SAM). It can have any number of default/static methods. Annotated with <code>@FunctionalInterface</code> (compile-time check). Lambdas are their implementations.</p>" +
      "<table><tr><th>Interface</th><th>Method</th><th>Purpose</th></tr>" +
      "<tr><td><code>Function&lt;T,R&gt;</code></td><td>apply(T)</td><td>transform input → output</td></tr>" +
      "<tr><td><code>Predicate&lt;T&gt;</code></td><td>test(T)</td><td>boolean filter</td></tr>" +
      "<tr><td><code>Consumer&lt;T&gt;</code></td><td>accept(T)</td><td>consume, no result</td></tr>" +
      "<tr><td><code>Supplier&lt;T&gt;</code></td><td>get()</td><td>produce a value</td></tr>" +
      "<tr><td><code>Runnable</code></td><td>run()</td><td>thread task</td></tr>" +
      "<tr><td><code>Comparator&lt;T&gt;</code></td><td>compare(a,b)</td><td>custom sorting</td></tr></table>" },
    { n: 22, hot: true, q: "Stream API coding: group employees by department / find second highest salary", a:
      "<pre><code>// Group employees by department\nMap&lt;String, List&lt;Employee&gt;&gt; byDept = employees.stream()\n    .collect(Collectors.groupingBy(Employee::getDepartment));\n\n// Count employees per department\nMap&lt;String, Long&gt; counts = employees.stream()\n    .collect(Collectors.groupingBy(Employee::getDept, Collectors.counting()));\n\n// Second highest salary (distinct!)\nOptional&lt;Integer&gt; second = employees.stream()\n    .map(Employee::getSalary)\n    .distinct()\n    .sorted(Comparator.reverseOrder())\n    .skip(1)\n    .findFirst();\n\n// Highest salary in EACH department\nMap&lt;String, Optional&lt;Employee&gt;&gt; top = employees.stream()\n    .collect(Collectors.groupingBy(Employee::getDept,\n        Collectors.maxBy(Comparator.comparingInt(Employee::getSalary))));\n\n// Character frequency of a string\nMap&lt;Character, Long&gt; freq = \"banana\".chars()\n    .mapToObj(c -&gt; (char) c)\n    .collect(Collectors.groupingBy(c -&gt; c, Collectors.counting()));</code></pre>" },
    { n: 23, q: "What is Optional? How does it help avoid NullPointerException?", a:
      "<p><code>Optional&lt;T&gt;</code> is a container object that may or may not hold a non-null value. It forces you to handle the “value might be absent” case explicitly instead of dereferencing blindly.</p>" +
      "<pre><code>Optional&lt;Employee&gt; emp = findEmployee(id);\n\nString name = emp.map(Employee::getName)\n                 .orElse(\"Unknown\");          // default if empty\n\nemp.ifPresent(e -&gt; System.out.println(e.getName()));\n\nEmployee e = emp.orElseThrow(() -&gt;\n    new NotFoundException(\"Employee \" + id));</code></pre>" +
      "<p>Key methods: <code>of()</code> (throws NPE if null), <code>ofNullable()</code>, <code>empty()</code>, <code>isPresent()</code>, <code>orElse()</code>, <code>orElseGet()</code>, <code>map()</code>, <code>filter()</code>. Don't use Optional as a field or method-parameter type — it's meant as a return type.</p>" }
  ]
});