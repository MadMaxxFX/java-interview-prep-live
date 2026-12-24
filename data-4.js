window.SECTIONS = window.SECTIONS || [];
window.SECTIONS.push({
  id: "multithreading", short: "6. Multithreading", title: "6. Multithreading & Concurrency", tag: "Infosys/TCS lateral rounds",
  questions: [
    { n: 30, hot: true, q: "How do you create a thread? Which approach is preferred and why?", a:
      "<p>Three ways:</p><ol>" +
      "<li><strong>Extend Thread</strong> — override <code>run()</code>, call <code>start()</code>.</li>" +
      "<li><strong>Implement Runnable</strong> — pass to a Thread.</li>" +
      "<li><strong>Implement Callable + ExecutorService</strong> — returns a value via Future and can throw exceptions.</li></ol>" +
      "<pre><code>// Preferred: Runnable (composition over inheritance)\nThread t = new Thread(() -&gt; {\n  for (int i = 1; i &lt;= 5; i++) System.out.println(Thread.currentThread().getName() + \" \" + i);\n});\nt.start(); // NEVER call run() directly — it runs on the same thread!</code></pre>" +
      "<p><strong>Prefer Runnable:</strong> Java doesn't support multiple inheritance of classes — extending Thread blocks extending anything else; Runnable allows sharing the same task across multiple threads and separates task from runner.</p>" },
    { n: 31, hot: true, q: "What is the thread lifecycle (states)?", a:
      "<pre><code>NEW → Runnable → Running → Terminated\n              ↑↙\n     Waiting / Timed Waiting / Blocked</code></pre>" +
      "<ul><li><strong>New:</strong> object created, <code>start()</code> not yet called.</li>" +
      "<li><strong>Runnable:</strong> ready, waiting for CPU time slice.</li>" +
      "<li><strong>Running:</strong> executing its <code>run()</code>.</li>" +
      "<li><strong>Blocked:</strong> waiting for a monitor lock (synchronized) or I/O.</li>" +
      "<li><strong>Waiting:</strong> indefinitely via <code>wait()</code>/<code>join()</code>.</li>" +
      "<li><strong>Timed Waiting:</strong> via <code>sleep(100)</code>, <code>wait(100)</code>, <code>join(100)</code>.</li>" +
      "<li><strong>Terminated:</strong> run() finished.</li></ul>" +
      "<p><strong>sleep() vs wait():</strong> sleep is a Thread method, doesn't release locks, resumes after time; wait is an Object method, releases the lock, needs notify to resume.</p>" },
    { n: 32, hot: true, q: "What is the synchronized keyword? Method-level vs block-level lock.", a:
      "<p><code>synchronized</code> provides mutual exclusion using an object's intrinsic monitor (lock):</p>" +
      "<ul><li><strong>Instance method:</strong> locks <code>this</code>.</li>" +
      "<li><strong>Static method:</strong> locks the Class object.</li>" +
      "<li><strong>Block:</strong> <code>synchronized (lockObj) { ... }</code> — finer granularity, locks only the critical section, better concurrency.</li></ul>" +
      "<pre><code>public void deposit() {              // locks this\n  synchronized (this) { balance += 100; }\n}\npublic static void audit() {          // locks BankAccount.class\n  synchronized (BankAccount.class) { /* ... */ }\n}</code></pre>" +
      "<p>Locks are <strong>reentrant</strong> (same thread can reacquire). <code>synchronized</code> also guarantees visibility (happens-before). Prefer <code>ReentrantLock</code> when you need tryLock, timeouts, or fairness.</p>" },
    { n: 33, hot: true, q: "What does the volatile keyword do? Does it make code atomic?", a:
      "<p><code>volatile</code> guarantees <strong>visibility</strong>: a write by one thread is immediately visible to readers (value goes to main memory, no CPU-cache/register staleness) and prevents certain reorderings.</p>" +
      "<p>It does <strong>NOT</strong> guarantee atomicity: <code>count++</code> is read-modify-write (three steps) — two threads can still interleave and lose updates. Use <code>synchronized</code> or <code>AtomicInteger</code> (CAS) for counters.</p>" +
      "<pre><code>private volatile boolean running = true; // perfect use: status flag\nwhile (running) { work(); }             // another thread sets running = false</code></pre>" },
    { n: 34, hot: true, q: "Explain the producer–consumer problem. How do you avoid deadlock?", a:
      "<p><strong>Producer–consumer:</strong> shared bounded buffer; producers add, consumers remove; must coordinate so the buffer is never over/under-flowed.</p>" +
      "<pre><code>// Classic: wait/notify on a synchronized buffer\nsynchronized void produce(item x) {\n  while (count == capacity) wait();   // while, not if — spurious wakeups\n  buffer.add(x); count++; notifyAll();\n}\nsynchronized item consume() {\n  while (count == 0) wait();\n  item x = buffer.remove(); count--; notifyAll(); return x;\n}\n// Modern: use BlockingQueue — put() and take() handle coordination for you\nBlockingQueue&lt;Integer&gt; q = new ArrayBlockingQueue&lt;&gt;(10);</code></pre>" +
      "<p><strong>Deadlock:</strong> two threads each hold a lock the other needs (e.g., T1 holds A wants B; T2 holds B wants A). <strong>Prevention:</strong> acquire locks in a global fixed order, use <code>tryLock(timeout)</code>, keep critical sections small, avoid nested locks. Detect with jstack/thread dumps.</p>" },
    { n: 35, q: "What is ExecutorService? Why use thread pools?", a:
      "<p>Creating a thread per task is expensive (memory, context switching). A <strong>thread pool</strong> reuses a fixed set of worker threads from a queue of tasks.</p>" +
      "<pre><code>ExecutorService pool = Executors.newFixedThreadPool(4);\nFuture&lt;String&gt; f = pool.submit(() -&gt; \"result\");\nString value = f.get();          // blocks until done\npool.shutdown();                 // no new tasks; drains queue\npool.shutdownNow();              // attempts to cancel running tasks</code></pre>" +
      "<p>Factory methods: <code>newFixedThreadPool</code>, <code>newCachedThreadPool</code> (grows on demand), <code>newSingleThreadExecutor</code>, <code>newScheduledThreadPool</code> (delays/repeats), <code>newWorkStealingPool</code>. In production, build <code>ThreadPoolExecutor</code> directly to control queue size and rejection policy.</p>" },
    { n: 36, q: "Why are wait(), notify() and notifyAll() in the Object class, not Thread?", a:
      "<p>Because they operate on an object's <strong>monitor (intrinsic lock)</strong>, and every Java object has one — locks belong to objects, not threads. <code>wait()</code> makes the current thread release that object's lock and sleep until notified.</p>" +
      "<p>They must be called from inside a <code>synchronized</code> block/method on the same object, else <code>IllegalMonitorStateException</code>. <code>notify()</code> wakes one waiting thread (arbitrary); <code>notifyAll()</code> wakes all — prefer notifyAll to avoid missed wakeups. <code>sleep()</code> is different: it's a Thread method and does <strong>not</strong> release locks.</p>" }
  ]
});