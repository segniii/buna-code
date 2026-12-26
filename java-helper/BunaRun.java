// Buna Code's Java helper. CheerpJ runs this in the browser to compile and run a learner's program.
//   java BunaRun <source file> <result file> <class folder>
// It compiles the source (which must contain "public class Main"), runs Main.main, and writes the
// result file: a first line "O" (ran), "E" (compile error) or "X" (crashed), then the output.
// For "X", the output and the error message are separated by a \u0001 character.
// Build: javac --release 11 -d out BunaRun.java && jar cfe bunarun.jar BunaRun -C out .
import javax.tools.*;
import java.io.*;
import java.net.URL;
import java.net.URLClassLoader;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class BunaRun {
    public static void main(String[] args) throws Exception {
        String source = new String(Files.readAllBytes(Paths.get(args[0])), StandardCharsets.UTF_8);
        Path result = Paths.get(args[1]);
        Path dir = Paths.get(args[2]);
        Files.createDirectories(dir);

        JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
        if (compiler == null) { write(result, "E", "The Java compiler isn't available in this browser."); return; }
        Path file = dir.resolve("Main.java");
        Files.write(file, source.getBytes(StandardCharsets.UTF_8));
        DiagnosticCollector<JavaFileObject> diags = new DiagnosticCollector<>();
        try (StandardJavaFileManager fm = compiler.getStandardFileManager(diags, Locale.ENGLISH, StandardCharsets.UTF_8)) {
            boolean ok = compiler.getTask(null, fm, diags,
                    Arrays.asList("-d", dir.toString(), "-nowarn", "-Xlint:none", "-proc:none", "-implicit:none", "-g:source,lines", "-encoding", "UTF-8"),
                    null, fm.getJavaFileObjects(file.toFile())).call();
            if (!ok) {
                StringBuilder sb = new StringBuilder();
                for (Diagnostic<? extends JavaFileObject> d : diags.getDiagnostics()) {
                    if (d.getKind() != Diagnostic.Kind.ERROR) continue;
                    if (sb.length() > 0) sb.append('\n');
                    sb.append("Line ").append(d.getLineNumber()).append(": ").append(d.getMessage(Locale.ENGLISH));
                }
                write(result, "E", sb.length() > 0 ? sb.toString() : "Your code didn't compile.");
                return;
            }
        }

        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        PrintStream capture = new PrintStream(buf, true, "UTF-8");
        PrintStream oldOut = System.out, oldErr = System.err;
        String error = null;
        System.setOut(capture);
        System.setErr(capture);
        try (URLClassLoader loader = new URLClassLoader(new URL[]{dir.toUri().toURL()}, BunaRun.class.getClassLoader())) {
            Class<?> main = loader.loadClass("Main");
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
        if (error == null) write(result, "O", out);
        else write(result, "X", out + "\u0001" + error);
    }

    private static void write(Path result, String kind, String body) throws IOException {
        Files.write(result, (kind + "\n" + body).getBytes(StandardCharsets.UTF_8));
    }
}
