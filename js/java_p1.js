/* Playorithm: Java Fundamentals, Phase 1 topics (1.1 to 1.15). */
const J=(id,o)=>{JC[id]=o};
J('1.1',{lv:'Beginner',min:6,def:'Java is a programming language whose programs are compiled to bytecode and run on the Java Virtual Machine (JVM), so the same program runs on Windows, Linux and macOS.',
what:['You write source code in <code>.java</code> files. The compiler <code>javac</code> turns it into bytecode (<code>.class</code> files). The JVM runs that bytecode.','<b>JVM</b> (Java Virtual Machine) runs bytecode, manages memory and cleans up unused objects (garbage collection). <b>JRE</b> (Java Runtime Environment) is the JVM plus the standard libraries. <b>JDK</b> (Java Development Kit) is the JRE plus developer tools such as <code>javac</code>. Developers install the JDK.'],
ver:'Since Java 11 there is no separate JRE download. Installing a JDK gives you everything. Use a Long-Term-Support (LTS) release such as 17 or 21 for real work.',
why:['<b>Write once, run anywhere:</b> one build runs on any system that has a JVM','<b>Automatic memory management:</b> garbage collection removes a whole class of memory bugs','<b>Strong typing and a huge ecosystem:</b> Spring, Hibernate and Kafka clients make it a standard for company backends','<b>Backward compatibility:</b> old code keeps working on newer versions'],
apps:['Banking, loan and insurance systems','Backend REST services and microservices with Spring Boot','Android apps (together with Kotlin)','Big-data and messaging tools that run on the JVM, such as Kafka and Hadoop'],
syn:{l:'sh',c:`javac Hello.java      # compile: creates Hello.class
java Hello            # run the compiled class
java -version         # which JVM will run it
javac -version        # which compiler you have`,n:['Compile with <code>javac</code> and give the file name with <code>.java</code>','Run with <code>java</code> and give the class name without <code>.class</code>']},
use:['Install JDK 21 (or 17) and open a terminal','Run <code>java -version</code> and <code>javac -version</code>; both should work and show the same major version','Write a program in a <code>.java</code> file, compile it, then run it'],
smp:{c:`public class WhereAmI {
    public static void main(String[] args) {
        System.out.println("Java version: " + System.getProperty("java.version"));
        System.out.println("Operating system: " + System.getProperty("os.name"));
    }
}`,f:'WhereAmI.java',o:`Java version: 21.0.2
Operating system: Linux`,skip:true,x:'Your output will show your own versions. The same compiled <code>WhereAmI.class</code> runs on any operating system.'},
real:'A bank builds its loan system on developers’ Windows laptops, but production runs on Linux servers. Because the build is bytecode, the bank does not rebuild for each operating system. The JVM on each machine hides the differences.',demo:0,demoNote:'Watch one program travel from source file to output.',
bad:['Installing only a runtime and then finding that <code>javac</code> is missing','Typing <code>java Hello.class</code> (leave out <code>.class</code>)','Compiling with a newer JDK than the one used to run, which gives <code>UnsupportedClassVersionError</code>'],tip:['Use an LTS version (17 or 21) at work','Check that <code>java -version</code> and <code>javac -version</code> match'],
iq:[['What is the difference between JDK, JRE and JVM?','The JVM runs bytecode. The JRE is the JVM plus the standard libraries. The JDK is the JRE plus development tools such as <code>javac</code>.'],['Why is Java called platform independent?','Source code is compiled to bytecode, which any JVM can run. The bytecode is independent of the platform, while the JVM itself is platform specific.']],
qz:[['What does the Java compiler produce?',['Bytecode in .class files','Machine code for Windows only','A .exe file'],0,'javac creates bytecode, and the JVM runs it.'],['Which one do developers install?',['JDK','JRE only','JVM only'],0,'The JDK includes the compiler and tools you need to build programs.'],['Why can one Java build run on many systems?',['Each system has a JVM that runs the same bytecode','Java code is rewritten for every system','Java only works on Linux'],0,'The JVM hides the differences between operating systems.']],
tr:{q:'Create <code>Hello.java</code> that prints your name. Compile and run it. Then delete one semicolon and read the compiler error.',h:'Run <code>javac Hello.java</code> first, and only then <code>java Hello</code>.',a:`public class Hello {
    public static void main(String[] args) {
        System.out.println("My name is Sandeep");
    }
}`,o:'My name is Sandeep'},key:['The JVM runs bytecode','JDK = JRE + development tools','Compile once, run on any JVM'],rel:['1.2','8.1']});
J('1.2',{lv:'Beginner',min:5,def:'The smallest complete Java program is a class with a main method. The JVM starts running your code at main.',
what:['A <b>class</b> is a container for code. The method <code>main</code> is the entry point: the place where the JVM begins.','<code>System.out.println(...)</code> prints text and moves to a new line. <code>print</code> does not add the new line.'],
why:['Every Java application, from a tiny tool to a large Spring Boot service, starts from a main method','Printing to the console is the quickest way to see what your code does while learning'],apps:['Command-line tools and batch jobs','Starting point of Spring Boot applications (<code>SpringApplication.run</code> is called from main)','Quick experiments while learning'],
syn:{c:`public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
    }
}`,n:['<code>public</code>: visible to everyone, so the JVM can call it','<code>static</code>: belongs to the class, so no object is needed','<code>void</code>: returns nothing','<code>String[] args</code>: command-line arguments','Every statement ends with <code>;</code> and blocks use <code>{ }</code>','Comments: <code>// one line</code> and <code>/* many lines */</code>']},
use:['Save the code in <code>Hello.java</code>. The file name must match the public class name','Compile with <code>javac Hello.java</code>','Run with <code>java Hello</code> (from Java 11 you can also run <code>java Hello.java</code> directly)'],
smp:{c:`public class LoanReminder {
    public static void main(String[] args) {
        // println moves to a new line, print does not
        System.out.print("Customer: ");
        System.out.println("Asha");
        System.out.println("EMI is due on the 5th of every month");
        /* A comment can
           also span lines */
        System.out.printf("Next EMI: %d rupees%n", 8885);
    }
}`,f:'LoanReminder.java',o:`Customer: Asha
EMI is due on the 5th of every month
Next EMI: 8885 rupees`,x:'<code>printf</code> formats text: <code>%d</code> is a whole number and <code>%n</code> is a new line.'},
real:'A nightly job in a loan system starts in main. It prints “Reminder job started” to the log and then calls the code that finds EMIs due tomorrow. Even a big Spring Boot service begins in a main method, which Spring Boot calls for you.',
bad:['The file name does not match the public class name','Writing <code>system.out.println</code> or <code>Println</code> (Java is case-sensitive)','Forgetting a semicolon or a closing brace','Writing <code>main(String args)</code> without <code>[]</code>, so the JVM cannot find the entry point'],tip:['Read the first compiler error first. Later errors are often side effects of it','Learn the IDE shortcuts: <code>psvm</code> and <code>sout</code> in IntelliJ create main and println'],
iq:[['Why is main static?','So the JVM can call it without first creating an object of the class.'],['What is <code>String[] args</code>?','The command-line arguments. Running <code>java Hello a b</code> gives <code>args[0] = "a"</code> and <code>args[1] = "b"</code>.']],
qz:[['Where does the JVM start running your program?',['In the main method','At the first line of the file','In the constructor'],0,'main is the entry point.'],['What is the difference between print and println?',['println adds a new line, print does not','print is faster','println only prints numbers'],0,'println moves the cursor to the next line after printing.'],['Which statement ending is correct in Java?',['A semicolon (;)','A full stop (.)','Nothing'],0,'Every statement ends with a semicolon.']],
tr:{q:'Print your name and city on two lines, then print the sum of 12 and 30 on a third line.',a:`public class Intro {
    public static void main(String[] args) {
        System.out.println("Sandeep");
        System.out.println("Chennai");
        System.out.println(12 + 30);
    }
}`,o:`Sandeep
Chennai
42`},key:['main is where Java starts','println prints and moves to a new line','File name = public class name'],rel:['1.1','1.3']});
J('1.3',{lv:'Beginner',min:6,def:'A variable is a named place in memory that holds a value your program can read and change.',
what:['Each variable has a <b>type</b> (what kind of data), a <b>name</b> and a <b>value</b>. <b>Declaring</b> creates it, <b>initializing</b> gives the first value, and <b>assigning</b> changes it later.','Names may contain letters, digits, <code>_</code> and <code>$</code>, cannot start with a digit and cannot be a keyword. Case matters: <code>Age</code> and <code>age</code> are different.'],
why:['A program needs to remember data such as an age, a loan amount or a name','Good names make code read like a sentence','<code>final</code> variables protect values that must never change'],apps:['A loan form: applicant name, loan amount, tenure','Counters, totals and flags inside loops and methods','Configuration values such as a maximum tenure'],
syn:{c:`type name = value;

int age = 25;                    // whole number
double interestRate = 8.5;       // decimal number
String name = "Asha";            // text
boolean approved = true;         // true or false
age = 26;                        // change the value later
final int MAX_TENURE = 60;       // final: can never change
var city = "Pune";               // var: the type is worked out for you (Java 10+)`,n:['Convention: camelCase for variables (<code>loanAmount</code>), UPPER_SNAKE_CASE for constants (<code>MAX_TENURE</code>)','<code>var</code> works only for local variables that get a value on the same line']},
use:['Pick a type that fits the data','Choose a clear name','Give it a value before you use it','Use <code>final</code> when the value should not change'],
smp:{c:`public class LoanForm {
    public static void main(String[] args) {
        String applicantName = "Asha";
        double loanAmount = 250000.50;
        int tenureMonths = 24;
        final double RATE = 11.5;
        boolean salaried = true;

        tenureMonths = 36;   // assignment changes the value
        System.out.println(applicantName + " wants Rs " + loanAmount
                + " for " + tenureMonths + " months at " + RATE + "%");
        System.out.println("Salaried: " + salaried);
    }
}`,o:`Asha wants Rs 250000.5 for 36 months at 11.5%
Salaried: true`},
real:'A loan application screen collects <code>applicantName</code>, <code>loanAmount</code> and <code>tenureMonths</code>. In code each field becomes a variable, and constants like the maximum tenure are <code>final</code> so nobody can change them by mistake.',
bad:['Using a variable before giving it a value (“variable might not have been initialized”)','Declaring the same name twice in the same scope','Starting a name with a digit or using a keyword such as <code>class</code>','Using <code>var</code> without an initial value'],tip:['Use names that explain the meaning: <code>loanAmount</code>, not <code>x</code>','Declare variables as close as possible to where they are used'],
iq:[['What is the difference between declaration, initialization and assignment?','Declaration creates the variable (<code>int a;</code>). Initialization gives the first value (<code>int a = 5;</code>). Assignment changes the value later (<code>a = 6;</code>).'],['What does <code>final</code> do to a variable?','The variable can be assigned only once. Trying to change it later is a compile error.']],
qz:[['Which name follows the Java convention for a variable?',['loanAmount','LoanAmount','loan_amount_'],0,'Variables use camelCase.'],['Which line is a compile error?',['int 2count = 5;','int count2 = 5;','int _count = 5;'],0,'A name cannot start with a digit.'],['What happens if you assign to a final variable twice?',['Compile error','It prints a warning','The second value is ignored'],0,'A final variable can be assigned only once.']],
tr:{q:'Declare variables for a student’s name, marks in three subjects and the average. Print them.',h:'The average of three marks needs a decimal type, so divide by 3.0.',a:`public class Student {
    public static void main(String[] args) {
        String name = "Meera";
        int m1 = 80, m2 = 90, m3 = 70;
        double average = (m1 + m2 + m3) / 3.0;
        System.out.println(name + " average: " + average);
    }
}`,o:'Meera average: 80.0'},key:['Type + name + value','Use meaningful camelCase names','final means the value cannot change'],rel:['1.4','1.5']});
J('1.4',{lv:'Beginner',min:8,def:'A data type tells Java what kind of value a variable holds and how much memory it needs. Java has 8 primitive types and many reference types.',
what:['<b>Primitive types</b> hold the value directly. There are eight of them.','<b>Reference types</b> (such as <code>String</code>, arrays and your own classes) hold a reference, which is the address of an object on the heap. The default value of a reference is <code>null</code>.'],
tbl:{h:['Type','Size','Holds','Example'],r:[['byte','1 byte','-128 to 127','byte b = 10;'],['short','2 bytes','-32,768 to 32,767','short s = 1000;'],['int','4 bytes','about -2.1 billion to 2.1 billion','int n = 50000;'],['long','8 bytes','very large whole numbers','long big = 9000000000L;'],['float','4 bytes','decimal, about 7 digits','float f = 3.5f;'],['double','8 bytes','decimal, about 15 digits','double d = 3.14159;'],['char','2 bytes','one character','char c = \'A\';'],['boolean','JVM dependent','true or false','boolean ok = true;']]},
why:['Choosing the right type saves memory and avoids wrong results','The compiler catches mistakes such as putting text in a number','Knowing primitives vs references explains how values are copied and compared'],apps:['<code>int</code> for counts and IDs, <code>long</code> for big numbers such as timestamps','<code>double</code> for measurements, but never for money (use <code>BigDecimal</code>)','<code>boolean</code> for flags such as <code>approved</code>','<code>String</code> for names and messages'],
syn:{c:`int count = 10;                 // primitive: the value is stored directly
long population = 1_400_000_000L; // L marks a long literal, _ helps readability
double price = 99.99;
float rate = 7.5f;              // f marks a float literal
char grade = 'A';               // single quotes for one char
boolean paid = false;
String city = "Chennai";        // reference type (an object)
String empty = null;            // a reference that points to nothing`,n:['Whole-number literals are <code>int</code> by default and decimals are <code>double</code>','Use the suffix <code>L</code> for <code>long</code> and <code>f</code> for <code>float</code>']},
use:['Whole numbers: <code>int</code>, or <code>long</code> if they can be larger than about 2 billion','Decimals: <code>double</code>. Money: <code>BigDecimal</code>','Yes or no: <code>boolean</code>. Text: <code>String</code>'],
smp:{c:`public class TypesDemo {
    public static void main(String[] args) {
        int max = Integer.MAX_VALUE;
        System.out.println(max);               // largest int
        System.out.println(max + 1);           // overflow wraps around
        System.out.println(0.1 + 0.2);         // decimals are approximate
        char c = 'A';
        System.out.println(c + 1);             // char + int is an int
        System.out.println((char) (c + 1));    // cast back to char
        String name = "Asha";
        boolean approved = true;
        System.out.println(name + " approved: " + approved);
    }
}`,o:`2147483647
-2147483648
0.30000000000000004
66
B
Asha approved: true`,x:'Two surprises: <code>int</code> overflow wraps to a negative number, and <code>0.1 + 0.2</code> is not exactly <code>0.3</code>, because decimals are stored in binary.'},
real:'A loan system stores the loan ID as a <code>long</code>, the approval flag as a <code>boolean</code>, the customer name as a <code>String</code> and the amount as a <code>BigDecimal</code>. Using <code>double</code> for the amount would slowly create rounding errors in interest calculations.',
bad:['Using <code>double</code> or <code>float</code> for money','Ignoring integer overflow when adding big numbers','Forgetting the <code>L</code> in <code>long big = 9000000000;</code> (the number is too large for an int)','Using a reference before assigning it, which causes <code>NullPointerException</code>'],tip:['Prefer <code>int</code> and <code>double</code> unless you have a reason','Use <code>Math.addExact</code> when overflow must be an error'],
iq:[['What are the primitive types in Java?','byte, short, int, long, float, double, char and boolean.'],['Why should you not use double for money?','Decimal fractions like 0.1 cannot be stored exactly in binary floating point, so small errors build up. Use <code>BigDecimal</code> instead.']],
qz:[['How many primitive types does Java have?',['8','5','12'],0,'byte, short, int, long, float, double, char, boolean.'],['What is the default value of an uninitialized String field?',['null','An empty string','0'],0,'Reference types default to null.'],['What does Integer.MAX_VALUE + 1 give?',['A negative number (overflow)','An error','A larger long'],0,'int overflow wraps around to the smallest value.']],
tr:{q:'Print the result of <code>(int) 3.99</code>, <code>10 / 4</code> and <code>10 / 4.0</code>, and say why they differ.',a:`public class Quick {
    public static void main(String[] args) {
        System.out.println((int) 3.99);  // 3: cast cuts the decimals
        System.out.println(10 / 4);      // 2: integer division
        System.out.println(10 / 4.0);    // 2.5: one side is double
    }
}`,o:`3
2
2.5`},key:['8 primitives hold values, everything else is a reference','int and double are the everyday defaults','Never use double for money'],rel:['1.6','1.7','9.4']});
J('1.5',{lv:'Beginner',min:7,def:'Operators are symbols that perform actions on values, such as adding numbers, comparing them or combining conditions.',
what:['Arithmetic: <code>+ - * / %</code>. Relational: <code>== != &lt; &gt; &lt;= &gt;=</code>. Logical: <code>&amp;&amp; || !</code>. Assignment: <code>= += -= *=</code>. Increment and decrement: <code>++ --</code>. Ternary: <code>condition ? a : b</code>.','Dividing two <code>int</code> values gives an <code>int</code> (the decimals are dropped). <code>&amp;&amp;</code> and <code>||</code> are <b>short-circuit</b>: the right side is skipped when the answer is already known.'],
tbl:{h:['Group','Operators','Example'],r:[['Arithmetic','+ - * / %','7 % 2 is 1'],['Relational','== != < > <= >=','age >= 21'],['Logical','&& || !','a && b'],['Assignment','= += -= *= /=','total += 5'],['Unary','++ -- + - !','count++'],['Ternary','? :','ok ? "Yes" : "No"']]},
why:['Every calculation and every decision in a program uses operators','Knowing integer division and short-circuiting prevents common bugs'],apps:['EMI and interest calculations','Eligibility checks: age, income and score together','Counters and loop updates'],
syn:{c:`int sum = a + b;            // arithmetic
boolean adult = age >= 18;  // relational
boolean ok = a && b || c;   // logical
total += 100;               // same as total = total + 100
count++;                    // add 1 after using the value
++count;                    // add 1 before using the value
String r = ok ? "Yes" : "No";  // ternary`,n:['<code>%</code> gives the remainder: <code>7 % 2</code> is <code>1</code>','Use parentheses when unsure about the order of operations']},
use:['Use <code>==</code> for primitives, and <code>equals()</code> for objects like String','Use parentheses to make the order clear','Remember that dividing two ints drops the decimals'],
smp:{c:`public class OperatorsDemo {
    public static void main(String[] args) {
        int a = 7, b = 2;
        System.out.println(a / b);      // integer division
        System.out.println(a / 2.0);    // decimal division
        System.out.println(a % b);      // remainder
        int i = 5;
        System.out.println(i++);        // prints 5, then i becomes 6
        System.out.println(++i);        // i becomes 7, then prints 7
        int age = 30, income = 40000;
        boolean eligible = age >= 21 && income >= 25000;
        System.out.println(eligible);
        System.out.println(eligible ? "Eligible" : "Not eligible");
    }
}`,o:`3
3.5
1
5
7
true
Eligible`},
real:'A loan rule says “age at least 21 and monthly income at least 25,000”. In code that is one boolean expression with <code>&amp;&amp;</code>. Because of short-circuiting, <code>customer != null &amp;&amp; customer.getAge() &gt;= 21</code> never calls <code>getAge()</code> on a null customer.',
bad:['Using <code>=</code> (assignment) where you meant <code>==</code> (comparison)','Expecting <code>7 / 2</code> to be 3.5','Comparing Strings with <code>==</code>','Mixing up <code>i++</code> and <code>++i</code> inside bigger expressions'],tip:['Keep expressions simple and split long ones into named variables','Put the cheap or null-safe check first when using <code>&amp;&amp;</code>'],
iq:[['What is short-circuit evaluation?','With <code>&amp;&amp;</code> the right side runs only if the left side is true. With <code>||</code> it runs only if the left side is false.'],['What is the difference between i++ and ++i?','<code>i++</code> gives the old value, then adds 1. <code>++i</code> adds 1, then gives the new value.']],
qz:[['What is 7 / 2 in Java when both are int?',['3','3.5','4'],0,'Integer division drops the decimals.'],['What is 7 % 2?',['1','3','0'],0,'The remainder of 7 divided by 2 is 1.'],['Which operator checks equality of two ints?',['==','=','equals'],0,'= assigns, == compares.']],
tr:{q:'Write the check “the number is divisible by 3 or by 5” and print the result for 10.',a:`public class Divisible {
    public static void main(String[] args) {
        int n = 10;
        boolean result = n % 3 == 0 || n % 5 == 0;
        System.out.println(result);
    }
}`,o:'true'},key:['Integer division drops decimals','&& and || short-circuit','== compares, = assigns'],rel:['1.4','1.8']});
J('1.6',{lv:'Beginner',min:6,def:'Type casting converts a value from one type to another. Widening is automatic and safe, while narrowing needs an explicit cast and can lose data.',
what:['<b>Widening</b> goes from a smaller to a bigger type (<code>int</code> to <code>long</code> to <code>double</code>). Java does it for you.','<b>Narrowing</b> goes from a bigger to a smaller type (<code>double</code> to <code>int</code>). You must write the cast, such as <code>(int) price</code>, and the value may lose decimals or wrap around.'],
why:['Different calculations need different types','Explicit casts make data loss visible in the code'],apps:['Calculating averages from int totals','Converting between money units or measurements','Reading numbers into smaller types such as <code>byte</code>'],
syn:{c:`long big = smallInt;         // widening: automatic
double d = smallInt;         // widening: automatic
int whole = (int) price;     // narrowing: write the cast
byte b = (byte) number;      // may overflow`,n:['Order of widening: byte → short → int → long → float → double','Casting a decimal to int cuts the decimals. It does not round']},
use:['Let widening happen on its own','Cast only when you must, and know what is lost','Cast <i>before</i> dividing if you want a decimal result'],
smp:{c:`public class CastDemo {
    public static void main(String[] args) {
        int small = 100;
        long big = small;              // widening
        double d = small;              // widening
        double price = 9.99;
        int whole = (int) price;       // narrowing: decimals cut off
        int n = 130;
        byte b = (byte) n;             // 130 does not fit in a byte
        System.out.println(big);
        System.out.println(d);
        System.out.println(whole);
        System.out.println(b);
        System.out.println((double) 7 / 2);     // cast first, then divide
        System.out.println((double) (7 / 2));   // divide first, then cast
    }
}`,o:`100
100.0
9
-126
3.5
3.0`},
real:'To show an average score, a program adds up marks as <code>int</code> and divides by the count. <code>total / count</code> would drop the decimals, so the code uses <code>(double) total / count</code> to get 76.5 instead of 76.',
bad:['Expecting a cast to round (it truncates: <code>(int) 9.99</code> is 9)','Casting after the division, so the decimals are already gone','Narrowing a large <code>long</code> to <code>int</code> without checking its size'],tip:['Use <code>Math.round</code> when you want rounding','Use <code>Math.toIntExact</code> to fail loudly instead of wrapping silently'],
iq:[['What is the difference between widening and narrowing?','Widening converts to a bigger type automatically and safely. Narrowing converts to a smaller type, needs a cast and may lose data.'],['Why does <code>(double) 7 / 2</code> give 3.5 but <code>(double) (7 / 2)</code> give 3.0?','In the first, 7 becomes 7.0 before the division. In the second, the integer division 7 / 2 = 3 happens first.']],
qz:[['What is (int) 9.99?',['9','10','9.99'],0,'A cast cuts the decimals.'],['Which conversion happens automatically?',['int to double','double to int','long to byte'],0,'Widening is automatic.'],['What does (byte) 130 give?',['-126','130','127'],0,'130 is outside the byte range, so it wraps around to -126.']],
tr:{q:'Marks are 78, 81 and 92 (all int). Print the average with decimals.',a:`public class Average {
    public static void main(String[] args) {
        int total = 78 + 81 + 92;
        System.out.println((double) total / 3);
    }
}`,o:'83.66666666666667'},key:['Widening is automatic, narrowing needs a cast','A cast truncates, it does not round','Cast before you divide'],rel:['1.4','1.5']});
J('1.7',{lv:'Beginner',min:7,def:'Wrapper classes (Integer, Double, Boolean and others) turn primitive values into objects. Autoboxing and unboxing convert between them automatically.',
what:['Every primitive has a wrapper: <code>int → Integer</code>, <code>double → Double</code>, <code>boolean → Boolean</code>, <code>char → Character</code>, <code>long → Long</code>.','<b>Autoboxing</b> turns a primitive into its wrapper (<code>Integer x = 5;</code>). <b>Unboxing</b> does the reverse (<code>int y = x;</code>). Wrappers can hold <code>null</code>; primitives cannot.'],
why:['Collections such as <code>List</code> and <code>Map</code> can store only objects, so <code>List&lt;int&gt;</code> is not allowed but <code>List&lt;Integer&gt;</code> is','Wrappers have useful methods such as <code>Integer.parseInt()</code>','<code>null</code> can mean “no value”'],apps:['Converting text from forms or files into numbers','Storing numbers in lists and maps','Optional database columns that may be null'],
syn:{c:`Integer boxed = 5;                // autoboxing
int plain = boxed;                // unboxing
int n = Integer.parseInt("5000"); // text to int
Integer m = Integer.valueOf(7);   // int to Integer
double d = Double.parseDouble("9.5");
String s = String.valueOf(42);    // number to text`,n:['<code>parseInt</code> throws <code>NumberFormatException</code> for text that is not a number']},
use:['Use primitives for calculations','Use wrappers in collections and when a value may be missing','Compare wrappers with <code>equals()</code>, not <code>==</code>'],
smp:{c:`import java.util.ArrayList;
import java.util.List;

public class WrapperDemo {
    public static void main(String[] args) {
        int amount = Integer.parseInt("5000");    // text to int
        List<Integer> amounts = new ArrayList<>();
        amounts.add(amount);                      // autoboxing
        int first = amounts.get(0);               // unboxing
        System.out.println(amounts + " " + first);

        Integer a = 127, b = 127, c = 128, d = 128;
        System.out.println(a == b);       // cached small values
        System.out.println(c == d);       // different objects
        System.out.println(c.equals(d));  // compares the values
    }
}`,o:`[5000] 5000
true
false
true`,x:'Java caches <code>Integer</code> objects from -128 to 127, so <code>==</code> happens to work for small numbers and fails for bigger ones. Always use <code>equals()</code>.'},
real:'A loan form sends the amount as the text <code>"5000"</code>. The server converts it with <code>Integer.parseInt</code>. If the customer typed “50k”, it throws <code>NumberFormatException</code>, which the code must catch and turn into a friendly message.',
bad:['Comparing wrappers with <code>==</code>','Unboxing a <code>null</code> wrapper, which throws <code>NullPointerException</code>','Not handling <code>NumberFormatException</code> from user input','Using wrappers in big loops where primitives are faster'],tip:['Prefer primitives for local calculations','Use <code>Integer.valueOf</code> or autoboxing, not <code>new Integer(...)</code> (removed from modern Java)'],
iq:[['What is autoboxing?','The automatic conversion of a primitive to its wrapper object, for example <code>int</code> to <code>Integer</code>.'],['Why is <code>Integer c = 128, d = 128; c == d</code> false?','<code>==</code> compares references. Values from -128 to 127 are cached, but 128 creates two separate objects.']],
qz:[['Which can hold null?',['Integer','int','double'],0,'Wrapper objects can be null; primitives cannot.'],['What does Integer.parseInt("abc") do?',['Throws NumberFormatException','Returns 0','Returns null'],0,'The text is not a valid number.'],['Why use Integer in a List?',['Collections hold objects, not primitives','It is shorter to type','It is always faster'],0,'Generics need reference types.']],
tr:{q:'Convert the text <code>"42"</code> to an int, add 8 and print the result.',a:`public class Convert {
    public static void main(String[] args) {
        int n = Integer.parseInt("42");
        System.out.println(n + 8);
    }
}`,o:'50'},key:['Wrappers are the object versions of primitives','Autoboxing and unboxing happen automatically','Compare wrappers with equals()'],rel:['1.4','4.2','4.11']});
J('1.8',{lv:'Beginner',min:9,def:'Decision statements (if, switch) choose which code runs. Loops (for, while, do-while) repeat code.',
what:['<b>if / else if / else</b> runs the first block whose condition is true. <b>switch</b> chooses between many fixed values.','<b>for</b> repeats a known number of times, <b>while</b> repeats while a condition is true, <b>do-while</b> runs at least once. <b>break</b> leaves a loop and <b>continue</b> skips to the next round.'],
ver:'Arrow-style switch expressions (<code>case X -&gt; value</code>) are standard from Java 14.',
why:['Programs must react to data: approve or reject, retry or stop','Loops process lists of items without repeating code'],apps:['Credit score bands and eligibility rules','Processing every pending loan application','Retry logic and menu loops'],
syn:{c:`if (score >= 750) { ... } else if (score >= 650) { ... } else { ... }

for (int i = 0; i < 5; i++) { ... }          // counted loop
for (String name : names) { ... }            // for-each over a collection or array
while (condition) { ... }                    // check first
do { ... } while (condition);                // run once, then check

String t = switch (day) {                    // switch expression
    case "SAT", "SUN" -> "Weekend";
    default -> "Weekday";
};`,n:['In the old <code>switch</code> style each <code>case</code> needs a <code>break</code>, or execution “falls through” to the next case','Use for-each when you do not need the index']},
use:['Write the condition as a boolean expression','Use <code>for</code> when you know the count, <code>while</code> when you do not','Make sure something inside the loop changes the condition, or it never ends'],
smp:{c:`public class Decisions {
    public static void main(String[] args) {
        int score = 720;
        if (score >= 750) System.out.println("Low risk");
        else if (score >= 650) System.out.println("Medium risk");
        else System.out.println("High risk");

        int sum = 0;
        for (int i = 1; i <= 5; i++) sum += i;
        System.out.println("Sum 1..5 = " + sum);

        String day = "SAT";
        String type = switch (day) {
            case "SAT", "SUN" -> "Weekend";
            default -> "Weekday";
        };
        System.out.println(type);

        int tries = 0;
        while (true) {
            tries++;
            if (tries == 3) break;
        }
        System.out.println("Stopped after " + tries);
    }
}`,o:`Medium risk
Sum 1..5 = 15
Weekend
Stopped after 3`},
real:'A morning batch loops over every pending loan application. For each one it uses <code>if</code> to check the credit score band, and <code>continue</code> to skip incomplete files. It uses <code>break</code> to stop once the daily limit of 500 applications is reached.',demo:1,demoNote:'Trace the for loop from the sample code.',
bad:['Off-by-one errors: <code>i &lt;= n</code> instead of <code>i &lt; n</code>','Forgetting <code>break</code> in an old-style switch, so cases fall through','Writing <code>if (x = 5)</code> instead of <code>==</code>','An infinite loop because the condition never changes'],tip:['Put the most likely or cheapest condition first','Prefer for-each when the index is not needed'],
iq:[['What is the difference between while and do-while?','<code>while</code> checks the condition before each round and may run zero times. <code>do-while</code> checks after the round, so it runs at least once.'],['What does continue do?','It skips the rest of the current round and moves to the next round of the loop.']],
qz:[['Which loop always runs at least once?',['do-while','while','for'],0,'do-while checks its condition after the body.'],['What does break do inside a loop?',['Ends the loop immediately','Skips one round','Restarts the loop'],0,'break leaves the loop.'],['for (int i = 0; i < 3; i++) runs how many times?',['3','4','2'],0,'i is 0, 1 and 2.']],
tr:{q:'Print the numbers 1 to 15. For multiples of 3 print Fizz, for multiples of 5 print Buzz, and for both print FizzBuzz.',a:`public class FizzBuzz {
    public static void main(String[] args) {
        for (int i = 1; i <= 15; i++) {
            if (i % 15 == 0) System.out.println("FizzBuzz");
            else if (i % 3 == 0) System.out.println("Fizz");
            else if (i % 5 == 0) System.out.println("Buzz");
            else System.out.println(i);
        }
    }
}`,l:'java'},key:['if and switch choose, loops repeat','break leaves a loop, continue skips a round','Watch the loop bounds'],rel:['1.5','1.9']});
J('1.9',{lv:'Beginner',min:8,def:'A method is a named block of code that does one job. You call it whenever you need that job done, passing in values (parameters) and receiving a result (return value).',
what:['A method has a return type, a name, parameters and a body. <code>void</code> means it returns nothing.','<b>Overloading</b> means several methods with the same name but different parameter lists. Java picks the right one from the arguments you pass.'],
why:['Reuse: write the logic once and call it many times','Readability: a good method name explains what the code does','Testing: small methods are easy to test'],apps:['Calculations such as EMI, tax and interest','Validation and formatting helpers','Every service method in a backend application'],
syn:{c:`returnType methodName(type param1, type param2) {
    // body
    return value;          // not needed when the return type is void
}

static double emi(double principal, double annualRate, int months) { ... }
static int add(int a, int b)       { return a + b; }
static double add(double a, double b) { return a + b; }   // overloaded`,n:['Overloaded methods must differ in the number, type or order of parameters. The return type alone is not enough']},
use:['Name the method with a verb: <code>calculateEmi</code>','Keep it small and focused on one job','Call it with arguments in the same order as the parameters'],
smp:{c:`public class Methods {
    static double emi(double principal, double annualRate, int months) {
        double r = annualRate / 12 / 100;          // monthly rate
        double f = Math.pow(1 + r, months);
        return principal * r * f / (f - 1);
    }
    static int add(int a, int b) { return a + b; }
    static double add(double a, double b) { return a + b; }

    public static void main(String[] args) {
        System.out.printf("EMI: %.2f%n", emi(100000, 12, 12));
        System.out.println(add(2, 3));       // int version
        System.out.println(add(2.5, 3.5));   // double version
    }
}`,o:`EMI: 8884.88
5
6.0`},
real:'The EMI formula is needed on the loan quote screen, in the statement, and in the foreclosure calculator. One <code>emi(...)</code> method serves all three, so a fix in one place fixes everywhere.',
bad:['Writing one huge method that does everything','Forgetting to return a value in a non-void method','Calling a method with arguments in the wrong order','Expecting overloading to work on the return type only'],tip:['One method, one job','Keep the number of parameters small (three or fewer is a good aim)'],
iq:[['What is method overloading?','Defining several methods with the same name but different parameters in the same class.'],['Can a method change the caller’s variable?','Not for primitives, because Java passes a copy of the value. See the topic on pass-by-value.']],
qz:[['What does a void method return?',['Nothing','Zero','null'],0,'void means no return value.'],['Which makes valid overloading?',['Same name, different parameter types','Same name, same parameters, different return type','Different name only'],0,'Parameters must differ.'],['Why use methods?',['Reuse and readability','They make the program run faster','They are required for variables'],0,'Methods remove duplicate code and give names to ideas.']],
tr:{q:'Write a method <code>isAdult(int age)</code> that returns true for 18 or more. Test it with 17 and 18.',a:`public class AdultCheck {
    static boolean isAdult(int age) { return age >= 18; }
    public static void main(String[] args) {
        System.out.println(isAdult(17));
        System.out.println(isAdult(18));
    }
}`,o:`false
true`},key:['Return type, name, parameters, body','Overloading = same name, different parameters','Small methods are easier to reuse and test'],rel:['1.8','1.10','1.14']});
J('1.10',{lv:'Beginner',min:9,def:'A class is a blueprint that describes data (fields) and behaviour (methods). An object is one real thing made from that blueprint. A constructor sets an object up when it is created.',
what:['<code>new Customer("Asha", 30)</code> creates an object on the heap and calls the constructor. A constructor has the same name as the class and no return type.','If you write no constructor, Java gives you a default one with no parameters. As soon as you write any constructor, the default one is no longer added.'],
why:['Classes model the real things in your system: customers, loans, accounts','Constructors make sure an object starts in a valid state','Objects keep data and the code that uses it together'],apps:['Domain models such as <code>Customer</code>, <code>Loan</code> and <code>Document</code>','Entities and DTOs in Spring Boot applications','Any program larger than a few lines'],
syn:{c:`class Customer {
    String name;              // fields
    int age;

    Customer(String name, int age) {   // constructor
        this.name = name;
        this.age = age;
    }

    void introduce() {                 // method
        System.out.println("I am " + name + ", age " + age);
    }
}

Customer c = new Customer("Asha", 30);   // create an object
c.introduce();                           // use it`,n:['<code>this.name = name</code> separates the field from the parameter with the same name']},
use:['Design the class: fields and methods','Add a constructor that sets the fields','Create objects with <code>new</code>','Call methods with the dot: <code>c.introduce()</code>'],
smp:{c:`class Customer {
    String name;
    int age;

    Customer(String name, int age) {
        this.name = name;
        this.age = age;
    }
    Customer(String name) {          // overloaded constructor
        this(name, 18);              // calls the other constructor
    }
    void introduce() {
        System.out.println("I am " + name + ", age " + age);
    }
}

public class ClassDemo {
    public static void main(String[] args) {
        Customer a = new Customer("Asha", 30);
        a.introduce();
        new Customer("Ravi").introduce();
        Customer none = null;
        // none.introduce();   // would throw NullPointerException
    }
}`,o:`I am Asha, age 30
I am Ravi, age 18`},
real:'In a loan system, <code>LoanApplication</code> is a class with fields like applicant, amount and status. Each application that arrives is one object. The constructor requires the applicant and amount, so an application can never exist without them.',
bad:['Forgetting <code>new</code> and then using a variable that is <code>null</code>','Writing a constructor and then calling <code>new Customer()</code> that no longer exists','Giving a constructor a return type (then it becomes a normal method)','Leaving fields uninitialized, so they hold default values (0, false or null)'],tip:['Make the constructor enforce required data','Keep classes small with a single purpose'],
iq:[['What is the difference between a class and an object?','A class is the blueprint. An object is one instance created from it with <code>new</code>.'],['Is a constructor inherited?','No. Each class defines its own constructors. A subclass constructor calls a superclass constructor with <code>super(...)</code>.']],
qz:[['What does new do?',['Creates an object on the heap and calls the constructor','Declares a variable','Imports a class'],0,'new allocates the object.'],['What is a constructor’s return type?',['It has none','void','The class name'],0,'A constructor has no return type.'],['When is the default constructor added?',['Only when you write no constructor','Always','Never'],0,'Writing any constructor removes the default one.']],
tr:{q:'Create a class <code>Loan</code> with amount and months, a constructor, and a method <code>totalMonths()</code>. Create one and print the result.',a:`class Loan {
    double amount; int months;
    Loan(double amount, int months) { this.amount = amount; this.months = months; }
    int totalMonths() { return months; }
}
public class LoanDemo {
    public static void main(String[] args) {
        Loan l = new Loan(50000, 24);
        System.out.println(l.totalMonths());
    }
}`,o:'24'},key:['Class = blueprint, object = instance','Constructors set up new objects','this refers to the current object'],rel:['1.9','3.1','3.8']});
J('1.11',{lv:'Beginner',min:5,def:'A package groups related classes in a folder-like namespace. An import lets you use a class from another package by its short name.',
what:['A package name usually mirrors the folder path and uses a reversed domain, such as <code>com.bank.loan</code>. The first line of a file declares it: <code>package com.bank.loan;</code>.','<code>java.lang</code> (for example <code>String</code> and <code>System</code>) is imported automatically. Everything else needs an <code>import</code> or its full name.'],
why:['Avoids name clashes: two teams can both have a class called <code>Loan</code>','Keeps large projects organised','Works together with access modifiers'],apps:['Every real project: <code>controller</code>, <code>service</code>, <code>repository</code> and <code>model</code> packages in Spring Boot','Using library classes such as <code>java.util.List</code>'],
syn:{c:`package com.bank.loan;            // first line of the file

import java.util.List;            // one class
import java.util.*;               // everything in the package (avoid in big files)
import static java.lang.Math.max; // a static member

java.util.Date d = new java.util.Date();   // or use the full name`,n:['The folder structure must match the package: <code>com/bank/loan/Loan.java</code>']},
use:['Put related classes in one package','Declare the package on the first line','Import what you use','Compile and run from the project root, naming the full class name'],
smp:{c:`// File: com/bank/loan/Loan.java
package com.bank.loan;
public class Loan {
    public double amount = 50000;
}

// File: com/bank/app/Main.java
package com.bank.app;
import com.bank.loan.Loan;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        Loan loan = new Loan();
        System.out.println(loan.amount);
        List<String> names = List.of("Asha", "Ravi");
        System.out.println(names);
    }
}`,o:`50000.0
[Asha, Ravi]`,skip:true,x:'Compile with <code>javac -d out com/bank/loan/Loan.java com/bank/app/Main.java</code> and run with <code>java -cp out com.bank.app.Main</code>.'},
real:'A Spring Boot loan service has packages like <code>com.bank.loan.controller</code>, <code>.service</code>, <code>.repository</code> and <code>.model</code>. New developers can find code quickly, and two modules can both have a class named <code>Status</code> without clashing.',
bad:['Package name not matching the folder','Importing a class from the wrong package with the same name (for example <code>java.util.Date</code> vs <code>java.sql.Date</code>)','Relying on a wildcard import and creating ambiguity','Forgetting that a class in the default (no) package cannot be imported'],tip:['Use lowercase package names with a reversed domain','Let the IDE manage imports'],
iq:[['Why do we need packages?','To group related classes, avoid name clashes and control access with package-private visibility.'],['Is java.lang imported automatically?','Yes. Classes such as String, System and Math need no import.']],
qz:[['What does import do?',['Lets you use a class by its short name','Copies the class file','Runs the class'],0,'It only gives the short name.'],['Which package is imported automatically?',['java.lang','java.util','java.io'],0,'java.lang is always imported.'],['Where is a package declared?',['On the first line of the file','At the end','In the main method'],0,'The package line comes first.']],
tr:{q:'Which import gives you access to <code>ArrayList</code>?',a:`import java.util.ArrayList;`,o:''},key:['A package is a namespace for classes','Folders must match package names','java.lang needs no import'],rel:['1.10','1.12']});
J('1.12',{lv:'Beginner',min:6,def:'Access modifiers control which code may use a class, field or method: private, default (package-private), protected and public.',
what:['<code>private</code>: only inside the same class. <i>default</i> (no keyword): same package. <code>protected</code>: same package and subclasses. <code>public</code>: everywhere.','The standard practice is to make fields <code>private</code> and expose only what is needed through <code>public</code> methods (getters, setters and actions).'],
tbl:{h:['Modifier','Same class','Same package','Subclass in another package','Everywhere'],r:[['private','Yes','No','No','No'],['default','Yes','Yes','No','No'],['protected','Yes','Yes','Yes','No'],['public','Yes','Yes','Yes','Yes']]},
why:['Protects data from wrong changes','Hides the inside of a class so you can change it later','Gives other code a clear, small surface to use'],apps:['Private balance with a validated <code>deposit</code> method','Public API methods and private helper methods','Framework code that relies on encapsulation'],
syn:{c:`public class Account {
    private double balance;            // only this class
    String branch = "Chennai";         // package-private
    protected String type = "SAVINGS"; // package and subclasses
    public double getBalance() { return balance; }
    public void deposit(double amount) {
        if (amount > 0) balance += amount;   // rules are enforced here
    }
}`},
use:['Start with <code>private</code> for fields','Open up only what others really need','Put validation inside the public methods'],
smp:{c:`public class AccountDemo {
    public static void main(String[] args) {
        Account acc = new Account();
        acc.deposit(500);
        acc.deposit(-50);                       // rejected by the rule
        System.out.println(acc.getBalance());
        // acc.balance = 1000000;               // does not compile: balance is private
    }
}
class Account {
    private double balance;
    public double getBalance() { return balance; }
    public void deposit(double amount) { if (amount > 0) balance += amount; }
}`,o:'500.0'},
real:'A bank account’s balance must never be set to any value from outside. It is <code>private</code>, and the only ways to change it are <code>deposit</code> and <code>withdraw</code>, which check the rules and write an audit entry.',
bad:['Making every field public','Generating getters and setters for everything, which exposes the internals again','Using <code>protected</code> when <code>private</code> is enough'],tip:['Start as private, widen only when needed','Prefer immutable fields (<code>final</code>) with no setter'],
iq:[['What is the default access level?','Package-private: visible only to classes in the same package.'],['Why make fields private?','To protect the object’s state and enforce rules in one place. This is called encapsulation.']],
qz:[['Which is the most restrictive modifier?',['private','protected','public'],0,'private allows access only inside the class.'],['Which modifier lets a subclass in another package use a member?',['protected','private','default'],0,'protected is visible to subclasses.'],['What is package-private?',['No modifier written','The keyword package','Same as private'],0,'Without a keyword, the member is visible in its package.']],
tr:{q:'Make the <code>balance</code> field of a class private and add a method that returns it.',a:`class Wallet {
    private double balance = 100;
    public double getBalance() { return balance; }
}`,o:''},key:['private, default, protected, public','Keep fields private','Open up only what is needed'],rel:['1.10','3.2']});
J('1.13',{lv:'Beginner',min:8,def:'<code>static</code> makes a member belong to the class, <code>final</code> makes something unchangeable, and <code>this</code> refers to the current object.',
what:['<b>static</b> fields and methods belong to the class, not to any single object. There is one copy, shared by all objects, and you use it as <code>ClassName.member</code>.','<b>final</b> variable: assigned once. <b>final</b> method: cannot be overridden. <b>final</b> class: cannot be extended (<code>String</code> is final). <b>this</b> is the object whose method or constructor is running.'],
why:['static: shared data and utility methods such as <code>Math.max</code>','final: constants and safe, unchangeable values','this: clears up the difference between fields and parameters'],apps:['Constants such as <code>MAX_TENURE</code>','Counters and utility methods','Immutable value classes'],
syn:{c:`static int count = 0;                    // shared by all objects
static final double TAX_RATE = 0.10;     // a constant
final int id;                            // set once, in the constructor
static double tax(double salary) { ... } // called as Employee.tax(50000)
this.name = name;                        // the field = the parameter`,n:['A static method cannot use <code>this</code> or instance fields directly']},
use:['Use <code>static final</code> for constants','Use static methods for helpers that need no object state','Use <code>this</code> when a parameter hides a field'],
smp:{c:`public class Employee {
    static int count = 0;                  // shared
    static final double TAX_RATE = 0.10;   // constant
    final int id;
    String name;

    Employee(String name) {
        this.name = name;
        this.id = ++count;                 // each new employee gets the next id
    }
    static double tax(double salary) { return salary * TAX_RATE; }

    public static void main(String[] args) {
        new Employee("Asha");
        Employee e = new Employee("Ravi");
        System.out.println(e.id);
        System.out.println(Employee.count);
        System.out.println(Employee.tax(50000));
    }
}`,o:`2
2
5000.0`},
real:'A loan system keeps <code>static final int MAX_TENURE_MONTHS = 60</code> in one place. When the rule changes to 84, one line changes and the whole system follows.',
bad:['Using a static field for data that should differ per object','Trying to change a final variable','Calling an instance method from a static method without an object','Overusing static, which makes code hard to test'],tip:['Prefer <code>static final</code> with UPPER_SNAKE_CASE names for constants','Keep mutable static state to a minimum'],
iq:[['What is the difference between static and instance members?','A static member has one copy for the whole class. An instance member exists once per object.'],['Can you override a static method?','No. A static method can be hidden by a method with the same signature in a subclass, but it is not overridden.']],
qz:[['How many copies of a static field exist?',['One for the whole class','One per object','None'],0,'Static means shared.'],['What does a final class mean?',['It cannot be extended','It cannot have fields','It must be abstract'],0,'No subclass can inherit from it.'],['What does this refer to?',['The current object','The class','The parent object'],0,'this is the object running the code.']],
tr:{q:'Add a static counter that counts how many <code>Order</code> objects were created.',a:`class Order {
    static int created = 0;
    Order() { created++; }
}
public class Orders {
    public static void main(String[] args) {
        new Order(); new Order(); new Order();
        System.out.println(Order.created);
    }
}`,o:'3'},key:['static = one shared copy per class','final = cannot change','this = the current object'],rel:['1.10','1.14']});
J('1.14',{lv:'Beginner',min:7,def:'Java always passes arguments by value. For primitives it copies the value. For objects it copies the reference, so both the caller and the method point to the same object.',
what:['A method receives <b>copies</b>. Changing a copied primitive does not affect the caller.','For an object, the copy is a copy of the <b>reference</b> (the address). Changing the object’s fields through it is visible to the caller. But pointing the parameter at a new object affects only the method’s copy.'],
why:['It explains why some changes inside a method stick and others do not','It is a classic interview question and the root of many bugs'],apps:['Understanding service methods that update an entity passed in','Avoiding accidental changes to shared objects'],
syn:{c:`static void addTen(int x)          { x = x + 10; }                 // changes the copy only
static void rename(Customer c)     { c.name = "Ravi"; }            // changes the shared object
static void replace(Customer c)    { c = new Customer("Meena"); }  // changes the copy of the reference only`},
use:['Return the new value if the caller needs a changed primitive','Be careful when a method modifies an object you passed in','To avoid surprises, pass immutable objects or copies'],
smp:{c:`class Customer {
    String name;
    Customer(String name) { this.name = name; }
}
public class PassByValue {
    static void addTen(int x) { x = x + 10; }
    static void rename(Customer c) { c.name = "Ravi"; }
    static void replace(Customer c) { c = new Customer("Meena"); }

    public static void main(String[] args) {
        int v = 5;
        addTen(v);
        System.out.println("v = " + v);
        Customer a = new Customer("Asha");
        rename(a);
        System.out.println("name = " + a.name);
        replace(a);
        System.out.println("name still = " + a.name);
    }
}`,o:`v = 5
name = Ravi
name still = Ravi`},
real:'A service method <code>applyDiscount(Loan loan)</code> changes the loan’s interest field. The caller sees the change, because both refer to the same object. But if the method wrote <code>loan = new Loan(...)</code>, the caller would still hold the old loan.',demo:2,demoNote:'Watch the stack and the heap as three methods are called.',
bad:['Believing that Java passes objects “by reference”','Expecting a swap method on two ints to work','Modifying a passed-in list and surprising the caller','Assigning to a parameter and thinking the caller changes'],tip:['Prefer returning a result over changing parameters','Make objects immutable when sharing them widely'],
iq:[['Is Java pass-by-value or pass-by-reference?','Always pass-by-value. For objects, the value that is copied is the reference.'],['Why does a swap method for two ints not work?','The method swaps its own copies. The caller’s variables are unchanged.']],
qz:[['After addTen(v) with v = 5, what is v?',['5','15','0'],0,'The method changed only its copy.'],['What does rename(a) change?',['The shared object’s field','Only the method’s copy','Nothing'],0,'The reference copy leads to the same object.'],['What does c = new Customer("Meena") inside a method change?',['Only the method’s copy of the reference','The caller’s variable','The original object'],0,'The caller still points to the old object.']],
tr:{q:'What does this print? <code>static void inc(int[] a) { a[0]++; }</code> called with <code>int[] x = {1}; inc(x);</code>',h:'An array is an object, so the method gets a copy of the reference.',a:`static void inc(int[] a) { a[0]++; }
// int[] x = {1}; inc(x); System.out.println(x[0]);   // prints 2`,o:'2'},key:['Java is always pass-by-value','For objects, the value is a reference','Changing a field is visible, reassigning is not'],rel:['1.9','1.15']});
J('1.15',{lv:'Beginner',min:7,def:'The JVM stores method calls and local variables on the stack, and objects on the heap. Knowing the difference explains most memory behaviour in Java.',
what:['<b>Stack:</b> one per thread, very fast. Each method call adds a frame with its local variables and references. The frame is removed when the method ends.','<b>Heap:</b> shared by all threads. Every object created with <code>new</code> lives here. The garbage collector frees objects that no variable can reach any more.'],
why:['Explains why local variables vanish after a method while objects can live on','Helps you understand <code>StackOverflowError</code> and <code>OutOfMemoryError</code>','The base for garbage collection and performance tuning'],apps:['Debugging memory errors in production','Writing code that does not leak objects','Understanding recursion limits'],
syn:{c:`void test() {
    int x = 5;                               // x lives on the stack
    Customer c = new Customer("Ravi", 30);   // c (the reference) is on the stack,
                                             // the Customer object is on the heap
}   // the frame disappears; the object waits for garbage collection`,n:['<code>StackOverflowError</code>: too many nested calls, for example infinite recursion','<code>OutOfMemoryError</code>: the heap is full']},
use:['Think of the stack as what is running now, and the heap as what exists','Release references (set to null or let them go out of scope) so the garbage collector can free objects','Avoid very deep recursion'],
smp:{c:`class Customer {
    String name;
    Customer(String name) { this.name = name; }
}
public class MemoryDemo {
    static int depth = 0;
    static void test() {
        int x = 5;
        Customer c = new Customer("Ravi");
        System.out.println(c.name + " " + x);
    }
    static void recurse() { depth++; recurse(); }

    public static void main(String[] args) {
        test();
        try {
            recurse();
        } catch (StackOverflowError e) {
            System.out.println("StackOverflowError caught: " + (depth > 1000));
        }
    }
}`,o:`Ravi 5
StackOverflowError caught: true`,x:'Catching an Error is done here only to show the idea. In real code you fix the recursion instead.'},
real:'A report job that loads every loan into one big list fills the heap and ends with <code>OutOfMemoryError</code>. A recursive method with no stopping condition fills the stack and ends with <code>StackOverflowError</code>. Knowing which area is full tells you where to look.',demo:3,demoNote:'See where each part of test() is stored.',
bad:['Thinking objects are stored on the stack','Infinite recursion with no base case','Keeping references in a static list forever, which leaks memory','Assuming local variables survive after the method ends'],tip:['Use a profiler or heap dump to see what fills the heap','Give recursive methods a clear stopping condition'],
iq:[['What is stored on the stack and what on the heap?','The stack holds method frames, local variables and references. The heap holds all objects.'],['What causes StackOverflowError?','Too many nested method calls, usually infinite or very deep recursion.']],
qz:[['Where does an object created with new live?',['On the heap','On the stack','In the compiler'],0,'All objects live on the heap.'],['When is a stack frame removed?',['When the method ends','When the garbage collector runs','When the program ends'],0,'Frames are popped on return.'],['What does the garbage collector free?',['Objects that cannot be reached','Every local variable','Classes'],0,'Unreachable objects are collected.']],
tr:{q:'Which error does this cause: a method that calls itself with no condition?',a:`static void forever() { forever(); }   // StackOverflowError`,o:''},key:['Stack = calls and locals, heap = objects','Frames vanish when a method ends','GC frees unreachable objects'],rel:['1.14','8.4','8.5']});
