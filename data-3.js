window.SECTIONS = window.SECTIONS || [];
window.SECTIONS.push({
  id: "collections", short: "3. Collections", title: "3. Collections Framework", tag: "HashMap internals = almost guaranteed",
  questions: [
    { n: 13, hot: true, q: "How does HashMap work internally in Java 8?", a:
      "<p>HashMap stores <strong>key→value nodes</strong> in an array of buckets:</p><ol>" +
      "<li><code>put(k,v)</code>: computes <code>k.hashCode()</code>, spreads the bits, and finds the bucket index as <code>(n − 1) &amp; hash</code> where n = table capacity (power of 2).</li>" +
      "<li><strong>No collision:</strong> a new node is placed in the empty bucket.</li>" +
      "<li><strong>Collision:</strong> nodes form a <strong>linked list</strong> in that bucket; the new node is compared with <code>key.equals()</code> — if found, value is replaced, else appended at the end (Java 8 appends at tail; Java 7 used head insertion, which caused infinite loops in multi-threaded resize).</li>" +
      "<li><strong>Treeify:</strong> when a bucket has ≥ 8 entries (and table size ≥ 64), the list converts to a <strong>Red-Black tree</strong> → worst case O(log n) instead of O(n).</li>" +
      "<li><strong>Resize:</strong> when size &gt; capacity × load factor (default <strong>0.75</strong>), the table doubles and all entries are rehashed.</li></ol>" +
      "<p><code>get(k)</code> reverses this: hash → bucket → traverse list/tree comparing equals. Allows <strong>one null key</strong> and null values. Average O(1), not thread-safe.</p>" },
    { n: 14, hot: true, q: "ArrayList vs LinkedList — internal working and time complexity?", a:
      "<table><tr><th>Operation</th><th>ArrayList</th><th>LinkedList</th></tr>" +
      "<tr><td>get(i)</td><td><strong>O(1)</strong> (array index)</td><td>O(n) (traversal)</td></tr>" +
      "<tr><td>add at end</td><td>O(1) amortized</td><td>O(1)</td></tr>" +
      "<tr><td>insert/delete middle</td><td>O(n) (shift elements)</td><td>O(1) once located</td></tr>" +
      "<tr><td>Memory</td><td>Contiguous, compact</td><td>Node object per element (prev + data + next)</td></tr></table>" +
      "<p>ArrayList is backed by a dynamic array that grows by 50% (<code>old + old&gt;&gt;1</code>) when full. LinkedList is a doubly-linked list with head/tail pointers.</p>" +
      "<p><strong>Practical rule:</strong> use ArrayList by default. LinkedList is almost never faster except heavy insert/delete at both ends — and even then <code>ArrayDeque</code> usually beats it.</p>" },
    { n: 15, hot: true, q: "HashMap vs Hashtable vs ConcurrentHashMap?", a:
      "<table><tr><th></th><th>HashMap</th><th>Hashtable</th><th>ConcurrentHashMap</th></tr>" +
      "<tr><td>Thread-safe</td><td>No</td><td>Yes (whole-map lock)</td><td>Yes (lock striping / CAS)</td></tr>" +
      "<tr><td>Null key/value</td><td>1 null key allowed</td><td>Not allowed</td><td>Not allowed</td></tr>" +
      "<tr><td>Legacy</td><td>Modern</td><td>Legacy (1.0)</td><td>Java 5+, improved in Java 8</td></tr></table>" +
      "<p><strong>ConcurrentHashMap (Java 8):</strong> no global lock — reads are lock-free; writes lock only the affected bucket (synchronized on the head node), plus CAS for the first node of a bin. Multiple threads write concurrently → far better throughput than Hashtable. This is the go-to for shared maps.</p>" },
    { n: 16, hot: true, q: "What is the equals()–hashCode() contract? Why override both together?", a:
      "<ul><li>If <code>a.equals(b)</code> is true, then <code>a.hashCode() == b.hashCode()</code> <strong>must</strong> be true.</li>" +
      "<li>Equal hash codes do NOT imply equality (collisions).</li>" +
      "<li>If you override equals but not hashCode, two “equal” objects can land in different buckets → <strong>HashSet stores duplicates</strong> and <code>HashMap.get()</code> fails to find the key.</li></ul>" +
      "<pre><code>@Override public boolean equals(Object o) {\n  if (this == o) return true;\n  if (o == null || getClass() != o.getClass()) return false;\n  Employee e = (Employee) o;\n  return id == e.id; // compare meaningful fields\n}\n@Override public int hashCode() { return Objects.hash(id); }</code></pre>" },
    { n: 17, q: "Set vs List vs Map — and their common implementations?", a:
      "<ul><li><strong>List:</strong> ordered, indexed, duplicates allowed → ArrayList, LinkedList, Vector (synchronized), Stack (legacy).</li>" +
      "<li><strong>Set:</strong> no duplicates → HashSet (unordered), LinkedHashSet (insertion order), TreeSet (sorted, Red-Black tree, O(log n)).</li>" +
      "<li><strong>Map:</strong> key→value → HashMap, LinkedHashMap (insertion order), TreeMap (sorted keys), Hashtable (legacy).</li></ul>" +
      "<p>Map keys must be unique — typically backed by a HashSet of keys internally. Iteration: for-each, Iterator, ListIterator (bidirectional), or <code>forEach</code>/streams.</p>" },
    { n: 18, q: "What is the difference between fail-fast and fail-safe iterators?", a:
      "<ul><li><strong>Fail-fast</strong> (ArrayList, HashMap, HashSet): if the collection is structurally modified while iterating (not via the iterator itself), it throws <code>ConcurrentModificationException</code>. Works via a <code>modCount</code> check. Fixes: use <code>Iterator.remove()</code> or <code>CopyOnWriteArrayList</code>.</li>" +
      "<li><strong>Fail-safe</strong> (ConcurrentHashMap, CopyOnWriteArrayList, Vector's legacy enumeration): operate on a <strong>clone/snapshot</strong> or use locks — never throw CME, but may see stale data (weak consistency).</li></ul>" },
    { n: 19, q: "Comparable vs Comparator?", a:
      "<table><tr><th>Comparable</th><th>Comparator</th></tr>" +
      "<tr><td><code>java.lang</code> package</td><td><code>java.util</code> package</td></tr>" +
      "<tr><td><code>compareTo(T o)</code> — single natural ordering</td><td><code>compare(T a, T b)</code> — multiple custom orderings</td></tr>" +
      "<tr><td>Class itself implements it (<code>implements Comparable&lt;Employee&gt;</code>)</td><td>External class or lambda</td></tr>" +
      "<tr><td>Required by <code>TreeMap</code>/<code>TreeSet</code> default ordering</td><td>Passed to <code>Collections.sort()</code> / <code>stream().sorted()</code></td></tr></table>" +
      "<pre><code>Collections.sort(list, Comparator.comparingInt(Employee::getSalary));\nlist.sort(Comparator.comparing(Employee::getDept)\n                    .thenComparing(Employee::getSalary).reversed());</code></pre>" }
  ]
});

window.SECTIONS.push({
  id: "exceptions", short: "5. Exceptions", title: "5. Exception Handling", tag: "TCS/Cognizant staples",
  questions: [
    { n: 24, hot: true, q: "What is the difference between checked and unchecked exceptions?", a:
      "<table><tr><th>Checked</th><th>Unchecked</th></tr>" +
      "<tr><td>Checked at <strong>compile time</strong> — must be handled or declared</td><td>Runtime — compiler doesn't force handling</td></tr>" +
      "<tr><td>Extend <code>Exception</code> (but not RuntimeException)</td><td>Extend <code>RuntimeException</code> / <code>Error</code></td></tr>" +
      "<tr><td>e.g. <code>IOException</code>, <code>SQLException</code>, <code>ClassNotFoundException</code></td><td>e.g. <code>NullPointerException</code>, <code>ArrayIndexOutOfBoundsException</code>, <code>ArithmeticException</code>, <code>ClassCastException</code></td></tr></table>" +
      "<p><code>Error</code> (OutOfMemoryError, StackOverflowError) is unchecked and represents JVM-level problems you generally shouldn't catch. Handle checked exceptions with try-catch or <code>throws</code>.</p>" },
    { n: 25, hot: true, q: "What is the difference between throw and throws?", a:
      "<table><tr><th>throw</th><th>throws</th></tr>" +
      "<tr><td>Used <strong>inside</strong> a method body</td><td>Used in the <strong>method signature</strong> (declaration)</td></tr>" +
      "<tr><td>Actually throws one exception instance</td><td>Declares multiple exception types a method may propagate</td></tr>" +
      "<tr><td><code>throw new IllegalArgumentException(\"id must be &gt; 0\");</code></td><td><code>public void read() throws IOException, SQLException</code></td></tr></table>" },
    { n: 26, q: "Explain final vs finally vs finalize.", a:
      "<ul><li><strong>final</strong> — a keyword: <code>final</code> variable can't be reassigned, <code>final</code> method can't be overridden, <code>final</code> class can't be extended.</li>" +
      "<li><strong>finally</strong> — a block that accompanies try-catch and <strong>always executes</strong> (cleanup: closing resources), even when return/break/continue occurs in try.</li>" +
      "<li><strong>finalize()</strong> — a method <code>Object.finalize()</code> called by the GC before reclaiming an object; called at most once, timing unpredictable; <strong>deprecated</strong> in modern Java — don't use it.</li></ul>" },
    { n: 27, q: "When and how do you create a custom exception? Give an example.", a:
      "<p>Create one when you need a <strong>meaningful domain-specific error</strong> (business rules). Extend <code>Exception</code> for checked or <code>RuntimeException</code> for unchecked; optionally add a serialVersionID and constructors.</p>" +
      "<pre><code>public class InsufficientBalanceException extends Exception {\n  private final double required, available;\n  public InsufficientBalanceException(double required, double available) {\n    super(\"Need \" + required + \" but only \" + available + \" available\");\n    this.required = required; this.available = available;\n  }\n}\n\n// usage\nif (balance &lt; amount)\n  throw new InsufficientBalanceException(amount, balance);</code></pre>" },
    { n: 28, q: "Draw the Java exception hierarchy.", a:
      "<pre><code>                 Throwable\n                /        \\\n             Error     Exception\n        (OOM, Stack-   /         \\\n         Overflow)  Checked    RuntimeException\n        (don't catch) (IOException,   (NPE, Arithmetic,\n                        SQLException,  ClassCast, IndexOOB)\n                        CloneNotSupp)</code></pre>" +
      "<p><strong>Error:</strong> unrecoverable JVM issues. <strong>Checked exceptions:</strong> compile-time enforceable. <strong>RuntimeException:</strong> usually bugs in your logic.</p>" },
    { n: 29, q: "Can we return from a finally block? What happens if finally throws an exception?", a:
      "<p>Yes — but it's <strong>bad practice</strong>: a return inside finally swallows any exception or return value coming from try/catch. Avoid it.</p>" +
      "<ul><li>If finally throws, its exception <strong>replaces</strong> the one from try (the original becomes “suppressed”, accessible via <code>getSuppressed()</code>).</li>" +
      "<li>finally runs even with <code>return</code>, <code>break</code>, or <code>continue</code> in try — except <code>System.exit()</code> or JVM crash.</li>" +
      "<li>Modern alternative: <strong>try-with-resources</strong> auto-closes <code>AutoCloseable</code> resources and handles suppressed exceptions cleanly.</li></ul>" +
      "<pre><code>try (BufferedReader br = new BufferedReader(new FileReader(\"f.txt\"))) {\n  return br.readLine();\n} // br.close() called automatically, even on exception</code></pre>" }
  ]
});