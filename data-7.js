window.SECTIONS = window.SECTIONS || [];
window.SECTIONS.push({
  id: "programs", short: "10. Programs", title: "10. Must-Write Coding Programs", tag: "Live coding / HackerRank",
  questions: [
    { n: 59, hot: true, q: "Program: Fibonacci series (iterative & recursive)", a:
      "<pre><code>// Iterative (clean version)\nint a = 0, b = 1;\nfor (int i = 0; i &lt; n; i++) { System.out.print(a + \" \"); int c = a + b; a = b; b = c; }\n\n// Recursive\nint fib(int n) { return n &lt;= 1 ? n : fib(n - 1) + fib(n - 2); }\n// Memoized version — mention this to show depth:\nMap&lt;Integer,Integer&gt; memo = new HashMap&lt;&gt;();\nint fibM(int n) {\n  if (n &lt;= 1) return n;\n  return memo.computeIfAbsent(n, k -&gt; fibM(k-1) + fibM(k-2));\n}</code></pre>" },
    { n: 60, hot: true, q: "Program: Check prime number", a:
      "<pre><code>static boolean isPrime(int n) {\n  if (n &lt; 2) return false;\n  for (int i = 2; i * i &lt;= n; i++)   // √n check — say WHY: factors come in pairs\n    if (n % i == 0) return false;\n  return true;\n}</code></pre>" +
      "<p>Say the time complexity: <strong>O(√n)</strong>. Follow-up: primes in a range → Sieve of Eratosthenes.</p>" },
    { n: 61, q: "Program: Factorial (loop and recursion)", a:
      "<pre><code>static long factLoop(int n) {\n  long f = 1;\n  for (int i = 2; i &lt;= n; i++) f *= i;\n  return f;\n}\nstatic long factRec(int n) { return n &lt;= 1 ? 1 : n * factRec(n - 1); }</code></pre>" +
      "<p>Edge cases to mention: 0! = 1, negatives → error, large n → overflow (use long or BigInteger).</p>" },
    { n: 62, q: "Program: Check Armstrong number / palindrome number", a:
      "<pre><code>// Armstrong: 153 = 1³ + 5³ + 3³\nstatic boolean isArmstrong(int n) {\n  int sum = 0, temp = n;\n  while (temp &gt; 0) {\n    int d = temp % 10;\n    sum += d * d * d;   // generalize: d^digits\n    temp /= 10;\n  }\n  return sum == n;\n}\n\n// Palindrome number: 121\nstatic boolean isPalin(int n) {\n  int rev = 0, temp = n;\n  while (temp &gt; 0) { rev = rev * 10 + temp % 10; temp /= 10; }\n  return rev == n;\n}</code></pre>" },
    { n: 63, hot: true, q: "Program: Bubble sort (and know its complexity)", a:
      "<pre><code>static void bubbleSort(int[] a) {\n  for (int i = 0; i &lt; a.length - 1; i++) {\n    boolean swapped = false;\n    for (int j = 0; j &lt; a.length - 1 - i; j++)\n      if (a[j] &gt; a[j + 1]) {\n        int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;\n        swapped = true;\n      }\n    if (!swapped) break;   // already sorted — best case O(n)\n  }\n}</code></pre>" +
      "<p>Worst/avg O(n²), best O(n) with the swapped flag. Be ready to compare: selection sort (O(n²) always), insertion sort (good for small/nearly-sorted), merge sort (O(n log n) — know the divide &amp; conquer idea).</p>" },
    { n: 64, q: "Program: FizzBuzz", a:
      "<pre><code>for (int i = 1; i &lt;= 100; i++) {\n  if (i % 15 == 0) System.out.println(\"FizzBuzz\");\n  else if (i % 3 == 0) System.out.println(\"Fizz\");\n  else if (i % 5 == 0) System.out.println(\"Buzz\");\n  else System.out.println(i);\n}</code></pre>" +
      "<p>Classic asked to check basic loop + condition fluency. The <code>% 15</code> (or checking 3 before 5) ordering is the trap.</p>" },
    { n: 65, q: "Program: Swap two numbers without a third variable", a:
      "<pre><code>// Arithmetic\na = a + b;  b = a - b;  a = a - b;\n// XOR (integers only — mention overflow/0 caveats)\na = a ^ b;  b = a ^ b;  a = a ^ b;</code></pre>" +
      "<p>Say why XOR works and that for objects you still need a temp reference. Interviewers ask this to see operator fluency.</p>" },
    { n: 66, q: "Program: Print star patterns (pyramid)", a:
      "<pre><code>//     *\n//    ***\n//   *****\n//  *******\nfor (int i = 1; i &lt;= n; i++) {\n  for (int s = 0; s &lt; n - i; s++) System.out.print(\" \");\n  for (int s = 0; s &lt; 2 * i - 1; s++) System.out.print(\"*\");\n  System.out.println();\n}</code></pre>" +
      "<p>Know inverted pyramid, diamond, right-triangle variants too — same logic, different bounds.</p>" },
    { n: 67, q: "Program: GCD/HCF and LCM", a:
      "<pre><code>static int gcd(int a, int b) {\n  while (b != 0) { int t = b; b = a % b; a = t; }  // Euclid's algorithm\n  return a;\n}\nstatic int lcm(int a, int b) { return a / gcd(a, b) * b; } // divide first to avoid overflow</code></pre>" +
      "<p>Mention recursive version: <code>gcd(a,b) == 0 ? a : gcd(b, a%b)</code>. LCM formula: LCM(a,b) = (a×b)/HCF.</p>" },
    { n: 68, q: "Program: Binary search (and why sorted input matters)", a:
      "<pre><code>static int binarySearch(int[] a, int target) {\n  int lo = 0, hi = a.length - 1;\n  while (lo &lt;= hi) {\n    int mid = lo + (hi - lo) / 2;   // avoids overflow vs (lo+hi)/2\n    if (a[mid] == target) return mid;\n    else if (a[mid] &lt; target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}</code></pre>" +
      "<p>O(log n). Mention <code>Arrays.binarySearch()</code> and that the array <strong>must be sorted</strong>.</p>" },
    { n: 69, q: "Program: Count vowels, consonants, digits in a string", a:
      "<pre><code>static void countChars(String s) {\n  int v = 0, c = 0, d = 0;\n  for (char ch : s.toLowerCase().toCharArray()) {\n    if (Character.isDigit(ch)) d++;\n    else if (\"aeiou\".indexOf(ch) &gt;= 0) v++;\n    else if (Character.isLetter(ch)) c++;\n  }\n  System.out.println(\"Vowels:\" + v + \" Consonants:\" + c + \" Digits:\" + d);\n}</code></pre>" },
    { n: 70, q: "Program: Remove duplicates / first non-repeating character", a:
      "<pre><code>// Remove duplicates, keep order\nstatic String removeDup(String s) {\n  Set&lt;Character&gt; seen = new LinkedHashSet&lt;&gt;();\n  for (char ch : s.toCharArray()) seen.add(ch);\n  StringBuilder sb = new StringBuilder();\n  for (char ch : seen) sb.append(ch);\n  return sb.toString();\n}\n\n// First non-repeating character\nstatic Character firstUnique(String s) {\n  Map&lt;Character, Integer&gt; counts = new LinkedHashMap&lt;&gt;();\n  for (char ch : s.toCharArray()) counts.merge(ch, 1, Integer::sum);\n  for (var e : counts.entrySet())\n    if (e.getValue() == 1) return e.getKey();\n  return null;\n}</code></pre>" +
      "<p>LinkedHashMap/LinkedHashSet keep insertion order — say that explicitly, it's the differentiator interviewers listen for.</p>" }
  ]
});

window.SECTIONS.push({
  id: "process", short: "11. Process", title: "11. Interview Process & Strategy", tag: "Fresher drives",
  questions: [
    { n: 71, q: "What does the typical fresher interview process look like?", a:
      "<ol><li><strong>Online assessment:</strong> aptitude + Java MCQs + 1–2 coding problems (HackerRank/HackerEarth style).</li>" +
      "<li><strong>Technical Round 1:</strong> Core Java fundamentals, OOPs, strings, collections — often with live coding or output-prediction snippets.</li>" +
      "<li><strong>Technical Round 2:</strong> Java 8 coding, SQL, project walkthrough, frameworks if on your resume.</li>" +
      "<li><strong>HR round:</strong> communication, flexibility (relocation/onsite), salary expectations.</li></ol>" +
      "<p>Difficulty is generally <strong>easy–medium</strong>: fundamentals and confident narration matter more than deep architecture for freshers.</p>" },
    { n: 72, hot: true, q: "Company-wise focus areas — what does each company emphasize?", a:
      "<div class=\"company-grid\">" +
      "<div class=\"company-card\"><h3>TCS (NQT)</h3><p>Core Java fundamentals + aptitude first. Output-prediction snippets, HashMap/exception questions, SQL. Spring only if on resume.</p></div>" +
      "<div class=\"company-card\"><h3>Infosys (InfyTQ / HackWithInfy)</h3><p>Collections internals (HashMap, ConcurrentHashMap), multithreading (ExecutorService), Java 8 streams. Lateral rounds: Spring Boot + microservices.</p></div>" +
      "<div class=\"company-card\"><h3>Wipro (NLTH)</h3><p>Aptitude gate, then narrated fundamentals: == vs .equals(), collections, OOP, exceptions, REST basics. Clear spoken answers matter.</p></div>" +
      "<div class=\"company-card\"><h3>Accenture</h3><p>String immutability is a favourite, abstract vs interface, practical coding (reverse a string), exception handling with Spring context.</p></div>" +
      "<div class=\"company-card\"><h3>Cognizant (GenC)</h3><p>Strong on Core Java + SQL, OOP definitions with examples, basic coding programs, project explanation.</p></div>" +
      "<div class=\"company-card\"><h3>HCL / Tech Mahindra</h3><p>Mix of fundamentals + puzzle/aptitude rounds; Java basics, OOPs, simple programs, willingness to learn.</p></div>" +
      "</div>" },
    { n: 73, q: "What preparation strategy should I follow?", a:
      "<ol><li><strong>Weeks 1–2:</strong> Core Java fundamentals — OOPs, strings, exceptions, collections with internal working.</li>" +
      "<li><strong>Weeks 3–4:</strong> Java 8 (streams daily), multithreading basics, JVM fundamentals.</li>" +
      "<li><strong>Ongoing:</strong> write 2 programs daily by hand (no IDE first, then run them).</li>" +
      "<li><strong>Resume projects:</strong> be ready to draw the architecture and explain every line of your key module.</li>" +
      "<li><strong>SQL:</strong> practice 20 queries — joins, group by, second-highest variants.</li>" +
      "<li><strong>Mock interviews:</strong> narrate answers out loud — service-based panels heavily reward confident explanation.</li></ol>" +
      "<p>For experienced candidates (3+ yrs): add Spring Boot, REST security (JWT/OAuth2), microservices patterns, and system design basics.</p>" }
  ]
});

window.SECTIONS.push({
  id: "top5", short: "12. Top 5", title: "12. The Top 5 Must-Prep Questions", tag: "Guaranteed appearance",
  questions: [
    { n: 74, hot: true, q: "The 5 questions almost every service-based panel will ask", a:
      "<ol>" +
      "<li><strong>Internal working of HashMap</strong> — buckets, collision → linked list → treeify at 8, load factor 0.75, resize doubling. (See Q13)</li>" +
      "<li><strong>Java 8 Stream pipeline coding</strong> — grouping employees by department, second highest salary, character frequency. (See Q22)</li>" +
      "<li><strong>Abstract class vs Interface</strong> — with Java 8 default methods. (See Q3)</li>" +
      "<li><strong>String programs</strong> — reverse, palindrome, anagram, duplicate removal, first non-repeating character. (See Q12 &amp; Q70)</li>" +
      "<li><strong>Checked vs unchecked exceptions + thread creation</strong> — with Runnable preference. (See Q24 &amp; Q30)</li>" +
      "</ol>" +
      "<p>Mark these as mastered when you can explain each one <em>out loud in under 2 minutes with an example</em>. That's the bar service-based panels actually set.</p>" }
  ]
});