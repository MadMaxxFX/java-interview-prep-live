window.SECTIONS = window.SECTIONS || [];
window.SECTIONS.push({
  id: "oop", short: "1. OOPs", title: "1. OOPs Concepts", tag: "Asked in ~every round",
  questions: [
    { n: 1, hot: true, q: "What are the four pillars of Object-Oriented Programming?", a:
      "<p>The four pillars are:</p><ul>" +
      "<li><strong>Encapsulation</strong> — wrapping data (variables) and code (methods) into a single unit (class) and restricting direct access using access modifiers. Example: <code>private</code> fields with public getters/setters in a <code>BankAccount</code> class.</li>" +
      "<li><strong>Inheritance</strong> — a child class acquiring the properties and behaviours of a parent class using <code>extends</code>. Promotes code reuse. Example: <code>SavingsAccount extends BankAccount</code>.</li>" +
      "<li><strong>Polymorphism</strong> — one interface, many forms. Method overloading (compile-time) and method overriding (runtime) are the classic examples.</li>" +
      "<li><strong>Abstraction</strong> — hiding implementation details and showing only functionality. Achieved via abstract classes and interfaces.</li></ul>" +
      "<p><em>Tip: always follow each definition with a real-life example — interviewers love that.</em></p>" },
    { n: 2, hot: true, q: "What is the difference between method overloading and method overriding?", a:
      "<table><tr><th>Overloading</th><th>Overriding</th></tr>" +
      "<tr><td>Same class, same method name, <strong>different parameters</strong></td><td>Parent &amp; child class, <strong>same signature</strong></td></tr>" +
      "<tr><td>Compile-time (static) polymorphism</td><td>Runtime (dynamic) polymorphism</td></tr>" +
      "<tr><td>Resolved by the compiler</td><td>Resolved by the JVM at runtime</td></tr>" +
      "<tr><td>Return type can differ</td><td>Return type must be same or covariant</td></tr></table>" +
      "<pre><code>// Overloading\nclass MathOps {\n  int sum(int a, int b) { return a + b; }\n  double sum(double a, double b) { return a + b; }\n}\n\n// Overriding\nclass Animal { void speak() { System.out.println(\"Animal sound\"); } }\nclass Dog extends Animal {\n  @Override void speak() { System.out.println(\"Bark\"); }\n}</code></pre>" },
    { n: 3, hot: true, q: "What is the difference between an abstract class and an interface?", a:
      "<ul><li>An <strong>abstract class</strong> can have both abstract and concrete methods, instance state (fields), and constructors. A class extends it with <code>extends</code> (single inheritance).</li>" +
      "<li>An <strong>interface</strong> is a contract. Pre-Java 8 it only had abstract methods and constants; since Java 8 it can also have <code>default</code> and <code>static</code> (and private) methods. A class implements it with <code>implements</code> (multiple interfaces allowed).</li>" +
      "<li>Use an abstract class for a partial implementation with shared state (e.g., an abstract base service); use an interface for capabilities/contracts (e.g., <code>Runnable</code>, <code>Comparable</code>).</li></ul>" +
      "<pre><code>abstract class AbstractService {\n  protected String name; // state allowed\n  AbstractService(String n) { name = n; }\n  abstract void process();\n  void log() { System.out.println(\"logging: \" + name); } // concrete\n}\n\ninterface Payable {\n  double payAmount();\n  default void receipt() { System.out.println(\"Receipt generated\"); } // Java 8+\n}</code></pre>" },
    { n: 4, q: "What is inheritance? What types of inheritance does Java support?", a:
      "<p>Inheritance lets one class acquire the fields and methods of another, giving code reuse and an IS-A relationship.</p><ul>" +
      "<li><strong>Single:</strong> B extends A</li><li><strong>Multilevel:</strong> C extends B extends A</li>" +
      "<li><strong>Hierarchical:</strong> B and C both extend A</li>" +
      "<li><strong>Multiple:</strong> NOT supported with classes (diamond problem — ambiguity of two parent implementations), but achieved via multiple interfaces.</li></ul>" +
      "<p>Java doesn't support hybrid/multiple inheritance with classes to avoid ambiguity and complexity. Constructors are not inherited; <code>super()</code> calls the parent constructor.</p>" },
    { n: 5, q: "What is polymorphism? How is it achieved in Java?", a:
      "<p>Polymorphism means “one interface, many implementations”. Two kinds:</p><ul>" +
      "<li><strong>Static / compile-time:</strong> method overloading — the compiler picks the right method from the argument list.</li>" +
      "<li><strong>Dynamic / runtime:</strong> method overriding — the JVM picks the child's implementation based on the actual object, via dynamic method dispatch.</li></ul>" +
      "<pre><code>Animal a = new Dog(); // upcasting\na.speak();            // calls Dog's version at runtime\na = new Cat();\na.speak();            // calls Cat's version</code></pre>" },
    { n: 6, q: "What is encapsulation? Give a real-life example.", a:
      "<p>Encapsulation is the bundling of data and methods into a single unit while hiding internal state behind controlled access (getters/setters). It protects data from unintended modification.</p>" +
      "<pre><code>public class BankAccount {\n  private double balance; // hidden state\n\n  public double getBalance() { return balance; }\n\n  public void deposit(double amt) {\n    if (amt &gt; 0) balance += amt; // validation inside\n  }\n}</code></pre>" +
      "<p>Real-life example: an ATM machine — you interact through buttons (methods) without touching the internal cash logic. A car — you drive with a steering wheel without accessing the engine internals.</p>" },
    { n: 7, q: "What is a constructor? What types are there? Can constructors be inherited?", a:
      "<p>A constructor is a special member invoked when an object is created. It has the same name as the class and <strong>no return type</strong>. Types:</p><ul>" +
      "<li><strong>Default (no-arg):</strong> provided by the compiler only if you declare no constructor.</li>" +
      "<li><strong>Parameterized:</strong> accepts arguments to initialize fields.</li>" +
      "<li><strong>Copy:</strong> Java has no built-in copy constructor; you write one manually or use <code>clone()</code>.</li></ul>" +
      "<ul><li><code>this(...)</code> chains to another constructor of the same class — must be the <strong>first statement</strong>.</li>" +
      "<li><code>super(...)</code> calls the parent constructor — also must be first.</li>" +
      "<li>A <strong>private constructor</strong> prevents instantiation (utility classes, singletons).</li>" +
      "<li>Constructors are <strong>not inherited</strong>, but a subclass constructor can call the parent's with <code>super()</code>.</li></ul>" }
  ]
});