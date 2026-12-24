window.SECTIONS = window.SECTIONS || [];
window.SECTIONS.push({
  id: "jvm", short: "7. JVM & Basics", title: "7. JVM & Java Fundamentals", tag: "Wipro NLTH favourite",
  questions: [
    { n: 37, hot: true, q: "What is the difference between JDK, JRE and JVM?", a:
      "<pre><code>JDK  = JRE + development tools (javac, jar, jdb, javadoc)\nJRE  = JVM + class libraries (runtime environment)\nJVM  = executes bytecode, platform-specific</code></pre>" +
      "<ul><li><strong>JVM:</strong> an abstract machine that reads <code>.class</code> bytecode and runs it — different per OS (that's how “Write Once, Run Anywhere” works, but the JVM itself is platform-dependent).</li>" +
      "<li><strong>JRE:</strong> what you need to <em>run</em> Java apps.</li>" +
      "<li><strong>JDK:</strong> what you need to <em>develop</em> (compile, debug, package) Java apps.</li></ul>" },
    { n: 38, hot: true, q: "What is stored in the Stack vs the Heap?", a:
      "<ul><li><strong>Heap:</strong> all object instances and arrays. Shared by all threads, managed by garbage collection.</li>" +
      "<li><strong>Stack:</strong> one per thread. Holds stack frames: local primitive variables and object <em>references</em>, plus method call info. Frames are popped automatically when methods return.</li></ul>" +
      "<p>Also: <strong>Metaspace</strong> (class metadata, replaced PermGen in Java 8), Program Counter register, native method stacks.</p>" +
      "<pre><code>Employee e = new Employee();\n// 'e' (reference) lives on the stack; the object lives on the heap.\n// e = null  → the heap object becomes eligible for GC (if unreferenced)</code></pre>" },
    { n: 39, q: "How does garbage collection work in Java?", a:
      "<p>GC automatically reclaims heap objects that are no longer reachable from <strong>GC roots</strong> (live stack frames, static fields). You never free memory manually.</p>" +
      "<ul><li><strong>Generational scheme:</strong> Young generation (Eden + 2 Survivor spaces — frequent minor GCs) → survivors promoted to Old generation → major/full GC when Old fills. Metaspace holds class metadata.</li>" +
      "<li><strong>Algorithms/collectors:</strong> Serial, Parallel (throughput), <strong>G1</strong> (default since Java 9 — region-based, balanced pauses), ZGC &amp; Shenandoah (low-pause, huge heaps).</li>" +
      "<li><code>System.gc()</code> is only a <em>suggestion</em>, never a guarantee.</li>" +
      "<li>An object is reclaimable when <code>equals()</code>-unreachable — e.g., set reference to null, out of scope, or via weak/soft references.</li></ul>" },
    { n: 40, q: "Why is main() static? What does void and String[] args mean?", a:
      "<ul><li><strong>static:</strong> the JVM calls <code>main</code> without creating an object of the class — static lets it invoke <code>main</code> via just the class name. If it weren't static, the JVM would need to instantiate the class first (whose constructor might do anything — chicken-and-egg problem).</li>" +
      "<li><strong>void:</strong> main returns nothing to the JVM.</li>" +
      "<li><strong>public:</strong> the JVM (outside the class) must be able to access it.</li>" +
      "<li><strong>String[] args:</strong> receives command-line arguments as strings.</li></ul>" +
      "<p>Signature is fixed: <code>public static void main(String[] args)</code>. A class can have multiple overloaded mains, but only this one is the entry point. Note: <code>System.out.println</code> inside a static context works because <code>System.out</code> is a static field.</p>" },
    { n: 41, q: "What is the static keyword? When is a static block executed?", a:
      "<ul><li><strong>static variable:</strong> one copy per class, shared by all instances (class-level state, e.g., counters, constants).</li>" +
      "<li><strong>static method:</strong> belongs to the class; called as <code>ClassName.method()</code>; can't use <code>this</code>/<code>super</code>, can only access static members directly.</li>" +
      "<li><strong>static block:</strong> runs <strong>once when the class is first loaded</strong>, before any constructor or main — used for heavy one-time initialization (loading drivers, config).</li></ul>" +
      "<pre><code>static { try { Class.forName(\"com.mysql.cj.jdbc.Driver\"); }\n         catch (ClassNotFoundException e) { e.printStackTrace(); } }</code></pre>" },
    { n: 42, q: "Explain wrapper classes and autoboxing. What is the Integer cache gotcha?", a:
      "<table><tr><th>Primitive</th><th>Wrapper</th></tr>" +
      "<tr><td>int</td><td>Integer</td></tr><tr><td>char</td><td>Character</td></tr>" +
      "<tr><td>byte</td><td>Byte</td></tr><tr><td>long</td><td>Long</td></tr>" +
      "<tr><td>short</td><td>Short</td></tr><tr><td>float</td><td>Float</td></tr>" +
      "<tr><td>double</td><td>Double</td></tr><tr><td>boolean</td><td>Boolean</td></tr></table>" +
      "<p><strong>Autoboxing</strong> = automatic primitive→wrapper conversion (<code>Integer x = 5;</code>); <strong>unboxing</strong> is the reverse (<code>int y = x;</code>). Needed because collections generics require objects.</p>" +
      "<p><strong>Gotcha:</strong> <code>Integer.valueOf()</code> caches values −128..127, so <code>valueOf(127) == valueOf(127)</code> is true but 128 gives false. Always use <code>.equals()</code> to compare wrapper objects.</p>" },
    { n: 43, q: "What is the difference between JDK 8's PermGen removal and Metaspace?", a:
      "<p>Before Java 8, class metadata lived in <strong>PermGen</strong> (a fixed-size part of the heap → frequent <code>OutOfMemoryError: PermGen space</code>). Java 8 removed PermGen and introduced <strong>Metaspace</strong>, which stores class metadata in <strong>native memory</strong> — it grows automatically with the OS memory (bounded by <code>-XX:MaxMetaspaceSize</code>).</p>" +
      "<p>Strings/interned strings also moved out of PermGen into the heap in Java 7+. Benefit: fewer OOM errors, easier tuning.</p>" },
    { n: 44, q: "What is JIT compilation? Class loading basics?", a:
      "<p>The JVM is a <strong>hybrid</strong>: it first interprets bytecode (fast startup), then the <strong>JIT (Just-In-Time) compiler</strong> compiles “hot” frequently-executed methods into native machine code and caches it (C1/C2 tiered compilation) — big speedups for long-running apps. Optimizations include method inlining and escape analysis.</p>" +
      "<p><strong>Class loading:</strong> Loading → Linking (verify, prepare with default values, resolve) → Initialization (static blocks/fields run). Done by class loaders: Bootstrap → Extension/Platform → Application → custom. Delegation model: each loader asks its parent first.</p>" }
  ]
});

window.SECTIONS.push({
  id: "spring", short: "8. Spring Boot", title: "8. Spring / Spring Boot & Microservices", tag: "Lateral hires 3+ yrs",
  questions: [
    { n: 45, hot: true, q: "What is Dependency Injection and IoC? What types of DI does Spring support?", a:
      "<p><strong>IoC (Inversion of Control):</strong> the Spring container creates objects (beans), wires their dependencies, and manages their lifecycle — control is “inverted” from your code to the container.</p>" +
      "<p><strong>DI:</strong> objects receive their dependencies from outside instead of creating them with <code>new</code>.</p>" +
      "<ul><li><strong>Constructor injection (preferred):</strong> dependencies explicit, enables final fields &amp; immutability, easy unit testing.</li>" +
      "<li><strong>Setter injection:</strong> good for optional dependencies.</li>" +
      "<li><strong>Field injection (@Autowired on field):</strong> concise but hides dependencies, blocks immutability — discouraged.</li></ul>" +
      "<pre><code>@Service\npublic class OrderService {\n  private final PaymentClient payment;\n  public OrderService(PaymentClient payment) { // constructor DI\n    this.payment = payment;\n  }\n}</code></pre>" },
    { n: 46, q: "What are Spring bean scopes? Name the common ones.", a:
      "<ul><li><strong>singleton</strong> (default): one instance per Spring container — not per JVM!</li>" +
      "<li><strong>prototype:</strong> a new instance every injection/lookup.</li>" +
      "<li><strong>request / session / application:</strong> web-scoped beans.</li></ul>" +
      "<p><strong>Classic bug:</strong> injecting a prototype bean into a singleton — the prototype is created once and reused forever. Fixes: <code>@Lookup</code> method injection or <code>ObjectFactory</code>/<code>Provider</code>. Thread-safety note: singleton beans must be stateless or externally synchronized.</p>" },
    { n: 47, hot: true, q: "Spring vs Spring Boot — what makes Boot different?", a:
      "<table><tr><th>Spring</th><th>Spring Boot</th></tr>" +
      "<tr><td>Framework; explicit config (XML or many @Configuration classes)</td><td>Built on Spring; <strong>auto-configuration</strong></td></tr>" +
      "<tr><td>Deploy WAR to external server</td><td><strong>Embedded</strong> Tomcat/Jetty — run as a JAR</td></tr>" +
      "<tr><td>Manual dependency management</td><td><strong>Starter</strong> dependencies (spring-boot-starter-web)</td></tr>" +
      "<tr><td>More boilerplate</td><td>Production-ready: actuator (health, metrics), info endpoints</td></tr></table>" +
      "<p>Auto-config: <code>@SpringBootApplication</code> = <code>@Configuration + @EnableAutoConfiguration + @ComponentScan</code>; classes on the classpath get beans configured automatically (e.g., H2 on classpath → in-memory DataSource), overridable via <code>application.properties</code>.</p>" },
    { n: 48, q: "What are Spring stereotypes? @Component vs @Service vs @Repository vs @Controller?", a:
      "<p>All four register a class as a bean via component scanning — they're specializations of <code>@Component</code>:</p>" +
      "<ul><li><strong>@Component:</strong> generic stereotype.</li>" +
      "<li><strong>@Service:</strong> business/service layer (semantic clarity).</li>" +
      "<li><strong>@Repository:</strong> DAO layer — adds automatic <strong>exception translation</strong> (Hibernate/JDBC exceptions → Spring's DataAccessException hierarchy).</li>" +
      "<li><strong>@Controller / @RestController:</strong> Spring MVC web layer; @RestController = @Controller + @ResponseBody (returns data, not views).</li></ul>" },
    { n: 49, hot: true, q: "How do you create a REST API in Spring Boot? Explain the Spring MVC flow.", a:
      "<pre><code>@RestController\n@RequestMapping(\"/api/employees\")\npublic class EmployeeController {\n  private final EmployeeService service;\n  public EmployeeController(EmployeeService s) { this.service = s; }\n\n  @GetMapping(\"/{id}\")\n  public ResponseEntity&lt;Employee&gt; get(@PathVariable Long id) {\n    return ResponseEntity.ok(service.find(id));\n  }\n\n  @PostMapping\n  public ResponseEntity&lt;Employee&gt; create(@Valid @RequestBody Employee e) {\n    return ResponseEntity.status(201).body(service.save(e));\n  }\n}</code></pre>" +
      "<p><strong>MVC flow:</strong> request → <code>DispatcherServlet</code> (front controller) → HandlerMapping picks the controller → Adapter invokes the handler (JSON binding via Jackson, <code>@RequestBody</code>/<code>@Valid</code>) → service → repository → <code>HttpMessageConverter</code> serializes the response → view/JSON returned.</p>" },
    { n: 50, q: "How do you handle exceptions globally in Spring Boot?", a:
      "<pre><code>@ControllerAdvice\npublic class GlobalExceptionHandler {\n  @ExceptionHandler(EmployeeNotFoundException.class)\n  @ResponseStatus(HttpStatus.NOT_FOUND)\n  public ErrorResponse handleNotFound(EmployeeNotFoundException ex) {\n    return new ErrorResponse(ex.getMessage(), Instant.now());\n  }\n  @ExceptionHandler(MethodArgumentNotValidException.class)\n  public Map&lt;String,String&gt; handleValidation(MethodArgumentNotValidException ex) {\n    Map&lt;String,String&gt; errors = new HashMap&lt;&gt;();\n    ex.getBindingResult().getFieldErrors()\n      .forEach(fe -&gt; errors.put(fe.getField(), fe.getDefaultMessage()));\n    return errors;\n  }\n}</code></pre>" +
      "<p><code>@ControllerAdvice</code> makes the class a global interceptor for <code>@ExceptionHandler</code> methods across all controllers — central, consistent error responses instead of try-catch everywhere.</p>" },
    { n: 51, q: "JPA/Hibernate basics: EntityManagerFactory vs EntityManager, @Transactional?", a:
      "<ul><li><strong>ORM:</strong> maps Java classes to DB tables, JPQL to SQL — removes boilerplate JDBC.</li>" +
      "<li><strong>EntityManagerFactory:</strong> heavy, thread-safe, created once per persistence unit (≈ Hibernate's SessionFactory).</li>" +
      "<li><strong>EntityManager:</strong> light, <em>not</em> thread-safe — one per transaction/request (≈ Hibernate Session). Operations: persist, merge, find, remove, createQuery.</li>" +
      "<li><strong>@Entity</strong> + @Id + @GeneratedValue map the class; relationships via @OneToMany/@ManyToOne.</li>" +
      "<li><strong>@Transactional:</strong> declarative transactions — Spring proxies the bean, begins/commits/rolls back automatically (rollback on unchecked exceptions by default; use <code>rollbackFor</code> for checked ones).</li></ul>" },
    { n: 52, q: "Microservices basics: what is it? How do you handle distributed transactions?", a:
      "<p><strong>Microservices:</strong> application as a suite of small, independently deployable services, each owning its data, communicating via lightweight mechanisms (REST/gRPC/messaging). vs Monolith: one deployable unit, shared DB.</p>" +
      "<p><strong>Key building blocks:</strong> API Gateway (routing, auth), Service Discovery (Eureka/Consul), Config Server, circuit breakers (Resilience4j), centralized logging/tracing.</p>" +
      "<p><strong>Distributed transactions:</strong> 2-phase commit is fragile across services. Preferred: <strong>Saga pattern</strong> — each service does a local transaction and publishes events; compensating transactions undo steps on failure (orchestration: a central coordinator; choreography: events between services). Also: idempotent APIs, outbox pattern.</p>" }
  ]
});