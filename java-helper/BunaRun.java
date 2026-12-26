// Buna Code's Java helper. CheerpJ runs this in the browser to compile and run a learner's program.
//
// In the browser, the app loads this jar once as a library and calls BunaRun.run(code) for every Run.
// The compiler stays loaded between runs, and everything happens in memory, which keeps runs fast.
// From a terminal (used by the lesson checker): java -cp bunarun.jar BunaRun <source file> <result file>
//
// run() compiles the source (which must contain "public class Main"), runs Main.main, and returns
// a first line "O" (ran), "E" (compile error) or "X" (crashed), then the output.
// For "X", the output and the error message are separated by a \u0001 character.
// Build: javac --release 11 -d out BunaRun.java && jar cfe bunarun-N.jar BunaRun -C out .
// Use the next number N each time (and update JAVA_JAR in runner.js), so browsers don't keep an old cached copy.
import javax.tools.*;
import java.io.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class BunaRun {
    private static final List<String> OPTIONS = Arrays.asList(
            "-nowarn", "-Xlint:none", "-proc:none", "-implicit:none", "-g:source,lines", "-encoding", "UTF-8");
    private static JavaCompiler compiler;
    private static StandardJavaFileManager standard;

    public static void main(String[] args) throws Exception {
        String source = new String(Files.readAllBytes(Paths.get(args[0])), StandardCharsets.UTF_8);
        Files.write(Paths.get(args[1]), run(source).getBytes(StandardCharsets.UTF_8));
    }

    /** Compiles and runs one program. Called from JavaScript through CheerpJ's library mode. */
    public static synchronized String run(String source) {
        try {
            return compileAndRun(source);
        } catch (Throwable t) {
            return "E\nSomething went wrong inside the Java runner: " + t;
        }
    }

    private static String compileAndRun(String source) throws Exception {
        if (compiler == null) {
            compiler = ToolProvider.getSystemJavaCompiler();
            if (compiler == null) return "E\nThe Java compiler isn't available in this browser.";
            standard = compiler.getStandardFileManager(null, Locale.ENGLISH, StandardCharsets.UTF_8);
        }
        DiagnosticCollector<JavaFileObject> diags = new DiagnosticCollector<>();
        MemoryFiles files = new MemoryFiles(standard);
        boolean ok = compiler.getTask(null, files, diags, OPTIONS, null,
                Collections.singletonList(new Source(source))).call();
        if (!ok) {
            StringBuilder sb = new StringBuilder();
            for (Diagnostic<? extends JavaFileObject> d : diags.getDiagnostics()) {
                if (d.getKind() != Diagnostic.Kind.ERROR) continue;
                if (sb.length() > 0) sb.append('\n');
                sb.append("Line ").append(d.getLineNumber()).append(": ").append(d.getMessage(Locale.ENGLISH));
            }
            return "E\n" + (sb.length() > 0 ? sb.toString() : "Your code didn't compile.");
        }

        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        PrintStream capture = new PrintStream(buf, true, "UTF-8");
        PrintStream oldOut = System.out, oldErr = System.err;
        String error = null;
        System.setOut(capture);
        System.setErr(capture);
        try {
            Class<?> main = new MemoryLoader(files.classes).loadClass("Main");
            main.getMethod("main", String[].class).invoke(null, (Object) new String[0]);
        } catch (ClassNotFoundException e) {
            error = "Your program needs a class called Main: public class Main { ... }";
        } catch (NoSuchMethodException e) {
            error = "Main needs this method: public static void main(String[] args)";
        } catch (java.lang.reflect.InvocationTargetException e) {
            Throwable t = e.getCause() != null ? e.getCause() : e;
            StringBuilder sb = new StringBuilder(t.getClass().getName().replace("java.lang.", ""));
            if (t.getMessage() != null) sb.append(": ").append(t.getMessage());
            for (StackTraceElement el : t.getStackTrace()) {
                if ("Main.java".equals(el.getFileName())) { sb.append(" (line ").append(el.getLineNumber()).append(')'); break; }
            }
            error = sb.toString();
        } finally {
            capture.flush();
            System.setOut(oldOut);
            System.setErr(oldErr);
        }
        String out = new String(buf.toByteArray(), StandardCharsets.UTF_8);
        return error == null ? "O\n" + out : "X\n" + out + "\u0001" + error;
    }

    /** The learner's code, as an in-memory Main.java. */
    private static final class Source extends SimpleJavaFileObject {
        private final String code;
        Source(String code) { super(URI.create("string:///Main.java"), Kind.SOURCE); this.code = code; }
        @Override public CharSequence getCharContent(boolean ignoreErrors) { return code; }
    }

    /** Keeps compiled classes in memory instead of writing them to disk. */
    private static final class MemoryFiles extends ForwardingJavaFileManager<StandardJavaFileManager> {
        final Map<String, ByteArrayOutputStream> classes = new HashMap<>();
        MemoryFiles(StandardJavaFileManager fm) { super(fm); }
        @Override public JavaFileObject getJavaFileForOutput(Location location, String className, JavaFileObject.Kind kind, FileObject sibling) {
            return new SimpleJavaFileObject(URI.create("mem:///" + className.replace('.', '/') + kind.extension), kind) {
                @Override public OutputStream openOutputStream() {
                    ByteArrayOutputStream b = new ByteArrayOutputStream();
                    classes.put(className, b);
                    return b;
                }
            };
        }
        @Override public void close() { } // keep the shared file manager open for the next run
    }

    private static final class MemoryLoader extends ClassLoader {
        private final Map<String, ByteArrayOutputStream> classes;
        MemoryLoader(Map<String, ByteArrayOutputStream> classes) { super(BunaRun.class.getClassLoader()); this.classes = classes; }
        @Override protected Class<?> findClass(String name) throws ClassNotFoundException {
            ByteArrayOutputStream b = classes.get(name);
            if (b == null) throw new ClassNotFoundException(name);
            byte[] bytes = b.toByteArray();
            return defineClass(name, bytes, 0, bytes.length);
        }
    }
}
