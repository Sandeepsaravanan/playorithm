/* Playorithm: Java Fundamentals, Phase 2 topics (2.1 to 2.11): Strings and Arrays. */
J('2.1',{lv:'Beginner',min:8,def:'A String is an object that holds text. Strings are immutable (they never change), and Java keeps literals in a shared String pool.',
what:['<code>String</code> is a class, not a primitive. You can create one with a literal (<code>"java"</code>) or with <code>new String("java")</code>.','<b>Immutable</b> means every “change” makes a new String. <code>s.toUpperCase()</code> returns a new String and leaves <code>s</code> as it was.','The <b>String pool</b> is an area of the heap where literals are stored once. Two equal literals share one object, which saves memory.'],
why:['Immutability makes Strings safe to share between threads and safe to use as HashMap keys','The pool saves memory when the same text appears many times','Text is in almost every program: names, messages, JSON, SQL'],apps:['Customer names, IDs and addresses','Building messages and log lines','Keys in maps and caches','Parsing text from files and APIs'],
syn:{c:`String a = "java";                 // literal: stored in the pool
String b = new String("java");     // always a new object on the heap
String c = b.intern();             // the pooled version of the same text
String s = "Hello";
s = s.toUpperCase();               // a new String; you must assign it`,n:['Prefer literals. Use <code>new String(...)</code> only when you really need a separate object']},
use:['Create Strings with literals','Remember that methods return a new String, so assign the result','Compare content with <code>equals()</code>, not <code>==</code>'],
smp:{c:`public class StringPool {
    public static void main(String[] args) {
        String a = "java";
        String b = "java";                  // same pooled object
        String c = new String("java");      // a new object
        System.out.println(a == b);
        System.out.println(a == c);
        System.out.println(a.equals(c));
        String d = c.intern();              // the pooled version
        System.out.println(a == d);

        String s = "Hello";
        s.toUpperCase();                    // the result is thrown away
        System.out.println(s);
        s = s.toUpperCase();
        System.out.println(s);
    }
}`,o:`true
false
true
true
Hello
HELLO`,x:'<code>a == b</code> is true only because both literals share one pooled object. Do not depend on this in real code.'},
real:'A loan system reads the text “APPROVED” from thousands of database rows. Because the same status text is repeated, sharing helps. And because Strings are immutable, a status String can be used safely as a key in a map from many threads.',demo:4,demoNote:'See which variable points to which object.',
bad:['Calling <code>s.toUpperCase()</code> and ignoring the returned value','Comparing Strings with <code>==</code>','Building a long String in a loop with <code>+</code> (use StringBuilder)','Assuming a String can be changed in place'],tip:['Always compare with <code>equals()</code>, and put the literal first to avoid null errors: <code>"yes".equals(input)</code>','Use text blocks (<code>"""</code>) for multi-line text from Java 15'],
iq:[['Why is String immutable in Java?','For safety and performance: it can be shared between threads, cached in the pool, and used as a reliable map key, and its hash code can be cached.'],['What does intern() do?','It returns the pooled String with the same content, adding it to the pool if needed.']],
qz:[['What does String s = "Hi"; s.toUpperCase(); leave s as?',['"Hi"','"HI"','null'],0,'The method returns a new String. s is unchanged.'],['Where do string literals live?',['In the String pool','On the stack','In the compiler only'],0,'Literals are pooled and shared.'],['Which creates a new object every time?',['new String("java")','"java"','"ja" + "va" (constants)'],0,'new always allocates a new object.']],
tr:{q:'Show that <code>String s = "abc"; s.concat("def");</code> does not change <code>s</code>, and fix it.',a:`public class Immutable {
    public static void main(String[] args) {
        String s = "abc";
        s.concat("def");
        System.out.println(s);      // abc
        s = s.concat("def");
        System.out.println(s);      // abcdef
    }
}`,o:`abc
abcdef`},key:['Strings are immutable objects','Literals share one pooled object','Assign the result of String methods'],rel:['2.2','2.4','1.15']});
J('2.2',{lv:'Beginner',min:6,def:'Use equals() to compare the text of two Strings. The == operator compares whether they are the very same object.',
what:['<code>==</code> compares references (are they the same object?). <code>equals()</code> compares the characters. <code>equalsIgnoreCase()</code> ignores upper and lower case.','<code>compareTo()</code> compares two Strings alphabetically and returns a negative number, zero or a positive number.'],
why:['It is one of the most common Java bugs and interview questions','Sorting and searching need an order, which compareTo provides'],apps:['Checking a status such as "APPROVED"','Sorting names','Validating user input'],
syn:{c:`a.equals(b)               // same text?
a.equalsIgnoreCase(b)     // same text, ignoring case
a.compareTo(b)            // < 0, 0 or > 0 (alphabetical order)
"yes".equals(input)       // safe even when input is null`,n:['<code>compareTo</code> returns the difference of the first different characters, or the difference in length']},
use:['Use <code>equals</code> for content','Put the known literal on the left to avoid <code>NullPointerException</code>','Use <code>compareTo</code> to sort'],
smp:{c:`public class CompareStrings {
    public static void main(String[] args) {
        String x = new String("loan"), y = new String("loan");
        System.out.println(x == y);
        System.out.println(x.equals(y));
        System.out.println("LOAN".equalsIgnoreCase(x));
        System.out.println("apple".compareTo("banana"));
        System.out.println("b".compareTo("a"));
        System.out.println("abc".compareTo("abc"));
        String input = null;
        System.out.println("yes".equals(input));   // no exception
    }
}`,o:`false
true
true
-1
1
0
false`},
real:'A login form checks whether the role text is “ADMIN”. Writing <code>role.equals("ADMIN")</code> crashes when <code>role</code> is null. Writing <code>"ADMIN".equals(role)</code> simply returns false.',
bad:['Using <code>==</code> on Strings','Calling <code>equals</code> on a variable that may be null','Assuming compareTo returns exactly -1 or 1 (it can be any negative or positive number)'],tip:['Put the literal first: <code>"ADMIN".equals(role)</code>','Use <code>Objects.equals(a, b)</code> when both may be null'],
iq:[['Difference between == and equals() for Strings?','<code>==</code> compares references. <code>equals()</code> compares the character content.'],['What does compareTo return?','A negative number if the first String comes before the second, 0 if equal, and a positive number if it comes after.']],
qz:[['Which compares the text of two Strings?',['equals()','==','=' ],0,'equals compares content.'],['What does "abc".compareTo("abc") return?',['0','1','true'],0,'Equal Strings give 0.'],['Which is null-safe?',['"yes".equals(input)','input.equals("yes")','input == "yes"'],0,'The literal is never null.']],
tr:{q:'Read a possibly-null status and print “Open” when it equals “OPEN” in any case.',a:`public class Status {
    public static void main(String[] args) {
        String status = "open";
        if ("OPEN".equalsIgnoreCase(status)) System.out.println("Open");
    }
}`,o:'Open'},key:['== compares references, equals compares content','Literal first avoids null errors','compareTo gives alphabetical order'],rel:['2.1','2.3']});
J('2.3',{lv:'Beginner',min:9,def:'The String class has many methods for finding, cutting, replacing, splitting and cleaning text.',
what:['Remember that every method returns a <b>new</b> String. Indexes start at 0, and in <code>substring(start, end)</code> the end index is <b>excluded</b>.','Common groups: size and access (<code>length</code>, <code>charAt</code>, <code>isEmpty</code>, <code>isBlank</code>), search (<code>indexOf</code>, <code>contains</code>, <code>startsWith</code>), change (<code>replace</code>, <code>toUpperCase</code>, <code>trim</code>, <code>strip</code>), split and join.'],
why:['Almost all text handling uses these methods','Knowing them avoids writing loops by hand'],apps:['Cleaning user input (trim, case)','Parsing CSV or IDs such as "LN-2024-001"','Building messages'],
syn:{c:`s.length()                 // number of characters
s.charAt(0)                // first character
s.substring(2, 5)          // characters 2, 3 and 4
s.indexOf("-")             // position of the first "-", or -1
s.contains("2024")         // true or false
s.replace("-", "_")        // replace all occurrences
s.split("-")               // String[] of the parts
String.join(",", parts)    // glue parts together
s.trim()                   // remove spaces at both ends (strip() also handles Unicode spaces)
s.isBlank()                // empty or only spaces (Java 11+)`},
use:['Check for null before calling methods','Remember the end index of substring is excluded','Assign the result: <code>s = s.trim();</code>'],
smp:{c:`public class StringMethods {
    public static void main(String[] args) {
        String s = "  Loan-Approved-2024  ";
        String t = s.trim();
        System.out.println(t.length());
        System.out.println(t.charAt(0));
        System.out.println(t.substring(5, 13));
        System.out.println(t.indexOf("-"));
        System.out.println(t.contains("2024"));
        System.out.println(t.replace("-", "_"));
        String[] parts = t.split("-");
        System.out.println(parts.length + " " + parts[1]);
        System.out.println(String.join(",", parts));
        System.out.println("   ".isBlank());
        System.out.println(t.toUpperCase());
    }
}`,o:`18
L
Approved
4
true
Loan_Approved_2024
3 Approved
Loan,Approved,2024
true
LOAN-APPROVED-2024`},
real:'Loan numbers look like “LN-2024-00123”. The code splits on “-”, reads the year from the second part and the running number from the third. User input is always trimmed first, so a stray space does not break the lookup.',
bad:['Calling methods on a null String','Forgetting that <code>substring</code> excludes the end index','Using <code>split(".")</code> (the dot is a regex wildcard; use <code>split("\\\\.")</code>)','Expecting <code>replace</code> to change the original String'],tip:['Use <code>isBlank()</code> instead of <code>trim().isEmpty()</code>','Use <code>String.format</code> or text blocks for readable messages'],
iq:[['What is the difference between trim() and strip()?','<code>trim()</code> removes characters up to a space (code 32). <code>strip()</code> (Java 11) removes all Unicode white space.'],['What does indexOf return when the text is not found?','-1.']],
qz:[['What does "Java".substring(1, 3) return?',['"av"','"ava"','"Ja"'],0,'The start is included and the end is excluded.'],['What does "a-b".split("-").length return?',['2','1','3'],0,'The parts are "a" and "b".'],['Does replace() change the original String?',['No, it returns a new one','Yes','Only if it is a literal'],0,'Strings are immutable.']],
tr:{q:'Clean the text <code>"  rAVI kUMAR  "</code> into <code>"Ravi Kumar"</code> (trim, then capitalise each word).',h:'Split on a space, then fix each part using substring and toUpperCase/toLowerCase.',a:`public class Clean {
    public static void main(String[] args) {
        String[] w = "  rAVI kUMAR  ".trim().toLowerCase().split(" ");
        StringBuilder sb = new StringBuilder();
        for (String p : w) {
            sb.append(Character.toUpperCase(p.charAt(0))).append(p.substring(1)).append(' ');
        }
        System.out.println(sb.toString().trim());
    }
}`,o:'Ravi Kumar'},key:['Every method returns a new String','substring excludes the end index','trim, split and join clean and parse text'],rel:['2.1','2.4','2.5']});
J('2.4',{lv:'Beginner',min:7,def:'String is immutable. StringBuilder and StringBuffer are mutable text buffers that let you change text in place. StringBuilder is faster and StringBuffer is thread-safe.',
what:['Joining Strings with <code>+</code> in a loop creates a new String every time, which is slow for large loops.','<code>StringBuilder</code> keeps one growing buffer: <code>append</code>, <code>insert</code>, <code>delete</code> and <code>reverse</code> change it in place. <code>StringBuffer</code> is the older, synchronized version.'],
tbl:{h:['','String','StringBuilder','StringBuffer'],r:[['Can it change?','No (immutable)','Yes','Yes'],['Thread-safe?','Yes (immutable)','No','Yes (synchronized)'],['Speed for many changes','Slow','Fastest','Slower than StringBuilder'],['Use when','Text rarely changes','Building text in one thread','Rare: shared between threads']]},
why:['Faster and uses less memory when building text step by step','Gives handy editing methods such as <code>reverse</code> and <code>insert</code>'],apps:['Building CSV lines, reports and SQL text','Reversing or editing text','Any loop that adds to a text'],
syn:{c:`StringBuilder sb = new StringBuilder();
sb.append("Loan").append(' ').append(42);   // chaining
sb.insert(0, "[").append("]");
sb.reverse();
sb.deleteCharAt(0);
sb.setLength(sb.length() - 1);              // cut the last character
String result = sb.toString();`},
use:['Create one StringBuilder before the loop','Append inside the loop','Call <code>toString()</code> at the end'],
smp:{c:`public class Builders {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 5; i++) sb.append(i).append(',');
        sb.setLength(sb.length() - 1);           // remove the last comma
        System.out.println(sb);
        sb.insert(0, "[").append("]");
        System.out.println(sb);
        System.out.println(new StringBuilder("loan").reverse());
        sb.deleteCharAt(1);
        System.out.println(sb);
    }
}`,o:`1,2,3,4,5
[1,2,3,4,5]
naol
[,2,3,4,5]`},
real:'A report job writes 100,000 CSV lines. Using <code>line = line + value</code> in a loop copies the growing text each time and takes far longer. One <code>StringBuilder</code> per file keeps it fast.',
bad:['Using <code>+=</code> on a String inside a big loop','Sharing a StringBuilder between threads without protection','Forgetting <code>toString()</code> when a String is needed','Using StringBuffer by habit when no thread sharing exists'],tip:['Use StringBuilder by default','The compiler already optimises simple <code>a + b + c</code> in one statement'],
iq:[['Why is StringBuilder faster than String concatenation in a loop?','It changes one buffer, while each <code>+</code> on a String creates a new String and copies the old text.'],['StringBuilder vs StringBuffer?','Both are mutable. StringBuffer’s methods are synchronized (thread-safe but slower). StringBuilder is not synchronized and is preferred in a single thread.']],
qz:[['Which is mutable?',['StringBuilder','String','Integer'],0,'StringBuilder changes in place.'],['Which is thread-safe?',['StringBuffer','StringBuilder','Neither'],0,'StringBuffer is synchronized.'],['Which method reverses the text?',['reverse()','flip()','invert()'],0,'StringBuilder has reverse().']],
tr:{q:'Build the text <code>1-2-3-4-5</code> using a StringBuilder in a loop.',a:`public class Dashes {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 5; i++) {
            if (i > 1) sb.append('-');
            sb.append(i);
        }
        System.out.println(sb);
    }
}`,o:'1-2-3-4-5'},key:['String is immutable, builders are mutable','Use StringBuilder for loops','StringBuffer is the synchronized version'],rel:['2.1','2.3']});
J('2.5',{lv:'Beginner',min:9,def:'A handful of small text problems (reverse, palindrome, character count, duplicates) appear again and again in real code and in interviews.',
what:['Each problem is solved by combining a few methods you already know: <code>charAt</code>, <code>toCharArray</code>, <code>StringBuilder</code> and a collection such as <code>Map</code> or <code>Set</code>.','Think in three steps: clean the input, loop over the characters, build the answer.'],
why:['They train you to move between Strings, arrays and collections','Many real tasks are variations: validating input, counting words, de-duplicating IDs'],apps:['Validating that an ID or code reads the same both ways','Counting how often each word or letter occurs','Removing repeated entries from a text'],
syn:{c:`new StringBuilder(s).reverse().toString()          // reverse
s.toLowerCase().replaceAll("[^a-z0-9]", "")        // keep letters and digits
for (char ch : s.toCharArray()) { ... }            // visit each character
map.merge(ch, 1, Integer::sum);                    // count occurrences
LinkedHashSet<Character> seen = new LinkedHashSet<>();   // unique, in order`},
use:['Clean the text first (case, spaces, symbols)','Choose a helper structure: Map to count, Set for unique','Return a new String'],
smp:{c:`import java.util.*;

public class StringProblems {
    static String reverse(String s) { return new StringBuilder(s).reverse().toString(); }

    static boolean isPalindrome(String s) {
        String c = s.toLowerCase().replaceAll("[^a-z0-9]", "");
        return c.equals(reverse(c));
    }
    static Map<Character, Integer> count(String s) {
        Map<Character, Integer> m = new TreeMap<>();
        for (char ch : s.toCharArray()) m.merge(ch, 1, Integer::sum);
        return m;
    }
    static String removeDuplicates(String s) {
        Set<Character> seen = new LinkedHashSet<>();
        for (char ch : s.toCharArray()) seen.add(ch);
        StringBuilder sb = new StringBuilder();
        for (char ch : seen) sb.append(ch);
        return sb.toString();
    }
    public static void main(String[] args) {
        System.out.println(reverse("Java"));
        System.out.println(isPalindrome("A man, a plan, a canal: Panama"));
        System.out.println(count("banana"));
        System.out.println(removeDuplicates("programming"));
    }
}`,o:`avaJ
true
{a=3, b=1, n=2}
progamin`},
real:'A document upload service must reject duplicate tags such as “kyc, kyc, id”. It splits the text, keeps only the first occurrence of each tag using a <code>LinkedHashSet</code>, and rejoins them. The same idea counts how many documents of each type arrived.',
bad:['Forgetting to clean the text before checking a palindrome','Using a plain HashSet when the original order matters','Comparing characters with <code>equals</code> (char is a primitive: use <code>==</code>)','Reversing with a loop and <code>+=</code> (slow)'],tip:['Write each problem as a small method and test it with edge cases: empty text, one character, repeated characters','Use TreeMap for sorted output and LinkedHashMap to keep insertion order'],
iq:[['How do you check for a palindrome?','Clean the text, reverse it and compare, or compare characters from both ends moving inwards.'],['How do you count each character?','Loop over <code>toCharArray()</code> and store counts in a Map, for example with <code>merge(ch, 1, Integer::sum)</code>.']],
qz:[['Which keeps insertion order and removes duplicates?',['LinkedHashSet','HashSet','TreeSet'],0,'LinkedHashSet remembers the order.'],['How do you compare two char values?',['==','equals','compareTo only'],0,'char is a primitive.'],['What does reverse("Java") return?',['avaJ','Java','JAVA'],0,'The characters are in the opposite order.']],
tr:{q:'Count the words in <code>"to be or not to be"</code> and print how many times “be” appears.',a:`import java.util.*;

public class WordCount {
    public static void main(String[] args) {
        Map<String, Integer> m = new HashMap<>();
        for (String w : "to be or not to be".split(" ")) m.merge(w, 1, Integer::sum);
        System.out.println(m.get("be"));
    }
}`,o:'2'},key:['Clean, loop, build','Map counts and Set removes duplicates','Test with edge cases'],rel:['2.3','4.5']});
J('2.6',{lv:'Beginner',min:8,def:'An array is a fixed-size, ordered group of values of the same type, stored side by side and read by index (starting at 0).',
what:['You declare the type with <code>[]</code>, then create it with <code>new</code> and a size, or fill it with a list in braces. The size cannot change afterwards.','Unset items get default values: <code>0</code> for numbers, <code>false</code> for boolean and <code>null</code> for objects. Reading a bad index throws <code>ArrayIndexOutOfBoundsException</code>.'],
why:['Fast access: reading by index takes one step','Simple and memory efficient','The base for ArrayList and many other structures'],apps:['A fixed set of marks or monthly figures','Buffers and tables of values','Anywhere speed and small size matter'],
syn:{c:`int[] marks = new int[3];            // three zeros
int[] days = {31, 28, 31};           // with values
String[] names = new String[2];      // two nulls
marks[0] = 80;                       // write
int first = marks[0];                // read
int size = marks.length;             // length is a field, not a method
for (int m : marks) { ... }          // for-each`},
use:['Choose the size first','Loop from 0 to <code>length - 1</code>','Never use an index equal to or above the length'],
smp:{c:`import java.util.Arrays;

public class ArrayBasics {
    public static void main(String[] args) {
        int[] marks = new int[3];
        marks[0] = 80; marks[1] = 90; marks[2] = 70;
        System.out.println(marks.length);
        int total = 0;
        for (int m : marks) total += m;
        System.out.println(total);
        System.out.println(Arrays.toString(marks));
        String[] names = new String[2];
        System.out.println(names[0]);
        try {
            marks[3] = 50;
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}`,o:`3
240
[80, 90, 70]
null
Error: Index 3 out of bounds for length 3`},
real:'A monthly report stores sales for 12 months in an <code>int[12]</code>. Reading March is <code>sales[2]</code>, one quick step. Asking for <code>sales[12]</code> by mistake throws an exception, so the bug shows up straight away.',demo:5,demoNote:'Read, loop and then go past the end.',
bad:['Using <code>&lt;= length</code> in the loop condition','Treating <code>length</code> like a method (<code>length()</code> is for String)','Expecting an array to grow','Printing an array directly (you get something like <code>[I@1b6d3586</code>)'],tip:['Use for-each when you do not need the index','Use <code>Arrays.toString</code> to print'],
iq:[['What happens if you access an invalid index?','Java throws <code>ArrayIndexOutOfBoundsException</code> at run time.'],['Can the size of an array change?','No. Create a new, bigger array and copy, or use an ArrayList.']],
qz:[['What is the first index of an array?',['0','1','-1'],0,'Arrays start at 0.'],['What is the default value in new int[3]?',['0','null','1'],0,'int items default to 0.'],['How do you get the size?',['array.length','array.length()','array.size()'],0,'length is a field of arrays.']],
tr:{q:'Find the largest value in <code>{12, 45, 7, 33}</code>.',a:`public class Largest {
    public static void main(String[] args) {
        int[] a = {12, 45, 7, 33};
        int max = a[0];
        for (int v : a) if (v > max) max = v;
        System.out.println(max);
    }
}`,o:'45'},key:['Fixed size, same type, index from 0','length is a field','Bad index throws an exception'],rel:['2.7','2.8','2.10']});
J('2.7',{lv:'Beginner',min:7,def:'A two-dimensional array is an array of arrays, like a table of rows and columns. Java also allows jagged arrays where each row has a different length.',
what:['<code>int[][] grid = new int[3][4]</code> has 3 rows and 4 columns. <code>grid[1][2]</code> is row 1, column 2.','Because each row is its own array, rows can have different lengths (jagged arrays). <code>grid.length</code> is the number of rows and <code>grid[0].length</code> the number of columns.'],
why:['Tables, boards and matrices are naturally two-dimensional','Nested loops give a clear way to visit every cell'],apps:['Seat charts, game boards and spreadsheets','Matrices in calculations','Monthly figures per branch'],
syn:{c:`int[][] m = new int[3][4];                    // 3 rows, 4 columns
int[][] a = {{1, 2, 3}, {4, 5, 6}};           // with values
int[][] jag = new int[3][];                   // rows made later
jag[0] = new int[]{1};
for (int[] row : a)
    for (int v : row) { ... }                 // visit every cell
Arrays.deepToString(a)                        // print a 2D array`},
use:['Use the first index for the row and the second for the column','Use nested loops to visit all cells','Print with <code>Arrays.deepToString</code>'],
smp:{c:`import java.util.Arrays;

public class Grid {
    public static void main(String[] args) {
        int[][] m = {{1, 2, 3}, {4, 5, 6}};
        System.out.println(m.length + " rows, " + m[0].length + " columns");
        for (int[] row : m) System.out.println(Arrays.toString(row));

        int[][] t = new int[3][2];                 // transpose
        for (int i = 0; i < 2; i++)
            for (int j = 0; j < 3; j++) t[j][i] = m[i][j];
        System.out.println(Arrays.deepToString(t));

        int[][] jag = new int[3][];
        jag[0] = new int[]{1};
        jag[1] = new int[]{2, 3};
        jag[2] = new int[]{4, 5, 6};
        System.out.println(jag[2].length);
    }
}`,o:`2 rows, 3 columns
[1, 2, 3]
[4, 5, 6]
[[1, 4], [2, 5], [3, 6]]
3`},
real:'A cinema booking screen keeps seats as a <code>boolean[10][12]</code>: ten rows and twelve seats per row. Booking row 3, seat 5 sets <code>seats[2][4] = true</code>. A nested loop counts the free seats.',
bad:['Mixing up row and column indexes','Using <code>grid.length</code> for the number of columns','Forgetting to create the inner arrays of a jagged array (NullPointerException)','Printing with <code>Arrays.toString</code> (use <code>deepToString</code>)'],tip:['Name the loop variables <code>row</code> and <code>col</code>','Check <code>grid[row].length</code> inside the loop for jagged arrays'],
iq:[['How is a 2D array stored in Java?','As an array of arrays. Each row is a separate array object.'],['What is a jagged array?','A 2D array where the rows have different lengths.']],
qz:[['What does m.length give for int[][] m = new int[3][4]?',['3','4','12'],0,'The number of rows.'],['What does m[0].length give?',['4','3','12'],0,'The length of the first row, which is the number of columns.'],['What prints a 2D array as text?',['Arrays.deepToString','Arrays.toString','System.out.array'],0,'deepToString goes into nested arrays.']],
tr:{q:'Sum all numbers of <code>{{1,2},{3,4},{5,6}}</code>.',a:`public class Sum2D {
    public static void main(String[] args) {
        int[][] m = {{1, 2}, {3, 4}, {5, 6}};
        int sum = 0;
        for (int[] row : m) for (int v : row) sum += v;
        System.out.println(sum);
    }
}`,o:'21'},key:['Array of arrays: rows then columns','Nested loops visit every cell','Rows may have different lengths'],rel:['2.6','2.11']});
J('2.8',{lv:'Beginner',min:8,def:'Common array tasks are visiting every item, finding an item, putting items in order, and copying. Copying needs care, because assigning an array copies only the reference.',
what:['<b>Traversal:</b> for, for-each. <b>Searching:</b> linear search (check each item) or <code>Arrays.binarySearch</code> on a sorted array. <b>Sorting:</b> <code>Arrays.sort</code>.','<b>Copying:</b> <code>int[] b = a</code> makes <i>b</i> point to the same array. A real copy needs <code>Arrays.copyOf</code>, <code>clone()</code> or <code>System.arraycopy</code>. These copy the items one level deep only.'],
why:['Most array code is one of these four actions','Mixing up “same array” and “copy of an array” causes subtle bugs'],apps:['Finding a transaction ID in a list','Ordering amounts or dates','Taking a safe copy before changing data'],
syn:{c:`for (int i = 0; i < a.length; i++) { ... }            // traversal
Arrays.sort(a);                                      // sort in place
int pos = Arrays.binarySearch(a, key);               // only on a sorted array
int[] copy = Arrays.copyOf(a, a.length);             // real copy
int[] part = Arrays.copyOfRange(a, 1, 4);            // items 1, 2, 3
System.arraycopy(src, 0, dst, 0, src.length);        // fast block copy`},
use:['Sort before using binary search','Copy before modifying if you must keep the original','Remember that the copy of an object array still shares the objects'],
smp:{c:`import java.util.Arrays;

public class ArrayOps {
    public static void main(String[] args) {
        int[] a = {5, 2, 9, 1, 7};
        int[] b = a;                              // the same array, not a copy
        int[] c = Arrays.copyOf(a, a.length);     // a real copy
        b[0] = 99;
        System.out.println(a[0] + " " + c[0]);
        Arrays.sort(c);
        System.out.println(Arrays.toString(c));
        System.out.println(Arrays.binarySearch(c, 7));
        int found = -1;
        for (int i = 0; i < a.length; i++) {
            if (a[i] == 9) { found = i; break; }
        }
        System.out.println(found);
    }
}`,o:`99 5
[1, 2, 5, 7, 9]
3
2`},
real:'Before a month-end job adjusts a list of balances, it takes <code>Arrays.copyOf</code> of the array so the original figures stay available for an audit report. Using <code>int[] backup = balances</code> would have saved nothing, because both names point to one array.',
bad:['Thinking <code>b = a</code> copies the array','Using binary search on an unsorted array','Sorting an array and forgetting that the original order is gone','Assuming <code>clone()</code> or <code>copyOf</code> copy the objects inside an object array'],tip:['Use <code>Arrays.sort</code> (a tuned algorithm) instead of writing your own','Use <code>Arrays.equals</code> to compare contents'],
iq:[['How do you copy an array?','Use <code>Arrays.copyOf</code>, <code>clone()</code> or <code>System.arraycopy</code>. Assigning the variable only copies the reference.'],['When can you use binary search?','Only when the array is sorted. It then finds an item in O(log n) steps.']],
qz:[['After int[] b = a; b[0] = 99; what is a[0]?',['99','The old value','0'],0,'Both variables point to the same array.'],['Which needs a sorted array?',['binarySearch','linear search','copyOf'],0,'Binary search halves the sorted range.'],['What does Arrays.sort do to the array?',['Sorts it in place','Returns a new sorted array','Prints it'],0,'The same array is changed.']],
tr:{q:'Make a sorted copy of <code>{4, 1, 3}</code> and print both the original and the sorted copy.',a:`import java.util.Arrays;

public class SortedCopy {
    public static void main(String[] args) {
        int[] a = {4, 1, 3};
        int[] s = a.clone();
        Arrays.sort(s);
        System.out.println(Arrays.toString(a) + " " + Arrays.toString(s));
    }
}`,o:'[4, 1, 3] [1, 3, 4]'},key:['b = a shares one array','copyOf makes a real copy','binarySearch needs sorted data'],rel:['2.6','2.9','8.4']});
J('2.9',{lv:'Beginner',min:7,def:'The Arrays class (java.util.Arrays) is a toolbox of static helper methods for printing, sorting, filling, copying, comparing and searching arrays.',
what:['All the methods are <code>static</code>, so you call them as <code>Arrays.method(...)</code>.','Remember: <code>==</code> on arrays compares references, <code>Arrays.equals</code> compares items, and <code>Arrays.asList</code> gives a fixed-size list that is backed by the array.'],
why:['Saves time and avoids bugs from hand-written loops','The standard sort and search are well tested and fast'],apps:['Printing arrays while debugging','Quickly filling, sorting and copying data','Converting an array to a List'],
syn:{c:`Arrays.toString(a)             // [1, 2, 3]
Arrays.deepToString(m)         // for 2D arrays
Arrays.sort(a)                 // ascending
Arrays.sort(boxed, Collections.reverseOrder())   // descending (needs Integer[], not int[])
Arrays.fill(a, 7)              // set every item
Arrays.copyOf(a, n)            // copy with a new length
Arrays.copyOfRange(a, from, to)
Arrays.equals(x, y)            // same items?
Arrays.asList("a", "b")        // List backed by the array
Arrays.binarySearch(a, key)    // on a sorted array`},
use:['Import <code>java.util.Arrays</code>','Pick the method that matches what you need','For descending order use a boxed array or a Comparator'],
smp:{c:`import java.util.*;

public class ArraysTools {
    public static void main(String[] args) {
        int[] a = new int[5];
        Arrays.fill(a, 7);
        System.out.println(Arrays.toString(a));

        int[] x = {3, 1, 2}, y = {3, 1, 2};
        System.out.println(x == y);
        System.out.println(Arrays.equals(x, y));
        Arrays.sort(x);
        System.out.println(Arrays.toString(x));
        System.out.println(Arrays.toString(Arrays.copyOfRange(x, 1, 3)));

        List<String> list = Arrays.asList("a", "b", "c");
        System.out.println(list);
        Integer[] boxed = {5, 1, 4};
        Arrays.sort(boxed, Collections.reverseOrder());
        System.out.println(Arrays.toString(boxed));
    }
}`,o:`[7, 7, 7, 7, 7]
false
true
[1, 2, 3]
[2, 3]
[a, b, c]
[5, 4, 1]`},
real:'While debugging a payment batch, a developer prints the array of amounts with <code>Arrays.toString(amounts)</code> to see exactly what the code received. Without it the console only shows an unreadable object address.',
bad:['Printing an array with <code>System.out.println(arr)</code>','Using <code>==</code> to compare arrays','Trying to add items to the list from <code>Arrays.asList</code> (it has a fixed size)','Passing an <code>int[]</code> to a method that needs <code>Integer[]</code>'],tip:['Use <code>List.of(...)</code> when you want an unchangeable list','Use <code>new ArrayList&lt;&gt;(Arrays.asList(...))</code> when you need a growing list'],
iq:[['What is the difference between == and Arrays.equals for arrays?','<code>==</code> compares references. <code>Arrays.equals</code> compares the items one by one.'],['What is special about Arrays.asList?','The returned list is a view of the array. It can be set but not resized.']],
qz:[['Which prints an array readably?',['Arrays.toString','System.out.println(arr)','arr.print()'],0,'toString builds the text.'],['Which compares array contents?',['Arrays.equals','==','compareTo'],0,'It compares items.'],['What does Arrays.fill(a, 7) do?',['Sets every item to 7','Adds 7 at the end','Sorts the array'],0,'Every position gets 7.']],
tr:{q:'Create <code>int[] a = {9, 3, 6}</code>, sort it and print it.',a:`import java.util.Arrays;

public class SortPrint {
    public static void main(String[] args) {
        int[] a = {9, 3, 6};
        Arrays.sort(a);
        System.out.println(Arrays.toString(a));
    }
}`,o:'[3, 6, 9]'},key:['Arrays is a toolbox of static helpers','toString, sort, fill, copyOf, equals','asList gives a fixed-size view'],rel:['2.8','2.10','4.2']});
J('2.10',{lv:'Beginner',min:7,def:'An array has a fixed size and can hold primitives. An ArrayList grows and shrinks as needed, but holds only objects.',
what:['An <code>ArrayList</code> is a resizable list that is built on an array inside. When it is full, it creates a bigger array and copies the items.','Arrays have less overhead and support primitives. ArrayList has methods such as <code>add</code>, <code>remove</code>, <code>contains</code> and <code>size()</code>.'],
tbl:{h:['','Array','ArrayList'],r:[['Size','Fixed','Grows and shrinks'],['Holds','Primitives and objects','Objects only (use wrappers)'],['Length','array.length','list.size()'],['Add or remove','Not possible without copying','add(), remove()'],['Speed and memory','Slightly lighter','Slightly heavier']]},
why:['Use arrays when the size is known and fixed, or for speed with primitives','Use ArrayList when the number of items changes'],apps:['Array: a fixed table of 12 monthly values','ArrayList: the list of documents a customer uploads'],
syn:{c:`int[] arr = new int[3];                       // fixed size
List<Integer> list = new ArrayList<>();
list.add(10);                                  // add at the end
list.add(1, 15);                               // add at an index
list.remove(Integer.valueOf(20));              // remove by value
list.remove(0);                                // remove by index
int n = list.size();
Integer[] back = list.toArray(new Integer[0]); // list to array`,n:['<code>list.remove(int)</code> removes by index; use <code>Integer.valueOf(x)</code> to remove by value']},
use:['Ask: does the size change? If yes use ArrayList','Declare the variable as <code>List</code> and create an <code>ArrayList</code>','Use wrapper types for numbers'],
smp:{c:`import java.util.*;

public class ArrayVsList {
    public static void main(String[] args) {
        List<Integer> list = new ArrayList<>();
        list.add(10); list.add(20); list.add(30);
        list.remove(Integer.valueOf(20));
        System.out.println(list + " size=" + list.size());
        list.add(1, 15);
        System.out.println(list);
        Integer[] arr = list.toArray(new Integer[0]);
        System.out.println(Arrays.toString(arr));
    }
}`,o:`[10, 30] size=2
[10, 15, 30]
[10, 15, 30]`},
real:'A customer can upload any number of documents, so the code keeps them in an <code>ArrayList&lt;Document&gt;</code>. The twelve monthly interest rates of a year never change in number, so an array is enough.',
bad:['Calling <code>list.remove(2)</code> and expecting it to remove the value 2','Using <code>list.length</code> or <code>array.size()</code>','Creating a <code>List&lt;int&gt;</code> (not allowed)','Removing items from a list inside a for-each loop (ConcurrentModificationException)'],tip:['Declare as <code>List&lt;String&gt; names = new ArrayList&lt;&gt;()</code>','Give the list an initial capacity when you know the size: <code>new ArrayList&lt;&gt;(1000)</code>'],
iq:[['Array vs ArrayList?','An array has a fixed size and can hold primitives. An ArrayList is resizable, holds objects and has helper methods.'],['How does ArrayList grow?','When it is full it creates a larger internal array (about 1.5 times bigger) and copies the old items.']],
qz:[['Which can change its size?',['ArrayList','Array','Both'],0,'Arrays are fixed.'],['How do you get the number of items in a list?',['list.size()','list.length','list.count()'],0,'size() is the method.'],['Can an ArrayList hold int directly?',['No, only Integer','Yes','Only with var'],0,'Generics need reference types.']],
tr:{q:'Add 3 names to a list, remove the second one and print the list.',a:`import java.util.*;

public class Names {
    public static void main(String[] args) {
        List<String> n = new ArrayList<>(List.of("Asha", "Ravi", "Meena"));
        n.remove(1);
        System.out.println(n);
    }
}`,o:'[Asha, Meena]'},key:['Array: fixed size, primitives allowed','ArrayList: resizable, objects only','Pick by whether the size changes'],rel:['2.6','4.2']});
J('2.11',{lv:'Beginner',min:9,def:'A few array problems come up again and again: the second largest value, removing duplicates, rotating an array and walking through a matrix.',
what:['Most are solved with one pass and one or two helper variables, or with a Set. Always think about edge cases: an empty array, one item, repeated values.','State the steps in words first, then turn them into a loop.'],
why:['They build the habit of thinking about indexes and edge cases','The same patterns appear in data processing and interviews'],apps:['Finding the second-highest salary or loan amount','Cleaning duplicate records','Shifting data in a rolling window'],
syn:{c:`// second largest: track max and second in one pass
// rotate right by k:  result[(i + k) % n] = a[i]
// remove duplicates:  Arrays.stream(a).distinct().toArray()
// diagonal of a square matrix:  m[i][i]`},
use:['Say the idea in plain words','Handle edge cases first','Test with a small example by hand'],
smp:{c:`import java.util.Arrays;

public class ArrayProblems {
    static int secondLargest(int[] a) {
        int max = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
        for (int v : a) {
            if (v > max) { second = max; max = v; }
            else if (v > second && v < max) second = v;
        }
        return second;
    }
    static int[] rotateRight(int[] a, int k) {
        int n = a.length;
        int[] r = new int[n];
        for (int i = 0; i < n; i++) r[(i + k) % n] = a[i];
        return r;
    }
    static int[] unique(int[] a) { return Arrays.stream(a).distinct().toArray(); }

    public static void main(String[] args) {
        System.out.println(secondLargest(new int[]{4, 9, 2, 9, 7}));
        System.out.println(Arrays.toString(rotateRight(new int[]{1, 2, 3, 4, 5}, 2)));
        System.out.println(Arrays.toString(unique(new int[]{1, 2, 2, 3, 3, 3})));
        int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        int diagonal = 0;
        for (int i = 0; i < m.length; i++) diagonal += m[i][i];
        System.out.println(diagonal);
    }
}`,o:`7
[4, 5, 1, 2, 3]
[1, 2, 3]
15`},
real:'A report asks for the second-highest loan amount of the month. Sorting the whole list just for that is wasteful. One pass that tracks the largest and second-largest values does the job in O(n).',
bad:['Returning the largest value when it appears twice and “second” must be different','Forgetting the case of an array with fewer than two items','Rotating with a modulus on a zero-length array (division by zero)','Writing past the end of the array in a rotation loop'],tip:['Write down two or three test cases before the code','Prefer the simple O(n) one-pass solution over sorting when you only need one answer'],
iq:[['How do you find the second largest in one pass?','Keep two variables, max and second. For each value, update them, taking care that the second one must be smaller than the max.'],['How do you rotate an array right by k?','Place each item a[i] at position (i + k) % n of a new array.']],
qz:[['What is the second largest of {4, 9, 2, 9, 7} (distinct values)?',['7','9','4'],0,'The largest is 9, and the next different value is 7.'],['What does (i + k) % n do in a rotation?',['Wraps the index around the end','Sorts the array','Counts the items'],0,'The modulus goes back to the start.'],['Which collection removes duplicates quickly?',['Set','List','Queue'],0,'A Set holds each value once.']],
tr:{q:'Print the sum of the border (outer) cells of <code>{{1,2,3},{4,5,6},{7,8,9}}</code>.',h:'Sum everything, then subtract the centre cell.',a:`public class Border {
    public static void main(String[] args) {
        int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        int sum = 0;
        for (int[] row : m) for (int v : row) sum += v;
        System.out.println(sum - m[1][1]);
    }
}`,o:'40'},key:['One pass with helper variables','Think about edge cases first','Modulus wraps indexes around'],rel:['2.6','2.7','2.8']});
